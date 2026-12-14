const byId = id => document.getElementById(id);
const present = value => value !== null && value !== undefined && value !== '';
const formatSize = bytes => bytes < 1024 ? bytes + ' B' : bytes < 1048576
    ? (bytes / 1024).toFixed(1) + ' KB' : (bytes / 1048576).toFixed(2) + ' MB';

function showTool() {
    const collage = location.hash === '#collage';
    byId('metadata-tab').hidden = collage;
    byId('collage-tab').hidden = !collage;
    document.querySelectorAll('.bb-tabs a').forEach(link => {
        if (link.hash === (collage ? '#collage' : '#metadata')) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
}
window.addEventListener('hashchange', showTool);
showTool();

function bindDrop(panel, handler) {
    for (const event of ['dragover', 'dragleave', 'drop']) {
        panel.addEventListener(event, e => {
            e.preventDefault();
            panel.classList.toggle('dragging', event === 'dragover');
            if (event === 'drop') handler(Array.from(e.dataTransfer.files));
        });
    }
}

function downloadBlob(blob, name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

function exportJSON(data, name) {
    downloadBlob(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}), name + '.json');
}

function encodeCanvas(canvas, type, quality) {
    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
            if (!blob) reject(new Error('Encoding failed. Try a smaller size.'));
            else if (blob.type !== type) reject(new Error('Format unavailable here. Try PNG.'));
            else resolve(blob);
        }, type, quality);
    });
}

async function loadPhoto(file) {
    const url = URL.createObjectURL(file);
    const img = new Image();
    try {
        img.src = url;
        await img.decode();
        if (!img.naturalWidth || !img.naturalHeight) throw new Error('Missing size');
        return img;
    } finally {
        URL.revokeObjectURL(url);
    }
}

function parseJSON(text) {
    if (!text) return null;
    try { return JSON.parse(text); }
    catch { return null; }
}

function unwrap(text) {
    if (typeof text !== 'string') return '';
    const parsed = text.trim().startsWith('"') && parseJSON(text);
    return typeof parsed === 'string' ? parsed : text;
}

function parsePngChunks(buffer) {
    const view = new DataView(buffer);
    const chunks = [];
    for (let offset = 8; offset + 12 <= view.byteLength;) {
        const length = view.getUint32(offset);
        if (length > view.byteLength - offset - 12) throw new Error('Incomplete PNG chunk');
        const type = String.fromCharCode(...new Uint8Array(buffer, offset + 4, 4));
        const data = new Uint8Array(buffer, offset + 8, length);
        chunks.push({type, length, offset, data});
        offset += length + 12;
        if (type === 'IEND') return chunks;
    }
    throw new Error('Incomplete PNG');
}

function readPngText(chunk) {
    const {data, type} = chunk;
    const separator = data.indexOf(0);
    if (separator < 1) throw new Error('Invalid text keyword');
    const keyword = new TextDecoder().decode(data.subarray(0, separator));
    let start = separator + 1;
    let compressed = type === 'zTXt';
    if (compressed) start++;
    if (type === 'iTXt') {
        compressed = data[start] === 1;
        start += 2;
        for (let i = 0; i < 2; i++) {
            start = data.indexOf(0, start) + 1;
            if (!start) throw new Error('Invalid international text');
        }
    }
    const bytes = compressed ? pako.inflate(data.subarray(start)) : data.subarray(start);
    let text;
    try { text = new TextDecoder('utf-8', {fatal: true}).decode(bytes); }
    catch { text = new TextDecoder('windows-1252').decode(bytes); }
    return {keyword, text};
}

function readPng(buffer, result) {
    const chunks = parsePngChunks(buffer);
    const view = new DataView(buffer);
    result.width = view.getUint32(16);
    result.height = view.getUint32(20);
    result.depth = view.getUint8(24);
    result.alpha = [4, 6].includes(view.getUint8(25)) || chunks.some(c => c.type === 'tRNS');
    result.structure = chunks.map(({type, length, offset}) => ({type, length, offset}));
    for (const chunk of chunks) {
        if (!['tEXt', 'zTXt', 'iTXt'].includes(chunk.type)) continue;
        try {
            const {keyword, text} = readPngText(chunk);
            result.text[keyword] = text;
        } catch {
            result.warnings.push('Unreadable ' + chunk.type + ' field at byte ' + chunk.offset);
        }
    }
}

// Enumerate JPEG headers up to the first compressed scan.
function readJpeg(buffer, result) {
    const view = new DataView(buffer);
    for (let offset = 2; offset + 4 <= view.byteLength;) {
        const marker = view.getUint16(offset);
        if (marker === 0xffd9 || marker < 0xff00) break;
        const length = view.getUint16(offset + 2);
        if (length < 2 || offset + length + 2 > view.byteLength) break;
        const type = marker >= 0xffe0 && marker <= 0xffef ? 'APP' + (marker - 0xffe0) : '0x' + marker.toString(16);
        result.structure.push({type, length, offset});
        if (marker === 0xffda) break;
        if (marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4,0xffc8,0xffcc].includes(marker) && length >= 8) {
            result.depth = view.getUint8(offset + 4);
            result.height = view.getUint16(offset + 5);
            result.width = view.getUint16(offset + 7);
        }
        offset += length + 2;
    }
}

function cameraFields(exif) {
    const tags = {...exif, ...exif.ifd0, ...exif.exif, ...exif.iptc};
    const make = tags.Make;
    const model = tags.Model;
    const camera = model && make && String(model).toLowerCase().startsWith(String(make).toLowerCase())
        ? model : [make, model].filter(Boolean).join(' ');
    const time = tags.ExposureTime;
    const exposure = time > 0 && time < 0.5 ? '1/' + Math.round(1 / time) : time;
    const unit = (value, suffix) => present(value) ? value + suffix : null;
    return {
        Camera: camera, Lens: tags.LensModel || tags.LensInfo,
        Captured: tags.DateTimeOriginal || tags.CreateDate || tags.ModifyDate,
        'UTC offset': tags.OffsetTimeOriginal || tags.OffsetTime,
        'Focal length': unit(tags.FocalLength, ' mm'),
        Aperture: tags.FNumber && 'f/' + tags.FNumber, Shutter: unit(exposure, ' s'),
        ISO: tags.ISO ?? tags.ISOSpeedRatings,
        'Exposure compensation': unit(tags.ExposureCompensation ?? tags.ExposureBiasValue, ' EV'),
        'White balance': tags.WhiteBalance, Flash: tags.Flash, Orientation: tags.Orientation,
        'Color space': ({1:'sRGB',65535:'Uncalibrated'})[tags.ColorSpace] ?? tags.ColorSpace, 'Color profile': exif.icc?.ProfileDescription || exif.icc?.Description,
        Creator: tags.Artist || tags.Byline || tags.Creator, Copyright: tags.Copyright || tags.CopyrightNotice,
        Software: tags.Software
    };
}

// ComfyUI can include bare NaN in change markers. Preserve quoted strings verbatim.
function graphJSON(text) {
    if (!text) return '';
    return text.replace(/"(?:[^"\\]|\\.)*"|NaN|-?Infinity/g, token => token[0] === '"' ? token : 'null');
}

function graphReader(graph) {
    const node = ref => Array.isArray(ref) ? graph[ref[0]] : null;
    function value(ref) {
        const source = node(ref);
        return source ? source.inputs?.value : ref;
    }
    function walk(ref) {
        const found = new Map();
        const queue = [ref];
        for (const link of queue) {
            const item = node(link);
            if (!item || found.has(String(link[0]))) continue;
            found.set(String(link[0]), item);
            const inputs = item.inputs || {};
            const selected = inputs['value' + value(inputs.index)];
            if (item.class_type === 'easy anythingIndexSwitch' && selected) queue.push(selected);
            else queue.push(...Object.values(inputs).filter(Array.isArray));
        }
        return found;
    }
    return {walk, value, node};
}

function inspectAI(text, target) {
    const keys = Object.fromEntries(Object.entries(text).map(([k,v]) => [k.toLowerCase(), v]));
    const graphText = graphJSON(keys.prompt);
    const parsed = parseJSON(graphText.replace(/("(?:noise_)?seed"\s*:\s*)(\d{16,})(?=\s*[,}])/g, '$1"$2"'));
    const graph = parsed && typeof parsed === 'object' && Object.values(parsed).some(n => n?.class_type && n.inputs) ? parsed : {};
    const {walk, value, node} = graphReader(graph);
    const outputs = Object.keys(graph).filter(id => graph[id]?.inputs?.images && /save/i.test(graph[id].class_type));
    const output = target ?? outputs[0];
    const saver = graph[output]?.inputs;
    const active = saver ? walk(saver.images) : new Map(Object.entries(graph));
    const nodes = [...active.values()].filter(n => n?.inputs && n.class_type);
    const find = type => nodes.find(n => type.test(n.class_type))?.inputs || {};
    const sampler = find(/^(KSampler(?!Select)|SamplerCustom)/);
    const guider = node(sampler.guider)?.inputs || {};
    const schedule = node(sampler.sigmas) || {};
    const params = schedule.inputs || {};
    const latent = node(sampler.latent_image)?.inputs || {};
    const model = nodes.find(n => n.inputs.unet_name || n.inputs.ckpt_name)?.inputs;
    const loras = nodes.filter(n => n.inputs.lora_name).map(({inputs: i}) =>
        [i.lora_name, i.strength_model, i.strength_clip].filter(present).join(' · '));
    const fields = {
        Model: model?.unet_name || model?.ckpt_name, 'Weight dtype': model?.weight_dtype,
        'Text encoder': find(/CLIPLoader/).clip_name, VAE: find(/VAELoader/).vae_name,
        LoRAs: loras.join('\n'), Sampler: sampler.sampler_name ?? node(sampler.sampler)?.inputs?.sampler_name,
        Scheduler: sampler.scheduler ?? params.scheduler ?? schedule.class_type,
        Steps: value(sampler.steps ?? params.steps), CFG: value(sampler.cfg ?? guider.cfg),
        'Image seed': value(sampler.seed ?? sampler.noise_seed ?? node(sampler.noise)?.inputs?.noise_seed),
        'Generation size': value(latent.width) && value(latent.height) ? value(latent.width) + ' × ' + value(latent.height) : null,
        Denoise: value(sampler.denoise), References: nodes.filter(n => n.class_type === 'LoadImage').map(n => n.inputs.image).join('\n')
    };
    const positive = walk(sampler.positive ?? guider.positive ?? guider.conditioning);
    const negative = walk(sampler.negative ?? guider.negative);
    function encoder(branch) {
        for (const n of branch.values()) {
            if (n.class_type === 'ConditioningZeroOut') break;
            if (/Encode/.test(n.class_type)) return n.inputs?.text ?? n.inputs?.prompt;
        }
    }
    const input = encoder(positive);
    const literal = value(input);
    const dynamic = parseJSON(keys.dynamicprompts) || {};
    const connected = Array.isArray(input) ? dynamic[input[0]] : null;
    const saved = keys.positive_prompt || '';
    const explicit = keys.resolved_prompt || unwrap(keys.prompt_resolved) || keys['resolved prompt'];
    const matches = Array.isArray(input) && JSON.stringify(input) === JSON.stringify(saver?.positive_prompt);
    const wildcards = {};
    for (const [id, n] of positive) {
        if (!/wildcard/i.test(n.class_type)) continue;
        const label = n._meta?.title || 'Wildcard';
        const source = n.inputs?.text ?? n.inputs?.prompt;
        wildcards[label + ' #' + id] = [source, present(n.inputs?.seed) ? 'Seed ' + n.inputs.seed : '', dynamic[id]].filter(present).join('\n');
    }
    const template = [...positive.values()].find(n => n.class_type === 'PrimitiveStringMultiline')?.inputs?.value;
    const wildcardText = [...positive.values()].find(n => /wildcard/i.test(n.class_type))?.inputs?.text;
    const unresolved = s => /__[^_\n].*?__|\{%|\{\{|\{[^{}]*\|[^{}]*\}/.test(s);
    let resolved = '', source = '';
    if (explicit && (outputs.length < 2 || explicit === literal || explicit === connected)) {
        resolved = explicit;
        source = 'Saved in PNG';
    } else if (typeof connected === 'string' && !unresolved(connected)) {
        resolved = connected;
        source = 'Recovered from dynamicprompts';
    } else if (saved && !unresolved(saved) && ((matches && outputs.length < 2) || saved === literal || (!outputs.length && Object.values(dynamic).includes(saved)))) {
        resolved = saved;
        source = 'Recovered from positive_prompt';
    } else if (typeof literal === 'string' && !unresolved(literal)) {
        resolved = literal;
        source = 'From encoder input';
    }
    const original = template || (typeof literal === 'string' ? literal : '') || wildcardText ||
        (!Object.keys(graph).length && !parsed?.nodes && keys.prompt) || (outputs.length < 2 && saved) || '';
    const workflowText = keys.workflow ? graphJSON(keys.workflow) : parsed?.nodes ? graphText : '';
    const negativeText = value(encoder(negative));
    return {fields, resolved, source, original, wildcards, outputs, output,
        negative: (outputs.length < 2 && unwrap(keys.negative_prompt)) || (typeof negativeText === 'string' ? negativeText : ''),
        parameters: keys.parameters, graph: Object.keys(graph).length ? graph : null,
        graphText, workflowText, workflow: parseJSON(workflowText)};
}

function compact(key, value) {
    if (ArrayBuffer.isView(value) || value instanceof ArrayBuffer) return '[' + value.byteLength + ' binary bytes]';
    return value;
}

async function inspect(file) {
    const result = {file, name: file.name, bytes: file.size, format: file.type.split('/')[1]?.toUpperCase(),
        text: Object.create(null), structure: [], warnings: [], exif: {}};
    const buffer = await file.arrayBuffer();
    const view = new DataView(buffer);
    if (buffer.byteLength < 8) throw new Error('Incomplete file');
    if (view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a) {
        result.format = 'PNG';
        readPng(buffer, result);
    } else if (view.getUint16(0) === 0xffd8) {
        result.format = 'JPEG';
        readJpeg(buffer, result);
    }
    try {
        const tags = await exifr.parse(buffer, {tiff:true, exif:true, gps:true, iptc:true, icc:true, xmp:true,
            translateKeys:true, translateValues:true, reviveValues:false, mergeOutput:false});
        if (tags) result.exif = JSON.parse(JSON.stringify(tags, compact));
        if (tags?.gps) result.gps = await exifr.gps(buffer);
    } catch {
        result.warnings.push('Some camera tags could not be read.');
    }
    if (!result.width) {
        try {
            const photo = await loadPhoto(file);
            result.width = photo.naturalWidth;
            result.height = photo.naturalHeight;
        } catch {
            if (!Object.keys(result.exif).length) throw new Error('Unsupported or damaged image');
            result.warnings.push('Preview unavailable for this format.');
        }
    }
    result.camera = cameraFields(result.exif);
    result.ai = inspectAI(result.text);
    return result;
}

function captionFields(text) {
    const data = parseJSON(text);
    if (!data || typeof data !== 'object') return {};
    const scene = data.compositional_deconstruction;
    const elements = Array.isArray(scene?.elements) ? scene.elements : [];
    const edit = data.instruction_caption;
    const style = data.style_description;
    const descriptions = list => Array.isArray(list) ? list.map(item => item?.desc ?? item).join('\n') : list;
    const subject = descriptions(elements.filter(e => e?.type === 'obj'));
    const pose = subject?.match(/(?:Show the animal |replacing any earlier pose: )([^.\n]+)/i);
    return {
        Summary: data.high_level_description, Subject: subject, Pose: data.pose || pose?.[1],
        Setting: scene?.background, Medium: style?.medium, Style: style?.art_style ?? style?.photo,
        Aesthetics: style?.aesthetics, Lighting: style?.lighting, Palette: style?.color_palette,
        Lettering: elements.filter(e => e?.type === 'text').map(e => e.text).join('\n'),
        Instruction: edit?.high_level_instruction, Changes: descriptions(edit?.content_change_instructions),
        Preserved: descriptions(edit?.content_that_stay_the_same), 'Style changes': descriptions(edit?.style_change_instructions),
        'Style preserved': descriptions(edit?.style_that_stay_the_same)
    };
}

function imageFields(item) {
    const {width:w, height:h, camera, ai} = item;
    const gcd = (a,b) => b ? gcd(b, a % b) : a;
    const divisor = gcd(w,h);
    const alpha = item.alpha;
    return {
        Format: item.format, Dimensions: w && w + ' × ' + h,
        Ratio: divisor && (w / divisor) + ':' + (h / divisor),
        Megapixels: w && (w * h / 1e6).toFixed(2), Size: formatSize(item.bytes),
        'Bit depth': item.depth && item.depth + ' bits/channel',
        Transparency: alpha == null ? null : alpha ? 'Supported' : 'Opaque',
        'Camera metadata': camera.Camera || camera.Lens ? 'Present' : null,
        'AI metadata': ai.graph || ai.workflow || ai.resolved || ai.parameters ? 'Present' : null,
        GPS: item.gps ? 'Present' : null
    };
}

function report(item, share = false) {
    const {camera, ai} = item;
    if (share) {
        const {Format,Dimensions,Ratio,Megapixels,Transparency} = imageFields(item);
        const safe = {Format,Dimensions,Ratio,Megapixels,Transparency};
        const fields = {...camera, ...ai.fields};
        for (const key of ['Aperture','Shutter','ISO','Focal length','Steps','CFG','Denoise']) {
            const v = fields[key];
            if (/^(?:f\/|1\/)?\d+(\.\d+)?( mm| s)?$/.test(v)) safe[key] = v;
        }
        return safe;
    }
    return {name:item.name, ...imageFields(item), ...camera, ...ai.fields, 'Prompt source':ai.source,
        'Resolved prompt':ai.resolved, 'Original prompt':ai.original, 'Negative prompt':ai.negative,
        ...ai.wildcards, ...captionFields(ai.resolved), Parameters:ai.parameters, GPS:item.gps?.latitude != null ? [item.gps.latitude,item.gps.longitude].join(', ') : null};
}

function cleanRows(data) {
    return Object.entries(data).filter(([,v]) => present(v)).map(([k,v]) => [k, typeof v === 'object' ? JSON.stringify(v) : String(v)]);
}

function dom(tag, text, className) {
    const element = document.createElement(tag);
    if (present(text)) element.textContent = text;
    if (className) element.className = className;
    return element;
}

function action(label, click, primary = false) {
    const btn = dom('button',label,primary ? 'primary' : '');
    btn.onclick = click;
    return btn;
}

function copyButton(label, text) {
    const button = action(label, async () => {
        try {
            await navigator.clipboard.writeText(text);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Copy blocked · select text';
        }
        setTimeout(() => button.textContent = label, 2200);
    }, true);
    return button;
}

const mainResults = new Set(['Dimensions','Size','Generation size','Model','Camera','Lens']);
const detailResults = new Set(['Format','Ratio','Megapixels','Image seed','Steps','Sampler','Scheduler','Focal length','Aperture','Shutter','ISO']);

function resultValue(tag, key, value) {
    const result = dom(tag,value);
    if (value !== '—') {
        if (mainResults.has(key)) result.className = 'key-result';
        if (detailResults.has(key)) result.className = 'detail-result';
    }
    return result;
}

function properties(data) {
    const list = dom('dl');
    for (const [key,value] of cleanRows(data)) list.append(dom('dt',key),resultValue('dd',key,value));
    return list;
}

function disclosure(label, content) {
    const details = dom('details');
    details.append(dom('summary',label), content);
    return details;
}

function comparison() {
    releasePreview();
    for (const btn of byId('file-list').children) btn.setAttribute('aria-pressed',false);
    const reports = records.map(item => Object.fromEntries(cleanRows(report(item))));
    const table = dom('table');
    const header = table.insertRow();
    header.append(dom('th','Field'), ...records.map(item => dom('th', item.name)));
    const keys = new Set(reports.flatMap(row => Object.keys(row)));
    for (const key of keys) {
        if (key === 'name' || key === 'GPS') continue;
        const values = reports.map(row => row[key] ?? '—');
        const tr = table.insertRow();
        if (new Set(values).size > 1) tr.className = 'different';
        tr.append(dom('th',key), ...values.map(v => resultValue('td',key,v)));
    }
    const scroller = dom('div',null,'comparison');
    scroller.tabIndex = 0;
    scroller.append(table);
    byId('output').replaceChildren(dom('p','Differences are highlighted. Select an image to inspect it.'),scroller);
}

function exportBatch(csv) {
    const data = records.map(item => {
        const row = Object.fromEntries(cleanRows(report(item)));
        if (item.gps) row.GPS = 'Present';
        return row;
    });
    if (!csv) return exportJSON(data,'image-metadata');
    const columns = [...new Set(data.flatMap(row => Object.keys(row)))];
    const quote = value => {
        let text = String(value ?? '');
        if (/^\s*[=+@-]/.test(text)) text = "'" + text;
        return '"' + text.replaceAll('"','""') + '"';
    };
    const rows = [columns, ...data.map(row => columns.map(col => row[col]))];
    const content = rows.map(row => row.map(quote).join(',')).join('\r\n');
    downloadBlob(new Blob(['\ufeff',content], {type:'text/csv;charset=utf-8'}),'image-metadata.csv');
}

async function cleanCopy(item, button) {
    button.disabled = true;
    try {
        const img = await loadPhoto(item.file);
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext('2d').drawImage(img,0,0);
        downloadBlob(await encodeCanvas(canvas,'image/png'), 'clean-image.png');
    } catch {
        byId('meta-status').textContent = 'Could not render a clean copy at this size in this browser.';
    } finally { button.disabled = false; }
}

function technicalDetails(item) {
    const panel = dom('div');
    const search = dom('input');
    search.type = 'search';
    search.placeholder = 'Search metadata, tags and node IDs';
    search.setAttribute('aria-label',search.placeholder);
    const output = dom('pre');
    const details = disclosure('Technical details', panel);
    panel.append(search,output);
    let lines;
    function refresh() {
        if (!details.open) return;
        if (!lines) {
            const {prompt,workflow,...other} = item.text;
            const data = {file: imageFields(item), structure:item.structure, tags:item.exif,
                prompt:item.ai.graph || prompt, workflow:item.ai.workflow || workflow, text:other, warnings:item.warnings};
            lines = JSON.stringify(data,null,2).split('\n');
        }
        const query = search.value.toLowerCase();
        output.textContent = lines.filter(line => line.toLowerCase().includes(query)).join('\n') || 'No matching fields.';
    }
    details.ontoggle = refresh;
    search.oninput = refresh;
    const steps = dom('p','The browser reads file headers and camera tags, decodes PNG text, then follows the saved image connections to find the sampler and text encoder. Unavailable fields are omitted.');
    panel.append(disclosure('Parsing flow',steps));
    if (item.structure.length) {
        const bars = dom('div',null,'structure');
        for (const {type,length} of item.structure) {
            const bar = dom('span');
            bar.style.flexGrow = length;
            bar.title = type + ' · ' + formatSize(length);
            bars.append(bar);
        }
        panel.append(dom('p',item.format==='JPEG'?'JPEG header segments':'PNG chunks'),bars);
    }
    return details;
}

let records = [];
let previewURL;
let batchId = 0;
function releasePreview() {
    if (previewURL) URL.revokeObjectURL(previewURL);
    previewURL = null;
}

function displayMetadata(item) {
    releasePreview();
    const {ai,camera} = item;
    const name = item.name.replace(/\.[^.]+$/, '');
    const output = byId('output');
    const top = dom('div',null,'summary');
    const photo = dom('img');
    previewURL = URL.createObjectURL(item.file);
    photo.src = previewURL;
    photo.alt = '';
    photo.onerror = () => photo.hidden = true;
    const headline = dom('div');
    const fields = imageFields(item);
    const stats = dom('p');
    for (const key of ['Format','Dimensions','Ratio','Megapixels','Size']) {
        if (!fields[key]) continue;
        if (stats.childElementCount) stats.append(' · ');
        stats.append(resultValue('span',key,key === 'Megapixels' ? fields[key]+' MP' : fields[key]));
    }
    headline.append(dom('h1',item.name),stats);
    top.append(photo,headline);
    output.replaceChildren(top);
    for (const [i,button] of [...byId('file-list').children].entries()) button.setAttribute('aria-pressed',records[i] === item);
    if (item.warnings.length) output.append(dom('p',item.warnings.join(' '),'notice'));
    const grid = dom('div',null,'report-grid');
    const main = dom('div',null,'panel');
    const side = dom('div',null,'panel');
    output.append(grid);
    grid.append(main,side);
    if (ai.outputs.length > 1) {
        if (item.text.resolved_prompt || item.text.prompt_resolved) {
            const saved = item.text.resolved_prompt || unwrap(item.text.prompt_resolved);
            const savedPanel = dom('div');
            savedPanel.append(copyButton('Copy exact prompt',saved),dom('pre',saved));
            main.append(disclosure('Saved prompt for this file',savedPanel));
        }
        const label = dom('label','Image output');
        const choice = dom('select');
        for (const id of ai.outputs) choice.add(new Option('#'+id+' · '+ai.graph[id].class_type,id,false,id===ai.output));
        choice.onchange = () => {
            item.ai = inspectAI(item.text,choice.value);
            displayMetadata(item);
        };
        label.append(choice);
        main.append(label);
    }
    const full = ai.resolved || ai.original || ai.parameters;
    if (full) {
        const heading = dom('div',null,'actions');
        heading.append(dom('h2',ai.resolved ? 'Resolved prompt' : ai.parameters && !ai.original ? 'Parameters' : 'Prompt template'),
            copyButton(ai.resolved ? 'Copy exact prompt' : 'Copy text',full));
        main.append(heading,dom('small',ai.source || (ai.parameters ? 'Saved settings' : 'Template only')));
        const parsed = parseJSON(full);
        const rows = captionFields(full);
        if (cleanRows(rows).length) main.append(properties(rows));
        if (parsed) {
            const json = disclosure('Formatted JSON',dom('pre',JSON.stringify(parsed,null,2)));
            json.open = !cleanRows(rows).length;
            main.append(json);
        } else main.append(dom('p',full,'prompt-text'));
        if (ai.original && ai.original !== full) main.append(disclosure('Original prompt',dom('pre',ai.original)));
    }
    if (ai.negative) main.append(disclosure('Negative prompt',dom('pre',ai.negative)));
    if (Object.keys(ai.wildcards).length) main.append(disclosure('Wildcard sources & seeds',properties(ai.wildcards)));
    const capture = Object.fromEntries(Object.entries(camera).slice(0,8));
    const hasCapture = cleanRows(capture).length > 0;
    if (hasCapture) main.append(dom('h2','Capture settings'),properties(capture));
    if (cleanRows(ai.fields).length) {
        side.append(dom('h2','Generation settings'),properties(ai.fields));
    }
    const info = full || hasCapture ? side : main;
    info.append(dom('h2','Image details'),properties(fields));
    const details = Object.fromEntries(Object.entries(camera).slice(8));
    if (cleanRows(details).length) side.append(dom('h2','Additional tags'),properties(details));
    if (item.gps) {
        const coords = [item.gps.latitude,item.gps.longitude].join(', ');
        const gps = dom('div',coords);
        gps.append(copyButton('Copy GPS',coords));
        main.prepend(disclosure('Reveal GPS coordinates',gps));
    }
    const actions = dom('div',null,'actions');
    const saveGraph = (text,suffix) => downloadBlob(new Blob([text],{type:'application/json'}),name+suffix+'.json');
    if (ai.workflow) actions.append(action('Download workflow',()=>saveGraph(ai.workflowText,'_workflow'),true));
    if (ai.graph) actions.append(action('API graph',()=>saveGraph(ai.graphText,'_api')));
    actions.append(action('Add to collage',()=>sendToCollage([item])));
    side.prepend(actions);
    const downloads = dom('div',null,'actions');
    downloads.append(action('Export JSON',()=>exportJSON({...report(item),tags:item.exif,structure:item.structure,text:item.text},name+'_metadata')),
        action('Shareable report',()=>exportJSON(report(item,true),'image-settings')),
        action('Clean PNG',event=>cleanCopy(item,event.currentTarget)));
    side.append(dom('h2','Downloads'),downloads,dom('small','Shareable reports include basic image and exposure settings. Clean PNG re-encodes the visible frame without source metadata.'));
    output.append(technicalDetails(item));
}

async function readFiles(files, append) {
    if (!files.length) return;
    const id = ++batchId;
    const errors = [];
    const loaded = [];
    for (const file of files) {
        if (id !== batchId) return;
        byId('meta-status').textContent = 'Reading ' + file.name;
        try { loaded.push(await inspect(file)); }
        catch { errors.push(file.name); }
    }
    if (id !== batchId) return;
    byId('meta-status').textContent = errors.length ? 'Could not read ' + errors.join(', ') : '';
    if (!loaded.length) return;
    records = append ? records.concat(loaded) : loaded;
    byId('uploadZone').hidden = true;
    byId('batch').hidden = false;
    for (const key of ['compare','csv','batch-json','send-all','file-list']) byId(key).hidden = records.length < 2;
    byId('file-list').replaceChildren(...records.map(item => action(item.name,()=>displayMetadata(item))));
    displayMetadata(loaded[0]);
}

function sendToCollage(items) {
    location.hash = 'collage';
    addPhotos(items.map(item => item.file));
}

let appendBatch = false;
function chooseImages(append) {
    appendBatch = append;
    byId('fileInput').click();
}
byId('uploadZone').onclick = byId('change').onclick = () => chooseImages(false);
byId('more').onclick = () => chooseImages(true);
byId('fileInput').onchange = event => {
    readFiles(Array.from(event.target.files),appendBatch);
    event.target.value = '';
};
bindDrop(byId('metadata-tab'),files=>readFiles(files,false));
byId('csv').onclick = () => exportBatch(true);
byId('batch-json').onclick = () => exportBatch(false);
byId('compare').onclick = comparison;
byId('send-all').onclick = () => sendToCollage(records);
byId('clear-meta').onclick = () => {
    batchId++;
    releasePreview();
    records = [];
    byId('file-list').replaceChildren();
    byId('output').replaceChildren();
    byId('batch').hidden = true;
    byId('uploadZone').hidden = false;
    byId('meta-status').textContent = '';
};
