/** 圖片載入、裁切限制、畫布繪製與介面同步。draw(true) 不繪製操作框。 */

function load(src) {
    return new Promise((resolve, reject) => {
        let im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = src;
    });
}

// 限制照片位移，避免在旋轉相框內露出空白。
function clamp(p, b) {
    let k = Math.max(b.w / p.img.width, b.h / p.img.height) * p.z;
    let mx = (p.img.width * k - b.w) / 2, my = (p.img.height * k - b.h) / 2;
    p.x = Math.max(-mx, Math.min(mx, p.x));
    p.y = Math.max(-my, Math.min(my, p.y));
}

function msg(s) {
    $('status').textContent = s;
}

function rounded(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
}

// 繪製順序：照片 → 相框 → 貼紙／文字 → 選取框。
function draw(clean = false) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, 1080, 1920);
    if (!ready)
        return;
    boxes.forEach((b, i) => {
        let p = photos[i];
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.a);
        ctx.beginPath();
        ctx.rect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.clip();
        ctx.fillStyle = '#e5e6d5';
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        if (p) {
            clamp(p, b);
            let k = Math.max(b.w / p.img.width, b.h / p.img.height) * p.z, w = p.img.width * k, h = p.img.height * k;
            ctx.filter = p.filter;
            ctx.drawImage(p.img, -w / 2 + p.x, -h / 2 + p.y, w, h);
            ctx.filter = 'none';
        }
        else if (!clean) {
            ctx.fillStyle = '#53634b';
            ctx.textAlign = 'center';
            ctx.font = '40px GenSen, sans-serif';
            ctx.fillText('＋ 照片 ' + (i + 1), 0, 0);
        }
        ctx.restore();
    });
    ctx.drawImage(frames[frame], 0, 0, 1080, 1920);
    items.forEach(o => {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(o.r * Math.PI / 180);
        ctx.scale(o.s, o.s);
        if (o.art) {
            ctx.drawImage(o.art, -o.w / 2, -o.h / 2, o.w, o.h);
        }
        else {
            ctx.font = 'bold 48px GenSen, sans-serif';
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#43543f';
            ctx.strokeStyle = '#fff7e8';
            ctx.lineWidth = 8;
            ctx.strokeText(o.v, 0, 0);
            ctx.fillText(o.v, 0, 0);
        }
        if (!clean && stage === 2 && o === selected) {
            ctx.strokeStyle = '#a85f49';
            ctx.lineWidth = 3;
            ctx.setLineDash([
                8, 8
            ]);
            ctx.strokeRect(-o.w / 2 - 10, -o.h / 2 - 10, o.w + 20, o.h + 20);
        }
        ctx.restore();
    });
}

// 同步控制項及畫布。
function sync() {
    document.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('active', +b.dataset.f === frame));
    document.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('active', +b.dataset.i === slot));
    let p = photos[slot];
    $('zoom').value = p?.z || 1;
    $('filter').value = p?.filter || 'none';
    $('zoom').disabled = $('filter').disabled = !p;
    $('size').disabled = $('rotation').disabled = $('deleteSticker').disabled = $('front').disabled = !selected;
    $('size').value = selected?.s || 1;
    $('rotation').value = selected?.r || 0;
    draw();
}

