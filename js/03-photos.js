/** 相框切換、照片上傳、刪除、縮放與濾鏡。 */

document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    frame = +b.dataset.f;
    boxes = layouts[frame];
    sync();
});

document.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    slot = +b.dataset.i;
    selected = null;
    sync();
});

$('upload').onclick = () => $('file').click();

$('file').onchange = () => {
    let f = $('file').files[0], i = slot;
    if (!f)
        return;
    let url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
        photos[i] = {
            img: im, z: 1, x: 0, y: 0, filter: 'none'
        };
        if (i < 2)
            slot = i + 1;
        URL.revokeObjectURL(url);
        sync();
        msg('照片已匯入');
    };
    im.onerror = () => {
        URL.revokeObjectURL(url);
        msg('無法讀取，請改用 JPEG 或 PNG');
    };
    im.src = url;
    $('file').value = '';
};

// 歷史示範圖片函式，現有介面未使用，保留原始行為。
function sample(i) {
    let a = document.createElement('canvas');
    a.width = 800;
    a.height = 500;
    let g = a.getContext('2d');
    g.fillStyle = [
        '#a8b9a0', '#d8b48e', '#a8b8bf'
    ][i];
    g.fillRect(0, 0, 800, 500);
    g.fillStyle = '#f4e4b9';
    g.beginPath();
    g.arc(630, 90, 45, 0, 7);
    g.fill();
    g.fillStyle = '#657a60';
    g.beginPath();
    g.moveTo(0, 500);
    g.lineTo(230, 140);
    g.lineTo(430, 400);
    g.lineTo(620, 200);
    g.lineTo(800, 500);
    g.fill();
    g.fillStyle = '#fff';
    g.font = 'bold 40px GenSen, sans-serif';
    g.fillText('PHOTO ' + (i + 1), 40, 450);
    return {
        img: a, z: 1, x: 0, y: 0, filter: 'none'
    };
}

if ($('sample'))
    $('sample').onclick = () => {
    };

$('removePhoto').onclick = () => {
    if (!photos[slot])
        return;
    if (confirm('要刪除這一格的照片嗎？')) {
        photos[slot] = null;
        sync();
        msg('已刪除照片');
    }
};

$('zoom').oninput = e => {
    if (photos[slot]) {
        photos[slot].z = +e.target.value;
        draw();
    }
};

$('filter').onchange = e => {
    if (photos[slot]) {
        photos[slot].filter = e.target.value;
        draw();
    }
};

