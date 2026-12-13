/** 四階段導覽、分頁標題、注意事項、茶啵互動與花形收合。 */

let printTimer, stream = null, facing = 'environment', cameraRequest = 0, camSlot = 0;

const intro = $('intro'), editor = $('editor');

// 四個瀏覽器分頁名稱。
const pageTitles = [
    '皂伙拍拍皂 | 新芳春茶行 晶瑩TeaTold手作&走讀體驗活動', '皂相館 | 新芳春茶行 晶瑩TeaTold手作&走讀體驗活動', '貼貼 | 新芳春茶行 晶瑩TeaTold手作&走讀體驗活動', '皂相沖洗中 | 新芳春茶行 晶瑩TeaTold手作&走讀體驗活動'
];

let stage = 0, entered = false;

function setPageTitle(n) {
    document.title = pageTitles[n] || pageTitles[0];
}

function page(edit) {
    go(edit ? 1 : 0);
}

// 切換頁面不清除照片及貼紙。
function go(n) {
    if (n > 0 && !entered) {
        $('noticeDialog').showModal();
        return;
    }
    if (n === 3 && photos.some(p => !p)) {
        msg('請先放入三張照片');
        return;
    }
    stage = n;
    setPageTitle(n);
    intro.hidden = n !== 0;
    editor.hidden = n === 0;
    $('photoStage').hidden = n !== 1;
    $('decorStage').hidden = n !== 2;
    $('finishStage').hidden = n !== 3;
    document.querySelectorAll('[data-step]').forEach(b => {
        if (+b.dataset.step === n)
            b.setAttribute('aria-current', 'step');
        else
            b.removeAttribute('aria-current');
    });
    if (n !== 3) {
        $('printer').classList.remove('show');
        clearTimeout(printTimer);
    }
    if (n === 2) {
        $('decorTools').open = true;
        $('stickerTools').open = true;
    }
    if (n === 3) {
        $('finishStage').querySelector('details').open = true;
    }
    window.scrollTo(0, 0);
    sync();
    if (n === 3)
        $('print').click();
}

setPageTitle(0);

$('start').onclick = () => $('noticeDialog').showModal();

$('noticeOk').onclick = () => {
    $('noticeDialog').close();
    entered = true;
    page(true);
};

$('noticeClose').onclick = () => $('noticeDialog').close();

$('footerHome').onclick = () => {
};

$('logo').onclick = () => {
};

document.querySelectorAll('[data-art]').forEach(im => im.src = assets[im.dataset.art]);

const moods = [
    'IMG_3018', 'IMG_3026', 'IMG_3022', 'IMG_3025', 'IMG_3023'
];

const lines = [
    '嗨！我是茶啵，準備好一起拍照了嗎？', '咔嚓！今天有好多值得記住的畫面！', '這張回憶送給你！', '想好要用哪一款相框了嗎？', '一起把茶香帶回家吧！'
];

let mood = 0;

$('introChabo').src = assets.booth;

$('peek').src = assets.peek;

// 點擊茶啵切換對話與動畫。
$('mascot').onclick = () => {
    mood = (mood + 1) % lines.length;
    $('dialogue').textContent = lines[mood];
    $('peek').hidden = false;
    $('peek').classList.remove('pop');
    void $('peek').offsetWidth;
    $('peek').classList.add('pop');
    $('mascot').classList.remove('tapped');
    void $('mascot').offsetWidth;
    $('mascot').classList.add('tapped');
};

document.querySelectorAll('details > summary').forEach(el => {
    const img = document.createElement('img');
    img.className = 'fold-flower';
    img.src = assets.flower;
    img.alt = '';
    el.append(img);
});

