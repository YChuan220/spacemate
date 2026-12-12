/* SpaceMate 設定
   GOOGLE_MAPS_KEY：Google Cloud 的瀏覽器 API key（請在 Cloud Console 限制只能用於
   https://<帳號>.github.io/* 與 http://localhost/*，且只開 Maps JavaScript API、Places API (New)）。
   MAP_ID：Google Cloud「地圖管理」建立的 JavaScript 向量地圖 ID，品牌樣式套在這個 ID 上。
   兩者留空時，App 會使用內建的 OpenStreetMap 備援地圖。 */
window.SPACEMATE_CONFIG = {
  GOOGLE_MAPS_KEY: '',
  MAP_ID: '',
  /* 只顯示雙北：台北市＋新北市的外框（南、西、北、東） */
  BOUNDS: { south: 24.67, west: 121.28, north: 25.30, east: 122.01 }
};
