# SpaceMate

想做事，陪你找個好位置。

SpaceMate 幫你在雙北找到適合讀書、工作的咖啡廳：依插座、Wi-Fi、限時、安靜程度與營業時段篩選，用地圖、清單或比較表檢視，選好後直接導航或分享給同伴。

政大 115-1 人機互動設計 第 13 組期末專案。

## 執行
靜態網站，直接用 GitHub Pages 發布（Settings → Pages → Deploy from a branch → `main` / root）。
本機測試：在專案資料夾執行 `python -m http.server 8000`，再開 `http://localhost:8000`。

## 免費服務
完全不需要 API key，也不會產生任何費用。
- 地圖：MapLibre GL JS ＋ OpenFreeMap 圖磚（© OpenFreeMap © OpenStreetMap 貢獻者）
- 地址搜尋：OpenStreetMap Nominatim（只在按下搜尋時查詢）
- 步行路線：FOSSGIS routing.openstreetmap.de（OSRM）

## 資料來源與示意數據
- 店家名稱、位置、地址、插座、Wi-Fi、安靜程度、限時與社群評分：Cafe Nomad（cafenomad.tw）
- 低消：依社群「便宜程度」評分推估為 150／300／500 元內三級
- 營業時間、評論數、評論內容、容納人數與目前人數：**示意數據**，畫面上都有標示
- 店家照片：Unsplash 授權的示意照片（非本店實景，來源見 `assets/photos/credits.json`）
- 真實照片與評論：連結到該店的 Google 地圖頁面
