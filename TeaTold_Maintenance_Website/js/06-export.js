/** PNG 輸出、下載名稱、沖印動畫與重設。 */

// 匯出乾淨畫布後恢復編輯畫面。
function output() {
    if (!ready)
        throw Error("素材尚未載入");
    draw(true);
    let url = c.toDataURL('image/png');
    draw();
    return url;
}

// 下載檔名在此修改。
function save() {
    let a = document.createElement('a');
    a.href = output();
    a.download = 'teatoldpaipaitzau.png';
    a.click();
    msg('已提出下載要求；若手機未下載，可長按沖印成品儲存。');
}

$('save').onclick = $('save2').onclick = () => {
    if (!ready || photos.some(p => !p)) {
        msg('請等待素材載入並填滿三格照片');
        return;
    }
    save();
};

// 沖印完成標語及動畫時間在此修改。
$('print').onclick = () => {
    if (!ready || photos.some(p => !p)) {
        msg('請先填滿三格照片');
        return;
    }
    $('result').src = output();
    $('printer').classList.add('show');
    $('printStatus').textContent = '茶啵正在沖印你的照片…';
    clearTimeout(printTimer);
    printTimer = setTimeout(() => {
        $('printStatus').textContent = '完成！茶香已輕輕喚起這段回憶。';
    }, 2600);
};

$('close').onclick = () => {
    go(2);
};

$('reset').onclick = () => {
    if (confirm('清除全部照片與貼紙？')) {
        photos = [
            null, null, null
        ];
        items = [];
        selected = null;
        sync();
    }
};

