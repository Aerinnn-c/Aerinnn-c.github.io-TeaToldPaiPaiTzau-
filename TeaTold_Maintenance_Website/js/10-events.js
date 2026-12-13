/** 步驟按鈕、素材列箭頭與滑鼠橫向拖曳。 */

document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => go(+b.dataset.step));

$('nextDecor').onclick = () => go(2);

$('backPhoto').onclick = () => go(1);

$('nextPrint').onclick = () => go(3);

$('backDecor').onclick = () => go(2);

document.querySelectorAll('[data-rail]').forEach(b => b.onclick = () => $(b.dataset.rail).scrollBy({
    left: +b.dataset.dir * 210, behavior: 'smooth'
}));

$('journey').querySelector('[data-step="0"]').setAttribute('aria-current', 'step');

// 滑鼠拖動素材列時避免誤觸新增貼紙。
for (const rail of [
    $('stickers'), $('doodles')
]) {
    let x = 0, left = 0, moved = false, down = false;
    rail.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse')
            return;
        down = true;
        moved = false;
        x = e.clientX;
        left = rail.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
        if (!down)
            return;
        let delta = e.clientX - x;
        if (Math.abs(delta) > 5)
            moved = true;
        if (moved) {
            rail.scrollLeft = left - delta;
            e.preventDefault();
        }
    });
    window.addEventListener('pointerup', () => {
        down = false;
    });
    rail.addEventListener('click', e => {
        if (moved) {
            e.stopImmediatePropagation();
            e.preventDefault();
            moved = false;
        }
    }, true);
}

