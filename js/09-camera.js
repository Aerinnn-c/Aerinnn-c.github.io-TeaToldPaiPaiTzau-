/** 相機權限、鏡頭切換、快門、原生相機備案與資源釋放。 */

// 取消過期相機請求並停止媒體串流。
function stopCam() {
    cameraRequest++;
    if (stream)
        stream.getTracks().forEach(t => t.stop());
    stream = null;
    $('video').srcObject = null;
    $('capture').disabled = true;
}

// 相機需 HTTPS 或 localhost 及使用者授權。
async function startCam() {
    stopCam();
    const token = cameraRequest;
    $('camStatus').textContent = '正在開啟相機…';
    try {
        if (!navigator.mediaDevices?.getUserMedia)
            throw Error('no camera');
        const next = await navigator.mediaDevices.getUserMedia({
            audio: false, video: {
                facingMode: {
                    ideal: facing
                }, width: {
                    ideal: 1920
                }, height: {
                    ideal: 1080
                }
            }
        });
        if (token !== cameraRequest || !$('cameraDialog').open) {
            next.getTracks().forEach(t => t.stop());
            return;
        }
        stream = next;
        $('video').srcObject = stream;
        await $('video').play();
        if (token !== cameraRequest)
            return;
        $('capture').disabled = false;
        $('camStatus').textContent = '正在拍攝第 ' + (camSlot + 1) + ' 格，按下快門即可填入。';
    }
    catch (e) {
        if (token !== cameraRequest)
            return;
        $('camStatus').textContent = '無法開啟相機。請允許相機權限，或改用 HTTPS 網址／手機相機備案。';
    }
}

$('camera').onclick = () => {
    camSlot = slot;
    $('cameraDialog').showModal();
    startCam();
};

$('camClose').onclick = () => $('cameraDialog').close();

$('cameraDialog').addEventListener('close', stopCam);

$('flip').onclick = () => {
    facing = facing === 'environment' ? 'user' : 'environment';
    startCam();
};

$('capture').onclick = () => {
    const v = $('video');
    if (!v.videoWidth)
        return;
    const a = document.createElement('canvas');
    a.width = v.videoWidth;
    a.height = v.videoHeight;
    a.getContext('2d').drawImage(v, 0, 0);
    photos[camSlot] = {
        img: a, z: 1, x: 0, y: 0, filter: 'none'
    };
    if (camSlot < 2)
        slot = camSlot + 1;
    $('cameraDialog').close();
    sync();
    msg('已拍攝並填入第 ' + (camSlot + 1) + ' 格');
};

$('nativeCam').onclick = () => {
    $('nativeFile').click();
};

$('nativeFile').onchange = () => {
    const f = $('nativeFile').files[0], i = camSlot;
    if (!f)
        return;
    const url = URL.createObjectURL(f);
    load(url).then(im => {
        photos[i] = {
            img: im, z: 1, x: 0, y: 0, filter: 'none'
        };
        if (i < 2)
            slot = i + 1;
        if ($('cameraDialog').open)
            $('cameraDialog').close();
        sync();
        msg('已填入相機照片');
    }).catch(() => msg('無法讀取相片')).finally(() => URL.revokeObjectURL(url));
    $('nativeFile').value = '';
};

window.addEventListener('pagehide', stopCam);

