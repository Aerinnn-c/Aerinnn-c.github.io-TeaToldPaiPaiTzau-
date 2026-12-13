/** 觸控座標換算、單指拖曳、雙指縮放旋轉；照片使用相框局部座標。 */

// 將 CSS 顯示座標換算為實際畫布座標。
function point(e) {
    let r = c.getBoundingClientRect();
    return {
        x: (e.clientX - r.left) * 1080 / r.width, y: (e.clientY - r.top) * 1920 / r.height
    };
}

let pointers = new Map(), gesture = null;

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);

// 將全域座標轉換至旋轉相框的局部座標。
function local(p, b) {
    let dx = p.x - b.x, dy = p.y - b.y;
    return {
        x: dx * Math.cos(b.a) + dy * Math.sin(b.a), y: -dx * Math.sin(b.a) + dy * Math.cos(b.a)
    };
}

function hit(p, b) {
    let q = local(p, b);
    return Math.abs(q.x) <= b.w / 2 && Math.abs(q.y) <= b.h / 2;
}

function hitSticker(p) {
    return [
        ...items
    ].reverse().find(o => {
        let a = -o.r * Math.PI / 180, dx = (p.x - o.x) / o.s, dy = (p.y - o.y) / o.s;
        return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < o.w / 2 + 20 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) < o.h / 2 + 20;
    }) || null;
}

let emptySlot = -1;

// 第一指選擇物件，第二指建立縮放／旋轉手勢。
c.onpointerdown = e => {
    if (!ready)
        return;
    let p = point(e);
    pointers.set(e.pointerId, p);
    c.setPointerCapture(e.pointerId);
    if (pointers.size === 1) {
        drag = null;
        emptySlot = -1;
        selected = stage === 2 ? hitSticker(p) : null;
        if (selected) {
            drag = {
                o: selected, p, x: selected.x, y: selected.y
            };
            sync();
            return;
        }
        if (stage !== 1) {
            sync();
            return;
        }
        let i = boxes.findIndex(b => hit(p, b));
        if (i >= 0) {
            slot = i;
            if (photos[i])
                drag = {
                    o: photos[i], p: local(p, boxes[i]), x: photos[i].x, y: photos[i].y, b: boxes[i]
                };
            else
                emptySlot = i;
            sync();
        }
    }
    else if (pointers.size === 2) {
        emptySlot = -1;
        let v = [
            ...pointers.values()
        ], target = drag?.o || selected;
        if (target) {
            gesture = {
                target, b: drag?.b, startDist: dist(...v), startScale: target.img ? target.z : target.s, startAngle: angle(...v), r: target.r || 0
            };
            drag = null;
        }
    }
};

// 移動時即時更新畫布。
c.onpointermove = e => {
    if (!pointers.has(e.pointerId))
        return;
    let p = point(e);
    pointers.set(e.pointerId, p);
    if (gesture && pointers.size >= 2) {
        let v = [
            ...pointers.values()
        ].slice(0, 2), ratio = dist(...v) / Math.max(gesture.startDist, 1), o = gesture.target;
        if (o.img) {
            o.z = Math.max(1, Math.min(3, gesture.startScale * ratio));
            clamp(o, gesture.b);
        }
        else {
            o.s = Math.max(.4, Math.min(4, gesture.startScale * ratio));
            o.r = ((gesture.r + (angle(...v) - gesture.startAngle) * 180 / Math.PI + 540) % 360) - 180;
        }
        $('zoom').value = photos[slot]?.z || 1;
        $('size').value = selected?.s || 1;
        $('rotation').value = selected?.r || 0;
        draw();
        return;
    }
    if (!drag)
        return;
    let o = drag.o, q = drag.b ? local(p, drag.b) : p;
    o.x = drag.x + q.x - drag.p.x;
    o.y = drag.y + q.y - drag.p.y;
    if (drag.b)
        clamp(o, drag.b);
    draw();
};

c.onpointerup = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2)
        gesture = null;
    if (!pointers.size) {
        drag = null;
        if (emptySlot >= 0 && stage === 1) {
            slot = emptySlot;
            emptySlot = -1;
            sync();
            $('file').click();
        }
    }
};

c.onpointercancel = e => {
    pointers.delete(e.pointerId);
    gesture = null;
    drag = null;
    emptySlot = -1;
};

