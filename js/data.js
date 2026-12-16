/* SpaceMate 資料層：把 Cafe Nomad 原始資料轉成 App 使用的店家格式。
   真實欄位：名稱、位置、地址、捷運站、Wi-Fi／安靜／座位／便宜等社群評分、插座、限時、網址。
   示意欄位（Google 才有、或沒有公開資料）：營業時間、評論數、評論內容、容納人數、目前人數，畫面上都會標「示意」。 */
{
const hash = s => { let h = 2166136261; for (const ch of s){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = (id, salt) => (hash(id + salt) % 100000) / 100000;
const R = 6371000, rad = d => d * Math.PI / 180;
const meters = (a, b) => { const dLat = rad(b[0]-a[0]), dLng = rad(b[1]-a[1]);
  const h = Math.sin(dLat/2)**2 + Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dLng/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };

const REVIEW_POOL = ['座位舒服，適合待一個下午。','環境乾淨，店員親切。','平日下午人不多，很好專心。','飲料品項不少，價格合理。','靠窗的位子光線很好。',
  '週末人比較多，建議早點來。','音樂音量剛好，不會太吵。','甜點也不錯，可以點來配咖啡。','桌子大小適合放筆電。','離捷運站不遠，交通方便。',
  '空間不大但很溫馨。','適合一個人來看書。','冷氣有點強，記得帶外套。','有時候會遇到客滿，可以先看看人潮。','店內有提供插座的座位不多，建議先問。','整體氣氛很放鬆。'];
const OPEN = ['07:00','08:00','09:00','10:00','11:00','12:00'], CLOSE = ['18:00','19:00','20:00','21:00','22:00','23:00','24:00'];

const CAFE = window.CAFES.map(r => {
  const [id,name,lat,lng,addr,mrt,wifi,seat,quiet,tasty,cheap,music,sock,lim,url,ot] = r;
  const sc = [wifi,seat,quiet,tasty,cheap,music].filter(v => v > 0);
  return {id,name,lat,lng,addr,mrt,wifi,seat,quiet,tasty,cheap,music,sock,lim,url,ot,
    rating: sc.length ? Math.round(sc.reduce((a,b)=>a+b,0)/sc.length*10)/10 : null, nscore: sc.length};
});
/* 同名且相距 60 公尺內視為重複資料，只留評分資料較多的一筆 */
{ const keep = new Map();
  for (const c of CAFE){ const k = c.name.replace(/\s/g,'').toLowerCase(); const prev = keep.get(k) || [];
    const dup = prev.find(x => meters([x.lat,x.lng],[c.lat,c.lng]) < 60);
    if (!dup) prev.push(c); else if (c.nscore > dup.nscore) prev[prev.indexOf(dup)] = c;
    keep.set(k, prev); }
  const kept = new Set([...keep.values()].flat()); for (let i = CAFE.length-1; i >= 0; i--) if (!kept.has(CAFE[i])) CAFE.splice(i,1); }
const BY_ID = new Map(CAFE.map(c => [c.id, c]));
/* 示意照片分配：附近店家盡量不要用到同一張。依座標分格，每間店避開最近 39 間已分配店家的照片。 */
const NPHOTO = 40, PHOTO = new Map();
{ const cell = c => Math.floor(c.lat/0.006) + ',' + Math.floor(c.lng/0.006), grid = new Map();
  for (const c of [...CAFE].sort((a,b) => a.lat - b.lat || a.lng - b.lng)){
    const [gy, gx] = [Math.floor(c.lat/0.006), Math.floor(c.lng/0.006)], near = [];
    for (let dy=-3; dy<=3; dy++) for (let dx=-3; dx<=3; dx++) for (const o of (grid.get((gy+dy)+','+(gx+dx)) || [])) near.push(o);
    near.sort((a,b) => (a.lat-c.lat)**2 + (a.lng-c.lng)**2 - ((b.lat-c.lat)**2 + (b.lng-c.lng)**2));
    const used = new Set(near.slice(0, NPHOTO-1).map(o => PHOTO.get(o.id)));
    const start = hash(c.id+'ph') % NPHOTO; let k = 0; while (k < NPHOTO && used.has((start+k) % NPHOTO)) k++;
    PHOTO.set(c.id, (start + (k < NPHOTO ? k : 0)) % NPHOTO);
    const key = cell(c); if (!grid.has(key)) grid.set(key, []); grid.get(key).push(c);
  } }

function toPlace(c, a){
  const dist = Math.round(meters([a.lat,a.lng],[c.lat,c.lng]) * 1.25 / 10) * 10;
  const cap = 1 + Math.floor(rnd(c.id,'cap') * 70);
  const now = Math.floor(rnd(c.id,'now') * (cap + 1));
  const ratio = now / cap;
  const lvl = c.cheap ? (c.cheap >= 4 ? 1 : c.cheap >= 3 ? 2 : 3) : 0;
  const talk = cap > 20;
  const tags = [];
  if (c.sock === 1) tags.push('插座多'); if (c.quiet >= 4) tags.push('安靜'); if (c.wifi >= 4) tags.push('Wi-Fi 穩定');
  if (c.lim === 1) tags.push('不限時'); if (c.seat >= 4) tags.push('座位多'); if (c.tasty >= 4.5) tags.push('飲料好喝');
  const nrev = 3 + Math.floor(rnd(c.id,'rv') * 3);
  const revs = Array.from({length:nrev}, (_,i) => REVIEW_POOL[hash(c.id + 'r' + i) % REVIEW_POOL.length]).filter((v,i,arr) => arr.indexOf(v) === i);
  return {
    id:c.id, name:c.name, type:'咖啡廳', dist, lat:c.lat, lng:c.lng, addr:c.addr, mrt: /^[\u4e00-\u9fff]{1,7}站?$/.test(c.mrt) ? c.mrt.replace(/站?$/,'站') : '', trans:c.mrt, url:c.url, ot:c.ot,
    lvl, outlet:['unk','yes','some','no'][c.sock], wifi: c.wifi ? c.wifi >= 3 : null,
    noise: c.quiet ? (c.quiet >= 4 ? '安靜' : c.quiet >= 3 ? '普通' : '熱鬧') : '未知',
    talk, call:talk, maxGroup: cap > 20 ? 8 : cap >= 8 ? 4 : 2,
    limit: [null, 0, -1, 90][c.lim],
    open: OPEN[hash(c.id+'o') % OPEN.length], close: CLOSE[hash(c.id+'c') % CLOSE.length],
    rating: c.rating, scores: {wifi:c.wifi, seat:c.seat, quiet:c.quiet, tasty:c.tasty, cheap:c.cheap, music:c.music},
    reviews: 5 + Math.floor(rnd(c.id,'n') * 300), revs, utags: tags,
    seats: cap, now, busy: now >= cap ? '客滿' : ratio >= .75 ? '人多' : ratio >= .4 ? '普通' : '人少', busyLive:false, liveSrc:'示意數據（隨機產生）',
    reserve:false, pending:{}, updated:'Cafe Nomad', source:'Cafe Nomad 社群資料',
    photo:'assets/photos/p' + String(1 + PHOTO.get(c.id)).padStart(2,'0') + '.jpg',
    gmaps:'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.name + ' ' + c.addr)
  };
}

/* 地點：以 Cafe Nomad 的捷運站欄位，取該站周邊店家座標的中位數當作車站位置（免費、不需外部服務）。 */
const med = arr => { const s = [...arr].sort((a,b)=>a-b); return s[Math.floor(s.length/2)]; };
const stMap = new Map();
for (const c of CAFE){ const m = (c.mrt || '').replace(/\s/g,'').replace(/(捷運|站)$/,'').replace(/^捷運/,''); if (!m || m.length > 8) continue;
  if (!stMap.has(m)) stMap.set(m, []); stMap.get(m).push(c); }
const STATIONS = [...stMap.entries()].filter(([,cs]) => cs.length >= 3).map(([n,cs]) => ({name:n+'站', lat:med(cs.map(c=>c.lat)), lng:med(cs.map(c=>c.lng)), keys:[n]}));
const LANDMARKS = [
  {name:'國立政治大學', lat:24.98694, lng:121.57611, keys:['政大','政治大學','木柵']},
  {name:'國立臺灣大學', lat:25.01740, lng:121.53970, keys:['台大','臺大','台灣大學','臺灣大學']},
  {name:'國立臺灣師範大學', lat:25.02620, lng:121.52750, keys:['師大','台師大','臺師大']},
  {name:'台北車站', lat:25.04780, lng:121.51700, keys:['北車','台北車站','臺北車站']},
  {name:'西門町', lat:25.04210, lng:121.50790, keys:['西門']},
  {name:'信義區', lat:25.03300, lng:121.56540, keys:['信義','101']}
];
const PLACES_INDEX = [...LANDMARKS, ...STATIONS];
const DEFAULT_CENTER = {label:'國立政治大學', lat:24.98694, lng:121.57611};

function makeArea(key, label, sub, lat, lng, radius = 3000){
  const a = {key, label, sub, lat, lng, places:[]};
  a.places = CAFE.filter(c => Math.abs(c.lat-lat) < 0.04 && Math.abs(c.lng-lng) < 0.045)
    .map(c => toPlace(c, a)).filter(p => p.dist <= radius).sort((x,y) => x.dist - y.dist).slice(0, 400);
  return a;
}
function searchIndex(q){
  q = q.trim(); if (!q) return {places:[], cafes:[]};
  const low = q.toLowerCase();
  const places = PLACES_INDEX.filter(x => x.name.includes(q) || x.keys.some(k => k.includes(q) || q.includes(k))).slice(0, 6);
  const cafes = CAFE.filter(c => c.name.toLowerCase().includes(low)).slice(0, 8);
  return {places, cafes};
}
window.SMDATA = {CAFE, BY_ID, toPlace, makeArea, searchIndex, meters, hash, DEFAULT_CENTER, STATIONS, LANDMARKS};
}
