// Static elevation plot on the empty workspace. Split the mesh into tiles for Collage.
function drawTerrain(canvas, split) {
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    function height(x, y) {
        const peak = (a, b, w, h) => Math.exp(-(((x-a)/w)**2 + ((y-b)/h)**2));
        const ridge = .83 * peak(-.15, -.15, .35, .44) + .58 * peak(.44, -.42, .28, .34)
            + .44 * peak(-.57, .35, .35, .3) + .35 * peak(.36, .32, .32, .35);
        const noise = Math.sin(15*x+4*y) * Math.cos(12*y) + .5*Math.sin(21*x-19*y)
            + .3*Math.cos(38*x+24*y) + .18*Math.sin(60*x-37*y);
        return Math.min(1, (1-Math.max(Math.abs(x),Math.abs(y)))*5) * ridge * (1+.16*noise);
    }
    const columns = 144, rows = 100;
    const surface = x => split ? .91*x + (x < 0 ? -.09 : .09) : x;
    let summit;
    for (let j = 0; j <= rows; j++) {
        const y = 2*j/rows - 1;
        if (split && j === rows/2) continue;
        for (let i = 0; i <= columns; i++) {
            if (split && i === columns/2) continue;
            const x = 2*i/columns - 1;
            const z = height(x,y);
            const u = 300 + surface(x)*187 - surface(y)*87;
            const v = 245 + surface(x)*41 + surface(y)*74 - z*177;
            if (!summit || z > summit.z) summit = {u,v,z};
            const edge = i === 0 || i === columns || j === 0 || j === rows;
            const size = edge || z > .2 ? 1.45 : 1;
            ctx.fillStyle = z > .62 ? '#b4ffef' : '#56e1de';
            ctx.globalAlpha = edge ? .8 : (i%8 === 0 || j%10 === 0 ? .4 : .17) + z*.83;
            ctx.fillRect(u,v,size,size);
        }
    }
    const {u,v} = summit;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#f8b266';
    ctx.beginPath();
    ctx.moveTo(u-7,v);
    ctx.lineTo(u+7,v);
    ctx.moveTo(u,v-7);
    ctx.lineTo(u,v+7);
    ctx.stroke();
    ctx.globalAlpha = .6;
    ctx.setLineDash([2,4]);
    ctx.beginPath();
    ctx.moveTo(u,v+10);
    ctx.lineTo(u,v+summit.z*177);
    ctx.stroke();
}

drawTerrain(document.querySelector('#uploadZone canvas'), false);
drawTerrain(document.querySelector('#merger-dropzone canvas'), true);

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
