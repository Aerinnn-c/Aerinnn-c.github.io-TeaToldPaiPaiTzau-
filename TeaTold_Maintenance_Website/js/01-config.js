/** 共用狀態、貼紙名稱、相框座標與素材路徑。x/y/w/h 為 1080×1920 畫布像素，a 為弧度；不要直接使用原圖座標。 */

const $ = id => document.getElementById(id), c = $('c'), ctx = c.getContext('2d');

// 貼紙 ID 與顯示文案一對一。
const stickerCaps = {
    "IMG_3017": "OK！", "IMG_3018": "請喝茶", "IMG_3020": "泡在新芳春", "IMG_3021": "！？", "IMG_3022": "比心", "IMG_3023": "啵坐專機來按讚", "IMG_3024": "好害羞", "IMG_3025": "...", "IMG_3026": "拍拍皂！", "IMG_3040": "茶啵髮箍", "IMG_3041": "茶啵眼鏡", "IMG_3042": "八字鬍", "IMG_3043": "花花", "IMG_3044": "星芳春(綠)", "IMG_3045": "星芳春(黃)", "IMG_3046": "星芳春(紅)", "IMG_3048": "星星新芳春", "IMG_3049": "我在埕裡很想你", "IMG_3050": "新芳春好好玩！"
};

// 編輯狀態保留於記憶體；重新整理不保留。
let frame = 0, slot = 0, selected = null, drag = null, photos = [
    null, null, null
], items = [];

// 兩款相框目前共用同一組幾何數值；替換素材時請重新量測。
const layouts = [
    [
        {
            "x": 666.9828, "y": 602.6973, "w": 645.639, "h": 365.0809, "a": 0.12161898
        }, {
            "x": 374.151, "y": 1042.4111, "w": 645.7468, "h": 365.1091, "a": -0.04727658
        }, {
            "x": 682.3151, "y": 1499.6015, "w": 645.6495, "h": 365.0539, "a": 0.17123873
        }
    ], [
        {
            "x": 666.9828, "y": 602.6973, "w": 645.639, "h": 365.0809, "a": 0.12161898
        }, {
            "x": 374.151, "y": 1042.4111, "w": 645.7468, "h": 365.1091, "a": -0.04727658
        }, {
            "x": 682.3151, "y": 1499.6015, "w": 645.6495, "h": 365.0539, "a": 0.17123873
        }
    ]
];

let boxes = layouts[0];

// 素材檔名須符合 assets 資料夾（含大小寫）。
const assets = {
    "IMG_3023": "assets/IMG_3023.png", "IMG_3022": "assets/IMG_3022.png", "IMG_3020": "assets/IMG_3020.png", "IMG_3017": "assets/IMG_3017.png", "IMG_3045": "assets/IMG_3045.png", "IMG_3025": "assets/IMG_3025.png", "IMG_3018": "assets/IMG_3018.png", "IMG_3024": "assets/IMG_3024.png", "IMG_3021": "assets/IMG_3021.png", "IMG_3026": "assets/IMG_3026.png", "logo": "assets/logo.svg", "IMG_3043": "assets/flower.png", "flower": "assets/flower.png", "IMG_3046": "assets/IMG_3046.png", "IMG_3049": "assets/IMG_3049.png", "IMG_3042": "assets/IMG_3042.png", "frame0": "assets/frame0.png", "frame1": "assets/frame1.png", "IMG_3041": "assets/IMG_3041.png", "IMG_3044": "assets/IMG_3044.png", "IMG_3040": "assets/IMG_3040.png", "IMG_3048": "assets/IMG_3048.png", "IMG_3050": "assets/IMG_3050.png", "booth": "assets/booth.png", "peek": "assets/peek.png"
};

const frames = [];

const stickerImages = {};

let ready = false;

