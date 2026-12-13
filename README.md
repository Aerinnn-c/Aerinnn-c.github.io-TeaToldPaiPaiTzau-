# 晶瑩 TeaTold｜皂伙拍拍皂 — 維護版

## 部署
解壓縮後將 `index.html`、`css/`、`js/`、`assets/` 上傳至 GitHub Pages 同一根目錄。無須 npm 或編譯。請保留檔名大小寫與資料夾結構。相機須 HTTPS 或 localhost 與使用者授權。

## 程式架構
- `index.html`：頁面結構、按鈕、注意事項與文字。
- `css/01-base.css`：基礎版面與控制項。
- `css/02-brand.css`：品牌、首頁、花朵動畫。
- `css/03-font-header.css`：源泉圓體、頁首與頁尾。
- `css/04-sticker-controls.css`：貼紙素材列、注意事項。
- `css/05-responsive-stages.css`：最終版四階段及手機版覆寫。CSS 必須依原順序載入；相同選擇器可能在後方覆寫，先查本檔。
- `js/01-config.js`：相框座標、素材、貼紙名稱、共用狀態。
- `js/02-canvas.js`：繪圖、裁切、控制項同步。
- `js/03-photos.js`：照片、濾鏡、相框切換。
- `js/04-stickers.js`：貼紙及文字、圖層。
- `js/05-gestures.js`：單指移動與雙指縮放旋轉。
- `js/06-export.js`：沖印、標語、下載及重設。
- `js/07-assets.js`：素材載入。
- `js/08-navigation.js`：流程導覽、分頁名稱及茶啵互動。
- `js/09-camera.js`：即時相機、快門、備案。
- `js/10-events.js`：步驟按鈕、橫向滑動。

## 快速排錯
| 症狀 | 優先查看 | 檢查事項 |
| --- | --- | --- |
| 相框出現白邊或偏移 | 01-config.js、02-canvas.js | layouts 的 x/y 為中心、w/h 為寬高，均用 1080×1920 畫布像素；a 為弧度。素材必須保留透明孔洞。 |
| 手機版跑版、茶啵太小 | 05-responsive-stages.css、02-brand.css | 在 DevTools 檢查最終生效的 booth-area、preview、media query。 |
| 貼紙不顯示 | 01-config.js、07-assets.js | Network 是否 404，檔名大小寫、圖片透明背景。 |
| 手勢失效 | 05-gestures.js、01-base.css | pointer 事件、touch-action、畫布尺寸。 |
| 相機不開 | 09-camera.js | HTTPS、權限及設備是否可用。 |
| 更改下載檔名 | 06-export.js → save() | a.download = 'teatoldpaipaitzau.png'; |
| 更改沖印完成文案 | 06-export.js | 搜尋「喚起」。 |
| 更改瀏覽器分頁 | 08-navigation.js → pageTitles | 同時確認 index.html 的初始 title。 |
| 更改貼紙名稱 | 01-config.js → stickerCaps | 維持 ID 對應。 |
| 返回上一步作品消失 | 08-navigation.js、06-export.js | go() 不應重設 photos/items；reset 才清除。 |

## 維護原則
本版按功能拆分經典 script，仍使用共用狀態，不是 ES modules；不要任意調換載入順序或加上 async。保留歷史 CSS 覆寫以降低視覺回歸風險，不任意刪除疑似重複規則。原始上傳文字的下載檔名為混合大小寫，依先前指定改為全小寫。照片仍只在本機記憶體處理，重新整理不保留；外部字型仍沿用原始 URL，未驗證線上可用性。

## 上架前驗收
- 首頁、注意事項、各階段標題與返回操作。
- 兩款相框分別上傳三張照片，檢查旋轉方向及白邊。
- 貼紙橫向滑動、縮放、旋轉、刪除確認。
- 沖印及下載，確認 1080×1920 PNG 與檔名。
- iPhone Safari、Android Chrome 的相機及手勢。

本次已完成靜態語法與素材路徑檢查。瀏覽器自動測試因環境管理政策阻擋頁面導覽而未執行成功，不能視為實機驗收。
