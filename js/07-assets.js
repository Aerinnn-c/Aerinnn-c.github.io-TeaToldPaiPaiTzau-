/** 相框與貼紙載入、素材按鈕建立；Promise 回呼於目前同步初始化後執行。 */

$('logo').src = assets.logo;

msg('正在載入原始素材…');

// 先載入兩款相框，再依順序建立貼紙按鈕。
Promise.all([
    load(assets.frame0), load(assets.frame1)
]).then(async (f) => {
    frames.push(...f);
    ready = true;
    document.querySelectorAll('[data-f]').forEach(b => {
        let im = document.createElement('img');
        im.src = assets["frame" + b.dataset.f];
        b.prepend(im);
    });
    sync();
    msg('');
    for (const i of [
        "IMG_3017", "IMG_3018", "IMG_3020", "IMG_3021", "IMG_3022", "IMG_3023", "IMG_3024", "IMG_3025", "IMG_3026", "IMG_3040", "IMG_3041", "IMG_3042", "IMG_3043", "IMG_3044", "IMG_3045", "IMG_3046", "IMG_3048", "IMG_3049", "IMG_3050"
    ]) {
        try {
            stickerImages[i] = await load(assets[i]);
            let b = document.createElement('button'), im = document.createElement('img'), cap = document.createElement('span');
            im.src = assets[i];
            im.alt = stickerCaps[i] || ('貼紙 ' + i);
            b.title = im.alt;
            cap.className = 'sticker-cap';
            cap.textContent = im.alt;
            b.append(im, cap);
            b.onclick = () => add(i);
            $([
                'IMG_3048', 'IMG_3049', 'IMG_3050'
            ].includes(i) ? 'doodles' : 'stickers').append(b);
        }
        catch (e) {
            msg('部分貼紙載入失敗');
        }
    }
}).catch(() => msg('相框載入失敗，請使用 Chrome 開啟下載檔案'));

sync();

document.fonts.ready.then(() => {
    if (ready)
        draw();
});

