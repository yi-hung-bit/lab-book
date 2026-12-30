# 物理研究院（原物理大樓）

模擬大樓（一層樓一冊，每間教室一個物理模擬）與競賽大樓。內容和 claude.ai 的物理研究院同步：每次物理研究院更新後，用 `tools/sync_from_artifact.py` 同步到這裡再推送。可安裝、可離線使用（PWA）。

網址：https://yi-hung-bit.github.io/lab-book/physics-building/

## 安裝
- Android／電腦 Chrome、Edge：開網址後從選單「安裝 App」
- iPhone／iPad：Safari 開啟 → 分享 →「加入主畫面」

## 更新內容
修改檔案後，把 `sw.js` 裡的 `VERSION` 加 1（例如 `v1` → `v2`），使用者下次開啟就會拿到新版。

## 內容
- `index.html`：大樓主頁；`sims/`：模擬
- `q/`：競賽大樓的物奧初選題庫截圖（題目與詳解，檔名 年份-題號-頁序.jpg）
- `library/`：藏經閣的講義 PDF，學生版只提供線上閱覽（沒有下載按鈕）
- 競賽大樓複賽室（物奧複賽歷屆試題與詳解）：學生版目前關閉，PDF 不放在這裡
- `db2/ge-*.pdf`：二階資料庫的普通物理銜接講義，學生版只提供線上閱覽（沒有下載按鈕）
- 學測題測館（院區左側，網址 `#g1`～`#g7`）：作答網站在上一層的 `gsat/`，題目、圖片與答案都已加密，要老師給的通行碼才能開啟
- `vendor/`：three.js、React、Chart.js 本地副本（離線可用）
