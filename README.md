# SpaceMate

想做事，陪你找個好位置。

SpaceMate 幫你在雙北找到適合讀書、工作的咖啡廳：依插座、Wi-Fi、限時、安靜程度與營業時段篩選，用地圖、清單或比較表檢視，選好後直接導航或分享給同伴。

政大 115-1 人機互動設計 第 13 組期末專案。

## 執行
靜態網站，直接用 GitHub Pages 發布（Settings → Pages → Deploy from a branch → `main` / root）。
本機測試：在專案資料夾執行 `python -m http.server 8000`，再開 `http://localhost:8000`。

## 設定
`js/config.js` 填入 Google Maps 的瀏覽器 API key 與 Map ID。
key 請在 Google Cloud Console 限制 HTTP referrer（`https://ychuan220.github.io/*`、`http://localhost:8000/*`），並只開放 Maps JavaScript API 與 Places API (New)。

## 資料來源
- 地圖與店家資訊：Google Maps Platform
- 道路底圖（備援）：© OpenStreetMap 貢獻者（ODbL）
