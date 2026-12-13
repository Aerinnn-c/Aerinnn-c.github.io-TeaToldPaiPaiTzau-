/** 貼紙與文字物件、大小、角度、刪除及圖層。 */

function add(v, text = false) {
    if (!ready)
        return;
    ctx.font = 'bold 48px GenSen, sans-serif';
    let art = text ? null : stickerImages[v];
    selected = {
        v, text, art, x: 540, y: 960, s: 1, r: 0, w: text ? Math.max(100, ctx.measureText(v).width) : (v.startsWith("IMG_3050") || v.startsWith("IMG_3048") || v.startsWith("IMG_3049") ? 600 : 260), h: text ? 80 : (v.startsWith("IMG_3050") || v.startsWith("IMG_3048") || v.startsWith("IMG_3049") ? 600 * art.height / art.width : 260 * art.height / art.width)
    };
    items.push(selected);
    sync();
}

$('addText').onclick = () => {
    if ($('words').value.trim())
        add($('words').value.trim(), true);
};

$('size').oninput = e => {
    if (selected) {
        selected.s = +e.target.value;
        draw();
    }
};

$('rotation').oninput = e => {
    if (selected) {
        selected.r = +e.target.value;
        draw();
    }
};

$('deleteSticker').onclick = () => {
    if (!selected)
        return;
    if (confirm('要刪除目前選取的貼紙嗎？')) {
        items = items.filter(o => o !== selected);
        selected = null;
        sync();
        msg('已刪除貼紙');
    }
};

$('front').onclick = () => {
    if (selected) {
        items = items.filter(o => o !== selected);
        items.push(selected);
        draw();
    }
};

