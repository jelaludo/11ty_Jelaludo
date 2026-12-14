// Render both illustrations at double resolution.
const compactCamera = window.matchMedia('(max-width: 980px)');

const portrait = new Image();
const photoCanvas = document.querySelector('#uploadZone canvas');
const aiCanvas = document.getElementById('ai-example');
const exampleValues = {
    focal: ['50 mm','85 mm','70 mm','35 mm','24 mm','105 mm'],
    aperture: ['f/1.4','f/2.8','f/11','f/4','f/5.6','f/8'],
    seed: ['987344832','404829157','280036014','661079341'],
    wildcards: ['3','5','2','4']
};
const valuePainters = {};

function drawExample(canvas) {
    const compact = compactCamera.matches;
    const ctx = canvas.getContext('2d');
    const ink = '#061014', teal = '#69e2df', orange = '#ffab57';
    const tau = Math.PI * 2;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.clearRect(0,0,600,540);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // The faint byte columns match the PNG and EXIF examples.
    const bytes = canvas === aiCanvas
        ? '89504E470D0A1A0A0000000D49484452000006000000040008020000007445587470726F6D707400776F726B666C6F77'
        : '4578696600004D4D002A00000008' + '829A000500000001' + '829D000500000001' +
        '882700030000000100C80000' + '9003000200000014' + '920A000500000001';
    ctx.font = '10px Consolas, monospace';
    for (let col=0; col<8; col++) {
        const x = col < 4 ? 10+col*17 : 524+(col-4)*17;
        for (let row=0; row<24; row++) {
            const index = (col*34+row*2) % bytes.length;
            const phase = (row*7+col*11) % 27;
            ctx.globalAlpha = Math.sin(Math.PI*row/24) * (.12 + .51*(phase/26)**4);
            ctx.fillStyle = phase === 26 ? orange : teal;
            ctx.fillText(bytes.slice(index,index+2), x, 114+row*13);
        }
    }
    ctx.globalAlpha = 1;

    function trace(path, color = teal, fill = null, width = 1) {
        const shape = typeof path === 'string' ? new Path2D(path) : path;
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill(shape);
        }
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke(shape);
    }

    function ring(x, y, r, color = teal, fill = null, width = 1) {
        const path = new Path2D();
        path.arc(x, y, r, 0, tau);
        trace(path, color, fill, width);
    }

    function field(x, y, label, tag, value) {
        ctx.font = (compact ? '20px' : '13px')+' Consolas, monospace';
        ctx.fillStyle = teal;
        ctx.fillText(label,x,y);
        if (!compact && tag) {
            ctx.fillStyle = '#829fa2';
            ctx.fillText('0x'+tag,x+ctx.measureText(label).width+10,y);
        }
        function paint(text, opacity = 1) {
            ctx.font = (compact ? '25px' : '16px')+' Consolas, monospace';
            ctx.fillStyle = orange;
            ctx.globalAlpha = opacity;
            ctx.fillText(text,x,y+(compact ? 25 : 21));
            ctx.globalAlpha = 1;
        }
        if (exampleValues[value]) {
            const values = exampleValues[value];
            valuePainters[value] = (text, opacity) => {
                ctx.clearRect(x-1,y+4,compact ? 154 : 104,compact ? 28 : 23);
                paint(text,opacity);
            };
            paint(values[0]);
        } else paint(value);
    }

    function leader(x, y, route) {
        const line = 'M'+x+' '+y+' '+route;
        trace(line, ink, null, compact ? 4 : 2.6);
        trace(line, '#8cbdbe', null, compact ? 1.8 : .9);
        ring(x,y,compact ? 5 : 4,orange,ink,1.4);
        ring(x,y,1,orange,orange);
    }

    if (canvas === aiCanvas) {
        ctx.drawImage(portrait,30,90,540,360);
        leader(160,185,'L94 119 V82 H14');
        field(14,46,'MODEL',null,'Ideogram 4.6');
        leader(307,149,'V78 L285 56 H218');
        field(218,21,'DIMENSIONS',null,'1536 × 1024');
        leader(426,174,'L483 117 V82 H586');
        field(480,46,'STEPS',null,'12');
        leader(165,303,'L86 382 V429 H14');
        field(14,452,'WILDCARDS',null,'wildcards');
        field(14,502,'SAMPLER',null,'Euler');
        leader(283,346,'V424 L242 465 H203');
        field(203,487,'SEED',null,'seed');
        leader(413,324,'L520 431 H586');
        field(455,456,'FILE SIZE',null,'1.37 MB');
        return;
    }

    drawCamera(ctx,trace,ring);
    leader(144,168,'L100 124 V82 H14');
    field(14,46,'EXPOSURE','829A','1/500 s');
    leader(284,123,'V76 L264 56 H185');
    field(185,21,'CAPTURED','9003','2026:04:27 16:38:12');
    leader(421,129,'L468 82 H586');
    field(476,46,'ISO','8827','200');
    leader(151,326,'L89 388 V429 H14');
    field(14,452,'GPS LAT','0002','35.6812° N');
    field(14,502,'GPS LON','0004','139.7671° E');
    leader(278,334,'V423 L236 465 H203');
    field(203,487,'FOCAL LENGTH','920A','focal');
    leader(438,335,'L534 431 H586');
    field(455,456,'APERTURE','829D','aperture');
}

function drawCamera(ctx, trace, ring) {
    const ink = '#061014', teal = '#69e2df', dim = '#327b80', bright = '#b0fbef', orange = '#ffab57';
    const tau = Math.PI * 2;
    ctx.save();
    ctx.translate(0,70);
    ctx.transform(.88, -.14, 0, .96, 307, 199);

    function dots(x, y, w, h, step, color) {
        ctx.fillStyle = color;
        for (let j = 0; j < h; j += step) {
            for (let i = 0; i < w; i += step) ctx.fillRect(x+i, y+j, 1.45, 1.45);
        }
    }

    // Project the same outline along the optical axis to form the side and top faces.
    function shell(path, depth, steps) {
        const shape = new Path2D(path);
        for (let i = steps; i >= 0; i--) {
            ctx.save();
            ctx.translate(-.59*depth*i/steps, -.32*depth*i/steps);
            trace(shape, i === steps || !i ? teal : dim, ink, i === steps || !i ? 1.5 : .65);
            ctx.restore();
        }
    }

    function dial(x, y, radius, height) {
        ctx.save();
        ctx.translate(x,y);
        ctx.transform(1, 0, .59, .32, 0, 0);
        for (let i = 0; i <= height; i += 3) {
            ring(i*.59/.32, -i/.32, radius, i ? dim : teal, ink);
        }
        ctx.translate(height*.59/.32, -height/.32);
        ring(0,0,radius,bright,ink,1.6);
        ring(0,0,radius-5,dim);
        ring(0,0,radius*.48,teal);
        for (let i=0; i<24; i++) {
            ctx.rotate(tau/24);
            trace('M0 '+(radius-10)+' V'+(radius-6), i%6 ? teal : orange,null,2);
        }
        ctx.restore();
    }

    shell('M-200 -99 H200 Q218 -99 218 -81 V100 Q218 118 200 118 H-200 Q-218 118 -218 100 V-81 Q-218 -99 -200 -99Z', 94, 12);
    trace('M-218 -62 H218 M-218 -57 H218 M-218 101 H218 M-218 107 H218 M-209 -94 H207',dim);
    dots(-211,-50,420,146,5,'#33666b');
    trace('M-218 -62 L-273 -92 M-218 101 L-273 71 M-218 107 L-273 77 M-201 -99 L-256 -129 M200 -99 L145 -129',teal);
    dial(130,-114,32,12);
    dial(-185,-117,34,15);
    dial(-125,-109,17,9);
    shell('M-63 -65 L-35 -135 Q-31 -144 -21 -144 H62 Q73 -144 77 -135 L107 -65Z', 78, 9);
    trace('M-54 -71 L-27 -134 H69 L98 -71 M-35 -135 L-81 -160 M-21 -144 L-67 -169 M62 -144 L16 -169',dim);
    trace('M-22 -144 L-45 -156 V-162 L5 -162 L28 -150 V-144Z',teal,ink);
    trace('M-45 -162 L-22 -150 H28 M-22 -150 V-144 M-35 -162 L-14 -151 M-5 -162 L16 -151',dim);
    trace('M-5 -115 H45 M-9 -109 H49 M-13 -103 H53',teal);
    shell('M-192 -71 H-144 Q-119 -71 -119 -42 V101 Q-119 115 -139 115 H-191 Q-215 115 -215 89 V-44 Q-215 -71 -192 -71Z',36,7);
    trace('M-211 -35 Q-211 -65 -188 -65 H-145 Q-124 -65 -124 -40 V95 Q-124 109 -144 109 H-191 Q-211 109 -211 86Z',dim);
    dots(-204,-39,78,138,4,'#51a8aa');
    trace('M-200 -60 H-152 L-142 -52 H-190Z',orange);
    ring(-102,-31,10,teal,ink);
    ring(-102,-31,5,orange);
    ring(159,-81,9,teal,ink);
    ring(159,-81,5,dim);
    trace('M-235 -55 h-13 v15 h13Z M218 -77 h13 v13 h-13Z',teal,ink);

    // Concentric barrel sections and knurled focus rings.
    ctx.translate(22,13);
    function barrel(start, end, radius, grooves, color = teal) {
        const x = (end-start)*.59, y = (end-start)*.32;
        ring(0,0,radius,color,ink,1.5);
        for (let i=0; i<grooves; i++) {
            const angle = 2.05 + i*Math.PI/grooves;
            const u = Math.cos(angle)*radius, v = Math.sin(angle)*radius;
            const path = new Path2D();
            path.moveTo(u,v);
            path.lineTo(u+x,v+y);
            trace(path,i%5 ? dim : color,null,i%5 ? .7 : 1.15);
        }
        ctx.translate(x,y);
        ring(0,0,radius,color,ink,1.3);
    }
    barrel(0,12,115,46);
    barrel(12,35,110,44);
    barrel(35,41,111,36,orange);
    barrel(41,81,105,98);
    barrel(81,95,105,16);
    barrel(95,149,109,120);
    barrel(149,160,107,38);
    barrel(160,172,110,40,bright);
    for (const r of [106,101,89,85,82,78,73]) ring(0,0,r,r===85 ? teal : dim);
    for (let i=0; i<120; i++) {
        ctx.rotate(tau/120);
        trace(i%5 ? 'M0 -97 V-95' : 'M0 -99 V-93',i%15 ? teal : orange,null,1.35);
    }
    ring(0,0,69,bright,'#081c21');
    for (let i=0; i<9; i++) {
        ctx.rotate(tau/9);
        trace('M-11 -30 Q33 -32 63 28',teal);
        trace('M-1 -34 Q37 -34 64 24 M10 -37 Q40 -36 65 20',dim,null,.7);
    }
    ring(0,0,30,orange,ink,1.5);
    ring(0,0,24,dim);
    trace('M-45 -48 A66 66 0 0 1 34 -56 M44 49 A66 66 0 0 1 -19 63',bright,null,2);
    trace('M-6 0 H6 M0 -6 V6',orange);
    ctx.restore();
}

// Three instant prints, each drawn in its own local coordinates.
function drawPrints(canvas) {
    const ctx = canvas.getContext('2d');
    const ink = '#061014', teal = '#69e2df', dim = '#327b80', bright = '#b0fbef', orange = '#ffab57';
    ctx.scale(2,2);
    ctx.lineJoin = 'round';

    function frame(x,y,tilt,scale) {
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(tilt);
        ctx.scale(scale,scale);
        ctx.translate(-110,-126);
        ctx.fillStyle = ink;
        ctx.strokeStyle = teal;
        ctx.lineWidth = 1.6;
        ctx.fillRect(0,0,220,252);
        ctx.strokeRect(0,0,220,252);
        ctx.lineWidth = .8;
        ctx.strokeStyle = dim;
        ctx.strokeRect(4,4,212,244);
        ctx.strokeRect(12,12,196,196);
        ctx.fillStyle = teal;
        for (let j=0;j<3;j++) {
            for (let i=0;i<8;i++) ctx.fillRect(15+i*4,222+j*4,1.5,1.5);
        }
        ctx.strokeStyle = orange;
        ctx.strokeRect(180,222,12,8);
        ctx.strokeRect(196,222,7,8);
        ctx.beginPath();
        ctx.rect(12,12,196,196);
        ctx.clip();
        ctx.strokeStyle = teal;
        for (let y=17;y<208;y+=5) {
            ctx.fillStyle = 'rgba(97,220,217,'+(.09+y/630)+')';
            for (let x=17;x<208;x+=5) ctx.fillRect(x,y,1.25,1.25);
        }
    }

    function line(data, color = teal, width = 1, fill = null) {
        const path = new Path2D(data);
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill(path);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke(path);
    }

    function sun(x,y,r) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x,y,r,0,2*Math.PI);
        ctx.clip();
        ctx.fillStyle = orange;
        for (let i=-r;i<r;i+=3) ctx.fillRect(x-r,y+i,2*r,1.4-i/r*.65);
        ctx.restore();
    }

    // Skyline
    frame(166,181,-.26,1.02);
    sun(49,70,24);
    line('M101 118 V38 M104 63 H98 M106 69 H96',orange,1.4);
    for (const [x,y,w] of [[9,139,29],[33,104,25],[52,122,32],[90,85,22],[83,94,36],[114,136,45],[68,158,25],[16,181,38]]) {
        ctx.fillStyle = ink;
        ctx.fillRect(x,y,w,209-y);
        ctx.strokeStyle = teal;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(x,y,w,209-y);
        for (let i=x+4;i<x+w-2;i+=5) {
            for (let j=y+5;j<208;j+=7) {
                ctx.fillStyle = (i*7+j)%9 < 2 ? orange : dim;
                ctx.fillRect(i,j,2,3);
            }
        }
    }
    ctx.restore();

    // Palm fronds over a beach
    frame(435,178,.27,1.02);
    line('M10 153 H211 M18 166 Q82 155 156 160 T206 166 M90 202 Q134 168 211 176',teal);
    line('M142 206 Q165 143 138 77 Q172 133 155 208Z',teal,1.3,ink);
    for (let i=0;i<12;i++) line('M153 '+(132+i*6)+' l9 4',dim);
    ctx.translate(138,78);
    for (const [angle,length] of [[-2.4,45],[-1.2,45],[-.4,68],[.12,72],[.78,49],[1.93,56],[2.72,67],[3.37,67]]) {
        ctx.save();
        ctx.rotate(angle);
        ctx.scale(length/65,length/65);
        line('M0 0 Q32 -23 65 6',teal,1.6);
        for (let i=1;i<=15;i++) {
            const x = i*4, y = -.7*x+.012*x*x;
            line('M'+x+' '+y+' l8 -6 M'+x+' '+y+' l5 '+(4+12*Math.sin(i/5)),teal,1.1);
        }
        ctx.restore();
    }
    ctx.restore();

    // A torii at sunset
    frame(297,220,-.048,1.16);
    sun(110,109,61);
    line('M12 148 H208 M12 152 H208',teal);
    for (let y=155;y<208;y+=4) {
        for (let x=12+(y%7);x<208;x+=23) {
            const glint = Math.abs(x-100) < (210-y)*.59;
            ctx.fillStyle = glint ? orange : dim;
            ctx.fillRect(x,y,5+(x*y%16),1.3);
        }
    }
    line('M21 51 q6 -2 11 4 q1 -6 9 -8 M41 36 q4 0 7 4 q2 -5 7 -5 M161 54 q7 -2 11 4 q3 -6 10 -7',bright,1.25);
    line('M34 80 Q110 95 186 80 L179 89 Q110 102 41 89Z',bright,1.6,ink);
    line('M46 90 Q110 103 174 90 L170 96 Q110 107 50 96Z',teal,1.2,ink);
    line('M67 99 L59 159 H70 L77 100Z M143 100 L150 159 H161 L153 99Z M106 101 V115 H114 V101Z',bright,1.35,ink);
    line('M45 111 H175 V117 H45Z M56 153 H73 V160 H56Z M147 153 H164 V160 H147Z',teal,1.3,ink);
    line('M62 165 L58 191 M69 165 L67 181 M153 166 L156 192 M159 165 L162 186',teal,1);
    ctx.restore();
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const photoButton = byId('show-photo');
const aiButton = byId('show-ai');
const playButton = byId('toggle-examples');
let playing = !motionPreference.matches;
let visible = false;
let step = 0;
let timer;
let fadeFrame;

// Only repaint the changing number during its brief fade.
function changeValue(key) {
    const values = exampleValues[key];
    const previous = values.shift();
    values.push(previous);
    const start = performance.now();
    function fade(now) {
        const progress = Math.max(0,Math.min(1,(now-start)/900));
        valuePainters[key](progress < .5 ? previous : values[0], Math.abs(Math.cos(progress*Math.PI)));
        if (progress < 1) fadeFrame = requestAnimationFrame(fade);
    }
    fadeFrame = requestAnimationFrame(fade);
}

function showExample(ai) {
    step = 0;
    photoButton.setAttribute('aria-pressed', !ai);
    aiButton.setAttribute('aria-pressed', ai);
    photoCanvas.classList.toggle('inactive', ai);
    aiCanvas.classList.toggle('inactive', !ai);
}

function advanceExample() {
    const ai = !aiCanvas.classList.contains('inactive');
    if (step === 2) showExample(!ai);
    else {
        const fields = ai ? ['seed','wildcards'] : ['focal','aperture'];
        changeValue(fields[step++]);
    }
}

function scheduleExamples() {
    clearInterval(timer);
    if (playing && visible && !document.hidden && portrait.naturalWidth) {
        timer = setInterval(advanceExample, 4000);
    }
}

function setPlaying(enabled) {
    playing = enabled;
    playButton.textContent = enabled ? 'Ⅱ' : '▶';
    playButton.title = enabled ? 'Pause examples' : 'Play examples';
    playButton.setAttribute('aria-label',playButton.title);
    scheduleExamples();
}

function renderExamples() {
    cancelAnimationFrame(fadeFrame);
    drawExample(photoCanvas);
    if (portrait.naturalWidth) drawExample(aiCanvas);
}

photoButton.onclick = aiButton.onclick = event => {
    showExample(event.currentTarget === aiButton);
    setPlaying(false);
};
playButton.onclick = () => setPlaying(!playing);
motionPreference.addEventListener('change', () => setPlaying(!motionPreference.matches));
compactCamera.addEventListener('change', renderExamples);
document.addEventListener('visibilitychange',scheduleExamples);
new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scheduleExamples();
}).observe(byId('uploadZone'));

renderExamples();
portrait.onload = () => {
    drawExample(aiCanvas);
    byId('example-controls').hidden = false;
    setPlaying(playing);
};
portrait.src = '/photos/bareblocks-portrait.webp';

drawPrints(document.querySelector('#merger-dropzone canvas'));

function updateFileCount() {
    const count = byId('metadata-tab').hidden ? photos.length : records.length;
    byId('bb-count').textContent = String(count).padStart(2,'0') + (count === 1 ? ' file' : ' files');
}

const fileCountObserver = new MutationObserver(updateFileCount);
fileCountObserver.observe(byId('file-list'), {childList:true});
fileCountObserver.observe(byId('cells'), {childList:true});
window.addEventListener('hashchange', updateFileCount);
updateFileCount();

function updateClock() {
    byId('bb-time').textContent = new Date().toTimeString().slice(0,8);
}
updateClock();
setInterval(updateClock, 1000);

function editingControl(event) {
    return dialog.open || event.target.isContentEditable || event.target.matches?.('input, textarea, select');
}

document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.key !== 'o' || event.ctrlKey || event.metaKey || event.altKey || event.repeat || editingControl(event)) return;
    if (byId('metadata-tab').hidden) byId('merger-file-input').click();
    else chooseImages(records.length > 0);
});

document.addEventListener('paste', event => {
    if (editingControl(event)) return;
    const images = Array.from(event.clipboardData.files).filter(file => file.type.startsWith('image/'));
    if (!images.length) return;
    event.preventDefault();
    if (byId('metadata-tab').hidden) addPhotos(images);
    else readFiles(images, true);
});
