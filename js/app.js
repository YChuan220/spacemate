{
{
/* ---------- data (fictional places for testing) ---------- */
const NOW_LABEL = '今天 14:30';
const NOW_MIN = 14*60+30;
const AREAS = {
  here: {
    label: '目前位置', sub: '政大附近', origin: [200,170],
    roads: { h1:{y:170,name:'指南路二段'}, h2:{y:88,name:'萬興街'}, v1:{x:118,name:'新光路一段'}, v2:{x:282,name:'秀明路一段'} },
    river: '景美溪',
    places: [
      {id:'a1',name:'指南山咖啡',type:'咖啡廳',dist:350,price:[150,250],outlet:'yes',outletSeats:12,wifi:true,noise:'安靜',talk:false,call:false,limit:0,maxGroup:4,open:'09:00',close:'22:00',reserve:true,rating:4.5,reviews:128,updated:'2 天前',source:'店家提供',x:232,y:146,addr:'台北市文山區指南路二段 116 號',busy:'人少',photo:'2026/10',seats:28,food:'低消一杯飲料'},
      {id:'a2',name:'萬興自習書房',type:'自習室',dist:600,price:[0,0],outlet:'some',outletSeats:20,wifi:true,noise:'非常安靜',talk:false,call:false,limit:0,maxGroup:1,open:'08:30',close:'21:00',reserve:false,rating:4.6,reviews:86,updated:'今天',source:'使用者回報',x:150,y:88,addr:'台北市文山區政大一街 52 號 2 樓',busy:'剩 9 位',busyLive:true,liveSrc:'自習室座位系統・1 分鐘前',photo:'2026/11',seats:40,food:'可自帶飲料，禁止吃東西'},
      {id:'a3',name:'山腳共享空間',type:'共享空間',dist:900,price:[100,300],outlet:'yes',outletSeats:40,wifi:true,noise:'普通',talk:true,call:true,limit:0,maxGroup:8,open:'09:00',close:'23:00',reserve:true,rating:4.4,reviews:52,updated:'1 週前',source:'店家提供',x:282,y:96,addr:'台北市文山區秀明路一段 66 號',busy:'人少',photo:'2026/09',seats:60,food:'時段計費，飲料無限暢飲'},
      {id:'a4',name:'新光路小日子咖啡',type:'咖啡廳',dist:1200,price:[120,200],outlet:'no',outletSeats:0,wifi:true,noise:'熱鬧',talk:true,call:true,limit:90,maxGroup:6,open:'11:00',close:'19:00',reserve:false,rating:4.2,reviews:203,updated:'3 週前',source:'使用者回報',x:70,y:236,addr:'台北市文山區新光路一段 28 號',busy:'人多',photo:'2025/03',seats:30,food:'低消一份餐點',pending:{hours:'11/25 有使用者回報實際 18:00 就打烊，我們正在確認'}},
      {id:'a5',name:'路口書店咖啡',type:'書店咖啡',dist:450,price:[180,300],outlet:'yes',outletSeats:6,wifi:true,noise:'安靜',talk:false,call:false,limit:180,maxGroup:2,open:'10:00',close:'21:00',reserve:true,rating:4.3,reviews:74,updated:'5 天前',source:'店家提供',x:166,y:170,addr:'台北市文山區指南路二段 33 號',busy:'普通',photo:'2026/08',seats:16,food:'低消一杯飲料'},
      {id:'a6',name:'貓窩讀書咖啡',type:'咖啡廳',dist:750,price:[150,250],outlet:'yes',outletSeats:8,wifi:false,noise:'安靜',talk:false,call:false,limit:0,maxGroup:4,open:'12:00',close:'24:00',reserve:true,rating:4.7,reviews:311,updated:'1 天前',source:'店家提供',x:118,y:130,addr:'台北市文山區政大二街 18 號',busy:'客滿',busyLive:true,liveSrc:'店家座位系統・2 分鐘前',photo:'2026/11',seats:22,food:'低消一杯飲料'},
      {id:'a7',name:'晨光早午餐',type:'早午餐',dist:300,price:[200,350],outlet:'no',outletSeats:0,wifi:true,noise:'熱鬧',talk:true,call:false,limit:120,maxGroup:6,open:'08:00',close:'15:00',reserve:true,rating:4.1,reviews:95,updated:'2 週前',source:'使用者回報',x:214,y:196,addr:'台北市文山區政大三街 9 號',busy:'人多',photo:'2026/06',seats:36,food:'低消一份餐點'},
      {id:'a8',name:'二樓自習咖啡',type:'咖啡廳',dist:1500,price:[100,180],outlet:'yes',outletSeats:24,wifi:true,noise:'非常安靜',talk:false,call:false,limit:0,maxGroup:2,open:'10:00',close:'22:00',reserve:false,rating:4.5,reviews:167,updated:'4 天前',source:'店家提供',x:348,y:60,addr:'台北市文山區萬壽路 120 號 2 樓',busy:'人少',photo:'2026/10',seats:44,food:'低消一杯飲料'}
    ]
  },
  gongguan: {
    label: '公館捷運站', sub: '搜尋地點', origin: [196,166],
    roads: { h1:{y:166,name:'羅斯福路四段'}, h2:{y:84,name:'汀州路三段'}, v1:{x:112,name:'新生南路三段'}, v2:{x:290,name:'溫州街'} },
    river: '新店溪',
    places: [
      {id:'b1',name:'汀州路自習室',type:'自習室',dist:400,price:[60,180],outlet:'yes',outletSeats:30,wifi:true,noise:'非常安靜',talk:false,call:false,limit:0,maxGroup:1,open:'08:00',close:'23:00',reserve:true,rating:4.6,reviews:142,updated:'今天',source:'店家提供',x:160,y:84,addr:'台北市中正區汀州路三段 210 號 3 樓',busy:'剩 6 位',busyLive:true,liveSrc:'自習室座位系統・1 分鐘前',photo:'2026/11',seats:80,food:'可自帶飲料'},
      {id:'b2',name:'溫州街巷弄咖啡',type:'咖啡廳',dist:650,price:[160,260],outlet:'yes',outletSeats:10,wifi:true,noise:'普通',talk:true,call:false,limit:180,maxGroup:4,open:'10:00',close:'22:00',reserve:true,rating:4.4,reviews:188,updated:'3 天前',source:'店家提供',x:290,y:118,addr:'台北市大安區溫州街 58 號',busy:'普通',photo:'2026/10',seats:26,food:'低消一杯飲料'},
      {id:'b3',name:'新生南路共享會議室',type:'共享空間',dist:900,price:[300,600],outlet:'yes',outletSeats:16,wifi:true,noise:'普通',talk:true,call:true,limit:0,maxGroup:8,open:'09:00',close:'22:00',reserve:true,rating:4.5,reviews:61,updated:'1 週前',source:'店家提供',x:112,y:112,addr:'台北市大安區新生南路三段 76 號 5 樓',busy:'人少',photo:'2026/09',seats:24,food:'包廂計費，可訂 4／8 人房'},
      {id:'b4',name:'羅斯福路連鎖咖啡',type:'咖啡廳',dist:200,price:[0,180],outlet:'some',outletSeats:6,wifi:true,noise:'熱鬧',talk:true,call:true,limit:0,maxGroup:4,open:'07:00',close:'22:00',reserve:false,rating:3.9,reviews:420,updated:'1 天前',source:'使用者回報',x:226,y:166,addr:'台北市中正區羅斯福路四段 98 號',busy:'人多',photo:'2026/07',seats:50,food:'無低消，飲料約 90–180 元'},
      {id:'b5',name:'水源市場二樓書房',type:'書店咖啡',dist:700,price:[150,250],outlet:'yes',outletSeats:8,wifi:false,noise:'安靜',talk:false,call:false,limit:0,maxGroup:2,open:'12:00',close:'20:00',reserve:false,rating:4.3,reviews:57,updated:'6 天前',source:'使用者回報',x:70,y:166,addr:'台北市中正區思源街 12 號 2 樓',busy:'人少',photo:'2024/12',seats:14,food:'低消一杯飲料'},
      {id:'b6',name:'台大周邊早午餐',type:'早午餐',dist:500,price:[220,350],outlet:'no',outletSeats:0,wifi:true,noise:'熱鬧',talk:true,call:false,limit:90,maxGroup:6,open:'08:00',close:'16:00',reserve:true,rating:4.0,reviews:133,updated:'2 週前',source:'使用者回報',x:250,y:206,addr:'台北市大安區舟山路 6 號旁',busy:'人多',photo:'2026/05',seats:34,food:'低消一份餐點'}
    ]
  }
};
for (const a of Object.values(AREAS)) for (const p of a.places){
  p.busyLive = !!p.busyLive; p.liveSrc = p.liveSrc || '依過去同時段人潮推估'; p.pending = p.pending || {};
  p.phone = '02-29' + p.id.charCodeAt(1) + '0-' + (1000 + p.reviews);
  p.access = p.type === '自習室' || p.type === '共享空間' ? '有電梯，入口無階梯' : (p.addr.includes('樓') ? '需走樓梯，無電梯' : '一樓，入口有一階');
  const t = []; if (p.outlet==='yes') t.push(['插座夠用', 6+p.outletSeats%9]); if (p.noise.includes('安靜')) t.push(['很安靜', 4+p.reviews%7]); if (p.wifi) t.push(['Wi-Fi 穩定', 3+p.reviews%5]); if (p.talk) t.push(['適合討論', 5+p.reviews%6]); if (p.noise==='熱鬧') t.push(['有點吵', 2+p.reviews%4]);
  p.utags = t;
}
/* real street geometry from OpenStreetMap (© OpenStreetMap contributors, ODbL); store locations are fictional points on real streets */
for (const [k,a] of Object.entries(AREAS)){ const g = GEO[k]; a.origin = [0,0]; a.geo = g;
  for (const p of a.places){ const q = g.places[p.id]; Object.assign(p, {x:q.x, y:q.y, dist:q.dist, route:q.route, steps:q.steps}); } }
const AREAS0 = JSON.stringify(Object.fromEntries(Object.entries(AREAS).map(([k,a]) => [k, a.places])));
const SUGGEST = [
  {area:'gongguan',name:'公館捷運站',addr:'台北市中正區羅斯福路四段',keys:['公館','公','gong','羅斯福','汀州','水源']},
  {area:'gongguan',name:'國立臺灣大學（正門）',addr:'台北市大安區羅斯福路四段 1 號',keys:['台大','臺大','台灣大學','臺灣大學','大學','溫州','新生']},
  {area:'here',name:'國立政治大學',addr:'台北市文山區指南路二段 64 號',keys:['政大','政治大學','木柵','指南','萬興','大學','文山']}
];
const TYPES = ['咖啡廳','自習室','共享空間','書店咖啡','早午餐'];
const SCENES = [
  {k:'study',t:'安靜讀書',ic:'book',f:{env:['quiet'],limit:'none'}},
  {k:'laptop',t:'長時間用筆電',ic:'laptop',f:{equip:['outlet','wifi'],limit:'none'}},
  {k:'group',t:'小組討論',ic:'people',f:{env:['talk'],group:4}},
  {k:'call',t:'視訊會議',ic:'video',f:{equip:['outlet','wifi'],env:['call']}},
  {k:'rest',t:'短暫休息',ic:'cup',f:{walk:5,time:'now'}}
];
/* filter definitions: sections follow the team's HW4 filter panel */
const FD = {
  equip:{label:'基礎設施',multi:true,opts:[['outlet','插座','plug'],['wifi','Wi-Fi','wifi']]},
  env:{label:'環境',multi:true,hint:'「安靜」和可討論／可通話只能擇一',opts:[['quiet','安靜','quiet'],['talk','可以討論','chat'],['call','可以通話','video']]},
  limit:{label:'停留時間',opts:[['none','不限時','clock'],['2h','可待 2 小時以上','clock']]},
  group:{label:'同行人數',opts:[[1,'1 人','user'],[4,'2–4 人','people'],[5,'5 人以上','people']]},
  walk:{label:'步行範圍',opts:[[5,'步行 5 分鐘內'],[10,'步行 10 分鐘內'],[15,'步行 15 分鐘內']]},
  type:{label:'場所類型',multi:true,opts:TYPES.map(t=>[t,t])},
  price:{label:'低消',hint:'店家規定每人最少要消費的金額',opts:[['free','無低消'],[150,'150 元以下'],[300,'300 元以下'],[500,'500 元以下']]},
  time:{label:'想去的時段',opts:[['now','現在營業中']]},
  reviews:{label:'評論數',opts:[[50,'50 則以上'],[100,'100 則以上'],[200,'200 則以上']]}
};
const MAIN_KEYS = ['equip','env','limit','group'], MORE_KEYS = ['walk','type','price','time','reviews'];
const blank = () => ({equip:[],env:[],limit:null,group:null,walk:null,type:[],price:null,time:null,reviews:null});
function normF(f){ const g = {...blank(), ...JSON.parse(JSON.stringify(f||{}))}; if (!Array.isArray(g.env)) g.env = g.env ? [g.env] : []; return g; }
const DAYS = ['今天','明天','後天'];
const hm = m => `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
function tParse(v){ if (!v || v === 'now') return null; if (v[0] === 't'){ const m = {t10:600,t14:840,t19:1140}[v]; return m ? {d:1,from:m,to:m} : null; } const [d,a,b] = v.slice(1).split('-').map(Number); return {d,from:a,to:b}; }
function timeLabel(v){ if (v === 'now') return '現在營業中'; const t = tParse(v); return t ? `${DAYS[t.d]} ${hm(t.from)}${t.to>t.from?'–'+hm(t.to):''}` : ''; }
const toMin = s => { const [h,m] = s.split(':').map(Number); return h*60+m; };
const openAt = (p, min) => min >= toMin(p.open) && min < (p.close === '24:00' ? 1440 : toMin(p.close));
const avgPrice = p => p.price[1] === 0 ? 0 : Math.round((p.price[0]+p.price[1])/2);
const walk = p => Math.max(2, Math.round(p.dist/75));
function match(p, f){
  if (f.walk && walk(p) > f.walk) return false;
  if (f.price === 'free' && p.price[0] !== 0) return false;
  if (typeof f.price === 'number' && p.price[0] > f.price) return false;
  if (f.time === 'now' && !openAt(p, NOW_MIN)) return false;
  const tr = tParse(f.time); if (tr && (!openAt(p, tr.from) || toMin(p.close) < tr.to)) return false;
  if (f.equip.includes('outlet') && p.outlet === 'no') return false;
  if (f.equip.includes('wifi') && !p.wifi) return false;
  const env = f.env || [];
  if (env.includes('quiet') && !p.noise.includes('安靜')) return false;
  if (env.includes('talk') && !p.talk) return false;
  if (env.includes('call') && !p.call) return false;
  if (f.reviews && p.reviews < f.reviews) return false;
  if (f.limit === 'none' && p.limit !== 0) return false;
  if (f.limit === '2h' && p.limit !== 0 && p.limit < 120) return false;
  if (f.group && p.maxGroup < f.group) return false;
  if (f.type.length && !f.type.includes(p.type)) return false;
  return true;
}
const isSet = (f,k) => FD[k].multi ? f[k].length > 0 : f[k] !== null && f[k] !== undefined;
const activeCount = f => Object.keys(FD).reduce((n,k) => n + (FD[k].multi ? f[k].length : (isSet(f,k)?1:0)), 0);
const optLabel = (k,v) => { if (k === 'time') return timeLabel(v); const o = FD[k].opts.find(o => o[0] === v); return o ? o[1] : ''; };
function summary(f){
  return Object.keys(FD).map(k => FD[k].multi ? f[k].map(v=>optLabel(k,v)).join('、') : (isSet(f,k) ? optLabel(k,f[k]) : '')).filter(Boolean).join('・');
}
const sameF = (a,b) => JSON.stringify(normF(a)) === JSON.stringify(normF(b));
const clone = o => JSON.parse(JSON.stringify(o));
const priceText = p => p.price[1] === 0 ? '免費' : p.price[0] === 0 ? '無低消' : `低消\u00a0${p.price[0]}\u00a0元`;
const avgText = p => p.price[1] === 0 ? '免費' : `約 ${avgPrice(p)} 元`;
const distText = p => p.dist >= 1000 ? (p.dist/1000).toFixed(1)+' km' : p.dist+' m';
const limitText = p => p.limit === 0 ? '不限時' : (p.limit % 60 === 0 ? `限時 ${p.limit/60} 小時` : `限時 ${p.limit} 分鐘`);
const groupText = p => p.maxGroup <= 1 ? '僅限個人' : `最多 ${p.maxGroup} 人同桌`;
const isFull = p => p.busy === '客滿';
const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function statusText(p){
  if (openAt(p, NOW_MIN)) return `<b>營業中</b>・至 ${p.close}`;
  return `<b>休息中</b>・${toMin(p.open) > NOW_MIN ? '今天 '+p.open : '明天 '+p.open} 開門`;
}
const busyHTML = p => `<span class="busy ${p.busyLive?'live':''}">${p.busyLive?'即時':'推估'}・${p.busy}</span>`;

/* ---------- storage + state ---------- */
const store = {get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }, del(k){ try{ localStorage.removeItem(k); }catch(e){} }};
const KEYS = ['sm3-last','sm3-saved','sm3-onboarded','sm3-folders','sm3-records'];
let S;
function reset(){
  const f = JSON.parse(AREAS0); for (const k in f) AREAS[k].places = f[k];
  AREAS.gongguan.label = '公館捷運站';
  S = {screen:'home',tab:'home',area:'here',filters:blank(),view:'list',cmpOut:[],dd:null,sortKey:'dist',selPin:null,cmp:[],cmpRows:null,detailId:null,dtab:'equip',navStep:-1,query:'',sheet:null,drawer:false,loading:false,history:[],scene:null,
    last:store.get('sm3-last'), saved:(store.get('sm3-saved')||[]).map(x => ({...x, f:normF(x.f)})), locOK:!!store.get('sm3-onboarded'), onboarded:!!store.get('sm3-onboarded'),
    folders:store.get('sm3-folders')||[{name:'讀書常去',ids:['a2'],notes:{a2:'二樓靠窗那排插座最多'}},{name:'小組討論',ids:['b3'],notes:{}}],
    records:store.get('sm3-records')||{search:[{name:'圖書館備考',area:'here',filters:{...blank(),env:['quiet'],limit:'none',type:['自習室']},when:'11/24'},{name:'公館・小組討論',area:'gongguan',filters:{...blank(),env:['talk'],group:4},when:'11/20'}],seen:[{id:'a6',when:'11/22'},{id:'b2',when:'11/20'}]},
    visited:null,fbDone:[],fbPick:[],folderIdx:null,rtab:'search',lastKeys:[]};
  if (!S.onboarded) S.sheet = {type:'onboard'};
}
const ROWS = [['dist','距離'],['price','低消'],['avg','平均消費'],['outlet','插座'],['wifi','Wi-Fi'],['seat','座位狀況'],['noise','安靜程度'],['talk','討論／通話'],['limit','停留時間'],['group','人數'],['hours','營業時間'],['reserve','訂位'],['rating','評價'],['updated','資料更新']];
const curArea = () => AREAS[S.area];
const rawById = id => Object.values(AREAS).flatMap(a => a.places).find(p => p.id === id);
const placeById = id => { for (const a of Object.values(AREAS)){ const p = a.places.find(p => p.id === id); if (p) return {...p, area:a}; } return null; };
function results(){
  if (S.area === 'here' && !S.locOK) return [];
  const rs = curArea().places.filter(p => match(p, S.filters)).map(p => ({...p, area:curArea()}));
  return sortList(rs);
}
const SORTS = [['dist','距離：近到遠','依距離'],['open','營業中優先','營業中優先'],['price','低消：低到高','低消低到高'],['price-d','低消：高到低','低消高到低'],['rating','評價：高到低','評價高到低'],['rating-a','評價：低到高','評價低到高'],['reviews','評論數：多到少','評論多到少']];
function sortList(rs){
  const k = S.sortKey, pr = (a,b) => (a.price[0]-b.price[0]) || (avgPrice(a)-avgPrice(b));
  const f = {price:pr, 'price-d':(a,b)=>pr(b,a), rating:(a,b)=>b.rating-a.rating, 'rating-a':(a,b)=>a.rating-b.rating, reviews:(a,b)=>b.reviews-a.reviews,
    open:(a,b)=>((openAt(b,NOW_MIN)&&!isFull(b)) - (openAt(a,NOW_MIN)&&!isFull(a)))}[k];
  return rs.sort((a,b) => (f ? f(a,b) : 0) || a.dist-b.dist);
}
function saveLast(){ if (activeCount(S.filters)){ S.last = {filters:clone(S.filters), area:S.area}; store.set('sm3-last', S.last); } }
const favFolderOf = id => S.folders.findIndex(f => f.ids.includes(id));
const isFav = id => favFolderOf(id) >= 0;
function addRecord(){
  const name = (S.area==='here'?'':curArea().label+'・') + (summary(S.filters) || '附近全部場所');
  const list = S.records.search.filter(r => r.name !== name);
  S.records.search = [{name, area:S.area, filters:clone(S.filters), when:'今天'}, ...list].slice(0,8);
  store.set('sm3-records', S.records);
}
function addSeen(id){ S.records.seen = [{id, when:'今天'}, ...S.records.seen.filter(x => x.id !== id)].slice(0,10); store.set('sm3-records', S.records); }

/* ---------- logging for usability tests ---------- */
const T = {task:null, start:null, running:false, log:[]};
try { const saved = JSON.parse(localStorage.getItem('sm-proto-log') || '[]'); if (Array.isArray(saved)) T.log = saved; } catch(e) {}
function log(action, detail=''){
  const now = Date.now();
  T.log.push({at:new Date(now).toLocaleTimeString('zh-TW',{hour12:false}), task:T.task||'-', t:T.start? ((now-T.start)/1000).toFixed(1):'', screen:S.screen, action, detail:String(detail)});
  if (T.log.length > 1000) T.log.shift();
  try { localStorage.setItem('sm-proto-log', JSON.stringify(T.log)); } catch(e) {}
  if (tpOpen) renderTP();
}

/* ---------- icons ---------- */
const I = {
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  down:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 4.5l3 3 3-3"/></svg>',
  search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20Z"/></svg>',
  heartf:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20Z"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  walk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="m9 21 2-6 3 3v3m-5-9 2-4 4 3 3 1M8 11l1-3"/></svg>',
  straight:'<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 30V7m-8 8 8-8 8 8"/></svg>',
  left:'<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 30V16a4 4 0 0 0-4-4H8m6-6-6 6 6 6"/></svg>',
  right:'<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 30V16a4 4 0 0 1 4-4h12m-6-6 6 6-6 6"/></svg>',
  flag:'<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 32V5m0 1h16l-4 6 4 6H10"/></svg>',
  plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4"/></svg>',
  wifi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a5 5 0 0 1 6.4 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/></svg>',
  quiet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>',
  loud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.4"/><path d="M3 19c.8-3.4 3.2-5 6-5s5.2 1.6 6 5m1-4.8c2.4 0 4.2 1.4 5 4.3"/></svg>',
  coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.4 0-2.4.8-2.4 1.9 0 2.6 5.2 1.4 5.2 4.2 0 1.1-1.1 1.9-2.7 1.9-1.1 0-2.1-.5-2.6-1.3M12 6.5V8m0 8v1.5"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Zm0 0v13"/></svg>',
  laptop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2.5 19h19l-2-4h-15z"/></svg>',
  video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 11 5-3v8l-5-3z"/></svg>',
  cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h11v5a5 5 0 0 1-10 0V9Zm11 1.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2m3-2v2"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>',
  redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',
  sort:'<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 4.5l3 3 3-3"/></svg>'
};

Object.assign(I, {
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  cmp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="4" width="7" height="16" rx="1.5"/><rect x="13.5" y="4" width="7" height="16" rx="1.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  upa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>',
  history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5M12 8v4.5l3 1.8"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3m0 13v3M2.5 12h3m13 0h3M5.3 5.3l2.1 2.1m9.2 9.2 2.1 2.1m0-13.4-2.1 2.1m-9.2 9.2-2.1 2.1"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/></svg>',
  ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z"/></svg>',
  flagr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 21V4m0 1h12l-3 4.5 3 4.5H5"/></svg>',
  plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4"/></svg>',
  wifi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a5 5 0 0 1 6.4 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/></svg>',
  quiet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>',
  loud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.4"/><path d="M3 19c.8-3.4 3.2-5 6-5s5.2 1.6 6 5m1-4.8c2.4 0 4.2 1.4 5 4.3"/></svg>',
  coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.4 0-2.4.8-2.4 1.9 0 2.6 5.2 1.4 5.2 4.2 0 1.1-1.1 1.9-2.7 1.9-1.1 0-2.1-.5-2.6-1.3M12 6.5V8m0 8v1.5"/></svg>',
  seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v8h10M7 12v8m10-8v8M5 12h14"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Zm0 0v13"/></svg>',
  laptop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2.5 19h19l-2-4h-15z"/></svg>',
  video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 11 5-3v8l-5-3z"/></svg>',
  cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h11v5a5 5 0 0 1-10 0V9Zm11 1.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2m3-2v2"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>',
  access:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="4.5" r="1.6"/><path d="M6 8.5h12M12 8.5v5l-3.5 6m3.5-6 3.5 6"/></svg>'
});
const ic = (k, sz=14) => I[k].replace('<svg', `<svg width="${sz}" height="${sz}" aria-hidden="true"`);

/* ---------- map ---------- */
function routeFor(p){
  const steps = p.steps.map((st,i) => i === p.steps.length-1 ? {icon:'flag', text:`抵達${p.name}，目的地就在前方`} : {...st, text: st.text.replace(/(轉)進入(\S+?橋)/, '$1上$2')});
  if ((p.area||curArea()) === AREAS.gongguan) steps[0] = {...steps[0], text: steps[0].text.replace('從目前位置出發','從公館捷運站出發')};
  return {pts:p.route, steps};
}
function mapSVG(opts={}){
  const a = opts.area || curArea(); const g = a.geo;
  const list = opts.places || [];
  const fitPts = [[0,0], ...list.map(p=>[p.x,p.y]), ...(opts.route||[])];
  const ns = 'vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  let s = `<svg class="map" viewBox="-800 -800 1600 1600" preserveAspectRatio="xMidYMid meet" data-fit='${JSON.stringify(fitPts)}' role="img" aria-label="${esc(a.label==='目前位置'?'政大附近':a.label)}周邊地圖">`;
  s += `<rect x="-6000" y="-6000" width="12000" height="12000" fill="#EEF1FA"/>`;
  s += `<path d="${g.roads.path}" ${ns} stroke="#DCE1F1" stroke-width="1"/>`;
  s += `<path d="${g.roads.svc}" ${ns} stroke="#fff" stroke-width="1.6"/>`;
  s += `<path d="${g.roads.minor}" ${ns} stroke="#D3D9EE" stroke-width="4.2"/><path d="${g.roads.minor}" ${ns} stroke="#fff" stroke-width="2.8"/>`;
  s += `<path d="${g.roads.mid}" ${ns} stroke="#C3CBEA" stroke-width="6.5"/><path d="${g.roads.mid}" ${ns} stroke="#fff" stroke-width="5"/>`;
  s += `<path d="${g.roads.major}" ${ns} stroke="#A5BAF7" stroke-width="8.5"/><path d="${g.roads.major}" ${ns} stroke="#fff" stroke-width="7"/>`;
  s += g.labels.map(([x,y,ang,nm,cls]) => `<g data-s="${x},${y},${ang}" class="rlab rl-${cls}"><text x="0" y="3.5" font-size="${cls==='minor'?10:11}" text-anchor="middle" fill="#5B6286" stroke="#EEF1FA" stroke-width="3" paint-order="stroke" font-weight="500">${esc(nm)}</text></g>`).join('');
  if (opts.route){ const pts = opts.route.map(p=>p.join(',')).join(' '); s += `<polyline points="${pts}" ${ns} stroke="#39457A" stroke-width="6"/><polyline points="${pts}" ${ns} stroke="#F6D881" stroke-width="1.8" stroke-dasharray="1 6"/>`; }
  const meLabel = a === AREAS.gongguan ? esc(a.label) : (S.area==='here' ? '你在這裡' : '政大正門');
  s += `<g data-s="0,0,0"><circle r="15" fill="#596DBD" opacity=".18"/><circle r="7" fill="#596DBD" stroke="#fff" stroke-width="2.5"/><text y="24" font-size="11" fill="#39457A" text-anchor="middle" font-weight="700" stroke="#EEF1FA" stroke-width="3" paint-order="stroke">${meLabel}</text></g>`;
  list.forEach((p,i) => {
    const sel = opts.sel === p.id; const r = sel ? 13 : 10;
    s += `<g class="pinbtn" data-a="pin" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}" data-s="${p.x},${p.y},0">`;
    s += `<path d="M0 0 l-${r*0.62} -${r*1.05} a${r} ${r} 0 1 1 ${r*1.24} 0 Z" transform="translate(0,-2)" fill="${sel?'#39457A':'#596DBD'}" stroke="#fff" stroke-width="1.5"/>`;
    s += `<text x="0" y="${-r*1.55}" font-size="${sel?11:9}" font-weight="700" fill="#fff" text-anchor="middle">${opts.dest ? '' : i+1}</text>`;
    if (sel || opts.dest) s += `<rect x="-52" y="${-r*2.9-18}" width="104" height="19" rx="9.5" fill="#fff" stroke="#A5BAF7"/><text x="0" y="${-r*2.9-4.5}" font-size="10" fill="#39457A" text-anchor="middle" font-weight="700">${esc(p.name)}</text>`;
    s += `</g>`;
  });
  return s + '</svg><span class="osm">© OpenStreetMap 貢獻者</span>';
}

/* ---------- pieces ---------- */
const app = document.getElementById('app');
function tags(p){
  return `<div class="tags"><span class="tag ${p.outlet==='no'?'no':''}">${ic('plug',12)}${p.outlet==='some'?'部分插座':'插座'}</span><span class="tag ${p.wifi?'':'no'}">${ic('wifi',12)}Wi-Fi</span><span class="tag">${ic(p.noise==='熱鬧'?'loud':'quiet',12)}${p.noise}</span><span class="tag">${ic('clock',12)}${limitText(p)}</span><span class="tag">${ic('people',12)}${p.maxGroup<=1?'個人':'≤'+p.maxGroup+' 人'}</span></div>`;
}
function cardHTML(p, opts={}){
  const inCmp = S.cmp.includes(p.id), fav = isFav(p.id);
  return `<div class="card ${opts.sel?'sel':''}" data-card="${p.id}">
    <button class="cardmain" data-a="detail" data-id="${p.id}"><div class="ph"><span>照片</span>${opts.num?`<b class="no" aria-label="地圖編號 ${opts.num}">${opts.num}</b>`:''}</div>
    <div class="ci"><h3>${esc(p.name)}</h3>${opts.miss?`<span class="miss">不符合：${opts.miss}</span>`:''}
      <div class="meta">${p.type}・步行 ${walk(p)} 分鐘・${priceText(p)}・★${p.rating.toFixed(1)}</div>
      <div class="status">${statusText(p)} ${busyHTML(p)}${isFull(p)?'<span class="note">・可看附近備案</span>':''}</div>${tags(p)}</div></button>
    ${opts.noacts?'':`<div class="cardacts"><button class="cact ${fav?'on':''}" data-a="favq" data-id="${p.id}" aria-pressed="${fav}" aria-label="${fav?'已收藏':'收藏'}${esc(p.name)}">${fav?I.heartf:I.heart}</button>
      <button class="cact ${inCmp?'on':''}" data-a="cmptoggle" data-id="${p.id}" aria-pressed="${inCmp}" aria-label="${inCmp?'移出比較':'加入比較'}">${inCmp?I.check:I.cmp}<span>比較</span></button>
      <button class="cact" data-a="sharep" data-id="${p.id}" aria-label="分享${esc(p.name)}">${ic('share',18)}<span>分享</span></button></div>`}</div>`;
}
const loadingHTML = () => `<div class="loading"><span class="mibo">覓寶</span><div class="loaddots"><i></i><i></i><i></i></div><span>覓寶正在幫你找地方……<br>正在搜尋附近符合條件的空間！</span></div>`;
function missesOf(p){
  return Object.keys(FD).filter(k => { if (!isSet(S.filters,k)) return false; const one = blank(); one[k] = S.filters[k]; return !match(p, one); }).map(k => FD[k].label);
}
function emptyHTML(){
  const near = curArea().places.map(p => ({p:{...p,area:curArea()}, m:missesOf(p)})).filter(x => x.m.length === 1).sort((a,b) => a.p.dist-b.p.dist).slice(0,3);
  return `<div class="empty"><span class="mibo">覓寶</span><p>哎呀，目前還沒有找到完全符合條件的地方。<br>要不要試試放寬搜尋範圍或條件？我們再一起找找！</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn small" data-a="undo">取消最後一個條件</button><button class="btn small" data-a="clearall">清除全部條件</button></div></div>
    ${near.length ? `<div class="near"><h4>只差一個條件的地方</h4><div class="note">你可以自己判斷這個條件能不能妥協。</div><div class="list" style="padding:8px 0 0">${near.map(x => cardHTML(x.p,{miss:x.m[0]})).join('')}</div></div>` : ''}`;
}
function fbHTML(){
  if (!S.visited || S.fbDone.includes(S.visited)) return '';
  const p = placeById(S.visited);
  return `<div class="fb" role="region" aria-label="使用回饋"><div class="hd"><span class="mibo">覓寶</span><span>剛剛去了${esc(p.name)}，這次待得還順利嗎？</span></div>
    <div class="opts">${['插座夠用','很安靜','Wi-Fi 穩定','和照片一樣','有點吵','插座不夠','資料和現場不符'].map(o => `<button class="opt ${S.fbPick.includes(o)?'on':''}" data-a="fbpick" data-v="${o}">${o}</button>`).join('')}</div>
    <div style="display:flex;gap:8px"><button class="btn small" data-a="fblater">稍後再說</button><button class="btn primary small" data-a="fbsend" ${S.fbPick.length?'':'disabled'}>送出</button></div></div>`;
}
function helloHTML(){
  if (activeCount(S.filters) || !S.locOK && S.area==='here') return '';
  const items = [];
  if (S.last && S.last.filters && activeCount(normF(S.last.filters))) items.push(`<button class="scene last" data-a="uselast">${ic('history',18)}接續上次：${esc(summary(normF(S.last.filters)))}</button>`);
  S.saved.forEach((x,i) => items.push(`<button class="scene" data-a="usesaved" data-i="${i}">${ic('star',18)}${esc(x.name)}</button>`));
  SCENES.forEach(sc => items.push(`<button class="scene" data-a="scene" data-v="${sc.k}">${ic(sc.ic,18)}${sc.t}</button>`));
  return `<div class="hello"><div class="hd"><span class="mibo">覓寶</span>嗨，這次想找什麼空間呢？</div><div class="scenes" role="toolbar" aria-label="依情境快速找">${items.join('')}</div></div>`;
}
function locBanner(){
  return `<div class="banner"><div class="hd"><span class="mibo">覓寶</span><span>還沒取得你的定位權限，暫時無法搜尋附近場所。<br>你可以開啟定位，或手動輸入地點喔！</span></div>
    <div style="display:flex;gap:8px"><button class="btn small primary" data-a="locallow">開啟定位</button><button class="btn small" data-a="search">手動輸入地點</button></div></div>`;
}
const CHIP_ORDER = [['walk','步行範圍'],['time','營業時間'],['equip:outlet','插座','plug'],['limit','停留時間'],['price','低消'],['equip:wifi','Wi-Fi','wifi'],['env','環境'],['group','人數'],['type','場所類型'],['reviews','評論數']];
function chipText(k, lab){
  const f = S.filters, F = FD[k];
  if (!isSet(f,k)) return lab;
  if (F.multi){ const ls = f[k].map(v => optLabel(k,v)); return ls.length > 2 ? `${ls[0]} 等 ${ls.length} 項` : ls.join('、'); }
  return optLabel(k, f[k]);
}
function quickChips(){
  const f = S.filters, n = activeCount(f);
  const chips = CHIP_ORDER.map(([key,lab,icn]) => {
    if (key.includes(':')){ const [k,v] = key.split(':'); const on = f[k].includes(v);
      return `<button class="chip ${on?'on':''}" data-a="qtoggle" data-k="${k}" data-v="${v}" aria-pressed="${on}">${ic(icn)}${lab}</button>`; }
    return `<button class="chip ${isSet(f,key)?'on':''} ${S.dd===key?'open':''}" data-a="dd" data-k="${key}" aria-expanded="${S.dd===key}">${esc(chipText(key,lab))}${I.down}</button>`;
  }).join('');
  const clr = `<button class="chip clr" data-a="clearall" ${n?'':'disabled'} aria-label="清除全部條件">${ic('close')}清除${n?`（${n}）`:''}</button>`;
  const fav = `<button class="chip ${S.dd==='saved'?'open':''}" data-a="savedd" aria-expanded="${S.dd==='saved'}">${ic('star')}常用${S.saved.length?`<span class="cnt">${S.saved.length}</span>`:''}</button>`;
  return `<div class="chipbar" role="toolbar" aria-label="篩選條件">${clr}${fav}<span class="chipsep" aria-hidden="true"></span>${chips}</div>`;
}
function ddHTML(){
  if (!S.dd) return '';
  if (S.dd === 'sort') return `<div class="scrim" data-a="ddclose"></div><div class="dropdown" id="dd" role="dialog" aria-label="排序"><h4>排序方式</h4><div class="opts">${SORTS.map(([k,t]) => `<button class="opt ${S.sortKey===k?'on':''}" data-a="sort" data-v="${k}">${t}</button>`).join('')}</div></div>`;
  if (S.dd === 'saved'){
    const n = activeCount(S.filters), dup = S.saved.some(x => sameF(x.f, S.filters));
    return `<div class="scrim" data-a="ddclose"></div><div class="dropdown" id="dd" role="dialog" aria-label="常用條件"><h4>常用條件・一鍵套用</h4>
      ${S.saved.length ? `<div class="opts">${S.saved.map((x,i) => `<button class="opt ${sameF(x.f,S.filters)?'on':''}" data-a="usesaved" data-i="${i}">${ic('star',16)}${esc(x.name)}</button>`).join('')}</div>`
        : `<div class="note">還沒有常用條件。設好條件後按「存目前條件」，下次從這裡一鍵套用。</div>`}
      <div class="ddfoot"><span>${n ? (dup ? '目前條件已經存過了' : '目前：' + esc(summary(S.filters))) : '先選好條件才能存'}</span><button class="btn small primary" data-a="savef" ${n && !dup ? '' : 'disabled'}>${ic('star',14)}存目前條件</button></div></div>`;
  }
  const F = FD[S.dd], cur = S.filters[S.dd];
  if (S.dd === 'time'){
    const td = S.tdraft, slots = sel => Array.from({length:37}, (_,i) => 360 + i*30).map(m => `<option value="${m}" ${m===sel?'selected':''}>${hm(m)}</option>`).join('');
    const custom = cur && cur !== 'now';
    return `<div class="scrim" data-a="ddclose"></div><div class="dropdown" id="dd" role="dialog" aria-label="想去的時段"><h4>想去的時段</h4>
      <div class="opts"><button class="opt ${cur==='now'?'on':''}" data-a="ddopt" data-v="now" aria-pressed="${cur==='now'}">${ic('clock',16)}現在營業中</button><button class="opt ${custom||td?'on':''}" data-a="tcustom" aria-pressed="${!!(custom||td)}">${ic('cal',16)}${custom ? esc(timeLabel(cur)) : '自訂日期與時段'}</button></div>
      ${td ? `<div class="tpick"><div class="opts">${DAYS.map((d,i) => `<button class="opt ${td.d===i?'on':''}" data-a="tday" data-v="${i}" aria-pressed="${td.d===i}">${d}</button>`).join('')}</div>
        <div class="trow"><label>從<select id="tfrom" aria-label="開始時間">${slots(td.from)}</select></label><span>到</span><label><select id="tto" aria-label="結束時間">${slots(td.to)}</select></label></div>
        <div class="note">會找出這段時間內都有營業的店。</div></div>` : ''}
      <div class="ddfoot"><span>目前符合 <b>${results().length}</b> 間</span>${td ? `<button class="btn small primary" data-a="tapply">套用時段</button>` : `<button class="btn small primary" data-a="ddclose">完成</button>`}</div></div>`;
  }
  return `<div class="scrim" data-a="ddclose"></div><div class="dropdown" id="dd" role="dialog" aria-label="${F.label}"><h4>${F.label}${F.multi?'（可複選）':''}${F.hint?'・'+F.hint:''}</h4>
    <div class="opts">${F.opts.map(([v,t,icn]) => { const on = F.multi ? cur.includes(v) : cur===v; return `<button class="opt ${on?'on':''}" data-a="ddopt" data-v="${v}" aria-pressed="${on}">${icn?ic(icn,16):''}${t}</button>`; }).join('')}</div>
    <div class="ddfoot"><span>目前符合 <b>${results().length}</b> 間・選了立即生效</span><button class="btn small primary" data-a="ddclose">完成</button></div></div>`;
}
function cmpIds(){
  const base = S.cmp.length ? S.cmp.filter(id => placeById(id)) : results().map(p => p.id);
  return base.filter(id => !S.cmpOut.includes(id));
}
function homeHTML(){
  const rs = results();
  const sel = S.selPin && rs.some(p=>p.id===S.selPin) ? S.selPin : (rs[0] && rs[0].id);
  const sortName = (SORTS.find(x => x[0] === S.sortKey) || SORTS[0])[2];
  const a = curArea();
  const ctx = S.area!=='here' ? `<div class="note" style="padding:8px 16px 0;display:flex;align-items:center;gap:8px">正在查看「${esc(a.label)}」附近<button class="btn small" style="margin-left:auto" data-a="backhere">回到目前位置</button></div>` : '';
  let inner;
  if (S.loading) inner = `<div class="body" id="body">${loadingHTML()}</div>`;
  else if (S.area==='here' && !S.locOK) inner = `<div class="body" id="body">${locBanner()}</div>`;
  else if (!rs.length) inner = `<div class="body" id="body">${ctx}${emptyHTML()}</div>`;
  else if (S.view === 'map') inner = `<div class="mapview" id="mapview"><div class="mapwrap">${mapSVG({places:rs, sel})}</div>
      <div class="carousel" id="carousel" data-ov="sheet">${rs.map((p,i) => cardHTML(p,{sel:p.id===sel,num:i+1})).join('')}</div></div>`;
  else if (S.view === 'compare') inner = `<div class="body" id="body">${ctx}${compareBody()}</div>`;
  else inner = `<div class="body" id="body">${ctx}${fbHTML()}${helloHTML()}<div class="list">${rs.map((p,i) => cardHTML(p,{num:i+1})).join('')}</div><div style="height:70px"></div></div>`;
  const bar = S.cmp.length && S.view !== 'compare' && !S.loading && rs.length
    ? `<div class="cmpbar ${S.view==='map'?'top':''}" role="region" aria-label="已選的比較清單"><button class="lst" data-a="cmplist">${I.cmp}已選 <b>${S.cmp.length}</b> 間・查看／移除</button><button class="btn small" data-a="view" data-v="compare">比較 →</button></div>` : '';
  return `<div class="topbar" id="topbar"><div class="bar"><button class="round" data-a="drawer" aria-label="開啟選單">${I.menu}</button>
      <button class="search" data-a="search">${I.search}${S.area==='here' ? `<b>${S.locOK?'目前位置・政大附近':'尚未定位'}</b><span class="sep">｜</span><span>搜尋地點、店名</span>` : `<b>${esc(a.label)}</b><span class="sep">｜</span><span>換地點</span>`}</button></div>
      ${quickChips()}</div>
    <div class="reshead" id="reshead"><span class="n">符合 <b>${rs.length}</b> 間・<button class="sortbtn" data-a="sortdd">${sortName}${I.down}</button></span>
      <div class="seg" role="tablist" aria-label="顯示方式">${[['map','地圖'],['list','清單'],['compare','比較']].map(([k,t]) => `<button role="tab" aria-selected="${S.view===k}" class="${S.view===k?'on':''}" data-a="view" data-v="${k}">${t}${k==='compare'&&S.cmp.length?`（${S.cmp.length}）`:''}</button>`).join('')}</div></div>
    ${ddHTML()}
    <div class="hbody">${inner}${bar}</div>`;
}
function tabsHTML(){
  return `<nav class="tabs" aria-label="主要導覽">${[['home','主頁',I.map],['fav','收藏',I.heart]].map(([k,t,icn]) => `<button class="${S.tab===k?'on':''}" data-a="tab" data-v="${k}" aria-current="${S.tab===k?'page':'false'}">${icn}<span>${t}</span></button>`).join('')}</nav>`;
}
function altsFor(p){
  const key = q => (q.outlet!=='no') + q.wifi*1 + (q.limit===0) + (q.talk===p.talk) + ((q.noise==='熱鬧')===(p.noise==='熱鬧'));
  return p.area.places.filter(q => q.id!==p.id && openAt(q,NOW_MIN) && !isFull(q)).map(q => ({q, sc:key(q)})).sort((a,b) => b.sc-a.sc || a.q.dist-b.q.dist).slice(0,3).map(x => ({...x.q, area:p.area}));
}
const PEND = {hours:'營業時間',price:'低消',outlet:'插座',wifi:'Wi-Fi',limit:'停留時間',seat:'座位',photo:'照片',other:'其他'};
function detailHTML(){
  const p = placeById(S.detailId); if (!p) return homeHTML();
  const fav = isFav(p.id);
  const pend = k => p.pending[k] ? `<span class="pend">待確認</span>` : '';
  const pnote = k => p.pending[k] ? `<div class="note">${esc(p.pending[k])}</div>` : '';
  const cell = (icn,k,v,no,pk) => `<div class="kcell ${no?'no':''}">${ic(icn,20)}<span class="k">${k}${pk?pend(pk):''}</span><span class="v">${v}</span></div>`;
  const unavailable = isFull(p) || !openAt(p, NOW_MIN);
  const alts = altsFor(p);
  const busyWarn = p.reserve && (p.busy==='人多' || p.busy==='普通');
  let tab = '';
  if (S.dtab === 'equip') tab = `<div class="dsec"><h3>能不能做事</h3><div class="keygrid">
      ${cell('plug','插座',p.outlet==='yes'?`有・約 ${p.outletSeats} 位`:p.outlet==='some'?`部分・約 ${p.outletSeats} 位`:'沒有',p.outlet==='no','outlet')}
      ${cell('wifi','Wi-Fi',p.wifi?'有，免費':'沒有',!p.wifi,'wifi')}
      ${cell('seat','座位狀況',`${p.busy}・共 ${p.seats} 位`,false,'seat')}
      ${cell(p.noise==='熱鬧'?'loud':'quiet','安靜程度',p.noise,false)}
      ${cell('chat','討論／通話',p.talk?(p.call?'可討論、可通話':'可討論'):'請勿交談',!p.talk)}
      ${cell('clock','停留時間',limitText(p),false,'limit')}</div>${['outlet','wifi','seat','limit'].map(pnote).join('')}
      <div class="note" style="margin-top:8px">${p.busyLive?'座位狀況為即時資料：'+p.liveSrc:'座位狀況為推估：'+p.liveSrc}</div></div>
    <div class="dsec"><h3>座位配置</h3><div class="photos">${['靠窗長桌','中間座位','沙發區'].map(t=>`<figure><div class="ph"><span>${t}</span></div></figure>`).join('')}</div><div class="note" style="margin-top:6px">${groupText(p)}</div></div>`;
  if (S.dtab === 'basic') tab = `<div class="dsec"><dl class="rows">
      <div class="row"><dt>低消</dt><dd>${p.price[1]===0?'免費，不需消費':p.price[0]===0?'無低消':`每人 ${p.price[0]} 元`}${pend('price')}${pnote('price')}</dd></div>
      <div class="row"><dt>平均消費</dt><dd>${avgText(p)}<div class="note">依使用者回報估算</div></dd></div>
      <div class="row"><dt>營業時間</dt><dd>每日 ${p.open}–${p.close}${pend('hours')}${pnote('hours')}</dd></div>
      <div class="row"><dt>消費規定</dt><dd>${esc(p.food)}</dd></div>
      <div class="row"><dt>訂位規定</dt><dd>${p.reserve?'可線上訂位或電話預約':'不接受訂位，現場候位'}${p.reserve?`<div style="margin-top:8px"><button class="btn small" data-a="reserve">${ic('cal',16)}訂位</button></div>`:''}</dd></div>
    </dl></div>`;
  if (S.dtab === 'review') tab = `<div class="dsec"><h3>評價與標籤</h3><div style="font-size:15px;margin-bottom:8px"><b>★ ${p.rating.toFixed(1)}</b>・${p.reviews} 則評價</div>
      <div class="utags">${p.utags.map(([t,n]) => `<span>${t} ${n}</span>`).join('')}</div><div class="note" style="margin-top:6px">標籤來自去過的使用者回饋。</div></div>
    <div class="dsec"><h3>近期實拍</h3><div class="photos">${[[p.photo,p.source],['2026/11','使用者上傳'],['2026/09','使用者上傳']].map(([d,s]) => `<figure><div class="ph"><span>照片</span></div><figcaption>${d}・${s}</figcaption></figure>`).join('')}</div></div>
    <div class="dsec"><h3>資料可信度</h3><dl class="rows"><div class="row"><dt>最後更新</dt><dd><b>${p.updated}</b></dd></div><div class="row"><dt>資料來源</dt><dd>${p.source}</dd></div>
      <div class="row"><dt>待確認</dt><dd>${Object.keys(p.pending).length ? Object.entries(p.pending).map(([k,v]) => `${PEND[k]}：${esc(v)}`).join('<br>') : '目前沒有'}</dd></div></dl></div>`;
  if (S.dtab === 'go') tab = `<div class="dsec"><h3>地址與地圖</h3><div style="font-size:14px;margin-bottom:8px">${esc(p.addr)}・${distText(p)}・步行約 ${walk(p)} 分鐘</div>
      <div class="minimap">${mapSVG({area:p.area, places:[p], sel:p.id, dest:true, fit:false})}</div>
      <div style="margin-top:10px"><button class="btn block primary" data-a="nav">${ic('walk',18)}查看步行路線</button></div></div>
    <div class="dsec"><h3>聯絡方式</h3>
      <button class="extlink" data-a="ext" data-v="撥打電話 ${p.phone}">${ic('phone',18)}${p.phone}<small>撥打電話（外部）</small></button>
      <button class="extlink" data-a="ext" data-v="LINE 官方帳號">${ic('chat',18)}LINE 官方帳號<small>開啟 LINE（外部）</small></button>
      <button class="extlink" data-a="ext" data-v="店家官網">${ic('globe',18)}官方網站<small>開啟瀏覽器（外部）</small></button></div>
    <div class="dsec"><h3>無障礙資訊</h3><div style="display:flex;gap:8px;align-items:center;font-size:14px">${ic('access',18)}${p.access}</div></div>`;
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>${esc(p.name)}</h2>
    <button class="iconbtn" data-a="favq" data-id="${p.id}" aria-pressed="${fav}" aria-label="${fav?'已收藏':'收藏'}">${fav?I.heartf:I.heart}</button><button class="iconbtn" data-a="share1" aria-label="分享">${I.share}</button></div>
  <div class="body" id="body"><div class="dwrap"><div class="hero"><span>店內環境照片</span><em>1 / 6・拍攝於 ${p.photo}・${p.source}</em></div><div>
    <div class="dsec"><h1>${esc(p.name)}</h1>
      <div class="meta" style="margin-top:4px">${p.type}・${distText(p)}・步行 ${walk(p)} 分鐘・★ ${p.rating.toFixed(1)}（${p.reviews}）</div>
      <div class="status" style="margin-top:6px">${statusText(p)} ${busyHTML(p)}</div>
      <div class="note">資料更新於 ${p.updated}・來源：${p.source}${Object.keys(p.pending).length?'・<b>部分資料待確認</b>':''}</div>
      ${unavailable ? `<div class="alert"><span class="ex">!</span><span>${isFull(p)?'目前客滿':'現在休息中'}。附近還有 ${alts.length} 間條件相近、現在能去的地方。</span><button class="btn small" data-a="jumpalts">看備案</button></div>`
        : busyWarn ? `<div class="alert"><span class="ex">!</span><span>這間店這個時段容易客滿，可以先訂位喔！</span><button class="btn small" data-a="reserve">訂位</button></div>` : ''}
    </div>
    <div class="dtabs" role="tablist" aria-label="場所資訊">${[['equip','設備與環境'],['basic','基本資訊'],['review','評價與照片'],['go','交通與聯絡']].map(([k,t]) => `<button role="tab" aria-selected="${S.dtab===k}" class="${S.dtab===k?'on':''}" data-a="dtab" data-v="${k}">${t}</button>`).join('')}</div>
    ${tab}
    <div class="dsec" id="alts"><h3>${unavailable?'客滿時的備案：附近條件相近':'鄰近推薦：附近條件相近'}</h3>
      ${alts.map(q => `<button class="altrow" data-a="detail" data-id="${q.id}"><span><b>${esc(q.name)}</b><small>步行 ${walk(q)} 分鐘・${q.outlet!=='no'?'有插座':'無插座'}・${q.wifi?'Wi-Fi':'無 Wi-Fi'}・${limitText(q)}・${q.busy}</small></span>${I.back.replace('<svg','<svg class="go"')}</button>`).join('')}</div>
    <div class="dsec"><button class="btn block" data-a="report">${ic('flagr',18)}回報錯誤、歇業或分享體驗</button></div>
  </div></div></div>
  <div class="dock">${p.reserve?`<button class="btn grow" data-a="reserve">${ic('cal',18)}訂位</button>`:''}<button class="btn primary grow" data-a="nav">${ic('walk',18)}導航</button></div>`;
}
function navScreenHTML(){
  const p = placeById(S.detailId); const r = routeFor(p);
  const going = S.navStep >= 0;
  const st = r.steps[Math.min(S.navStep, r.steps.length-1)] || r.steps[0];
  const arrived = going && S.navStep >= r.steps.length-1;
  const busyWarn = p.reserve && (p.busy==='人多' || p.busy==='普通');
  return `<div class="subtop"><button class="iconbtn" data-a="navexit" aria-label="返回">${I.back}</button><h2>前往 ${esc(p.name)}</h2></div>
  <div class="area"><div class="mapwrap">${mapSVG({area:p.area,places:[p],sel:p.id,dest:true,route:r.pts})}</div>
    ${going ? `<div class="stepcard" data-ov="top">${I[st.icon]}<div><div style="font-size:12px;opacity:.75">${arrived?'已抵達':'第 '+(S.navStep+1)+' 步 / 共 '+r.steps.length+' 步'}</div><div class="big">${esc(st.text)}</div></div></div>`
      : `<div class="navtop" data-ov="top">${ic('walk',28)}<div><div class="big">步行 ${walk(p)} 分鐘</div><div class="meta">${distText(p)}・預計 ${eta(walk(p))} 抵達</div></div></div>`}
    <div class="navsheet" data-ov="sheet"><div class="grab"></div>
      ${p.reserve && !going ? `<div class="alert" style="margin:0 0 12px"><span class="ex">!</span><span>${busyWarn?'這間店這個時段容易客滿，可以先訂位喔！':'這間店開放訂位，出發前可以先訂位。'}</span><button class="btn small" data-a="reserve">訂位</button></div>`:''}
      <div style="font-weight:700">路線指示</div>
      <ol class="steps">${r.steps.map((s,i) => `<li class="${going && i===S.navStep?'cur':''} ${going && i<S.navStep?'done':''}"><span class="no">${i+1}</span><span>${esc(s.text)}</span></li>`).join('')}</ol>
      ${!going ? `<div style="display:flex;gap:8px"><button class="btn primary" style="flex:1" data-a="navstart">開始導航</button></div>`
        : arrived ? `<button class="btn primary block" data-a="navend">結束導航</button>`
        : `<div style="display:flex;gap:8px"><button class="btn" style="flex:1" data-a="navend">結束導航</button><button class="btn primary" style="flex:1" data-a="navnext">下一步</button></div>`}
    </div></div>`;
}
const eta = m => { const t = NOW_MIN + m; return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`; };
function compareBody(){
  const ps = cmpIds().map(placeById).filter(Boolean);
  sortList(ps);
  const rows = (S.cmpRows || ROWS.map(r=>r[0])).map(k => ROWS.find(r=>r[0]===k));
  const best = {};
  if (ps.length > 1){ best.dist = ps.reduce((a,b)=>a.dist<=b.dist?a:b).id; best.price = ps.reduce((a,b)=>a.price[0]<=b.price[0]?a:b).id; best.rating = ps.reduce((a,b)=>a.rating>=b.rating?a:b).id; }
  const bestTag = {dist:'最近',price:'最低',rating:'最高'};
  const val = (k,p) => {
    const b = best[k]===p.id ? `<span class="best">${bestTag[k]}</span>` : '';
    switch(k){
      case 'dist': return `步行 ${walk(p)} 分鐘${b}`;
      case 'price': return `${p.price[1]===0?'免費':p.price[0]===0?'無低消':p.price[0]+' 元'}${b}`;
      case 'avg': return avgText(p);
      case 'outlet': return p.outlet==='yes'?`有・約 ${p.outletSeats} 位`:p.outlet==='some'?'部分座位':'<span class="dash">沒有</span>';
      case 'wifi': return p.wifi?'有':'<span class="dash">沒有</span>';
      case 'seat': return busyHTML(p);
      case 'noise': return p.noise;
      case 'talk': return p.talk?(p.call?'可討論、可通話':'可討論'):'<span class="dash">請勿交談</span>';
      case 'limit': return limitText(p);
      case 'group': return p.maxGroup<=1?'僅限個人':'最多 '+p.maxGroup+' 人';
      case 'hours': return `${p.open}–${p.close}<div class="note">${openAt(p,NOW_MIN)?'營業中':'休息中'}</div>`;
      case 'reserve': return p.reserve?'可訂位':'<span class="dash">不可</span>';
      case 'rating': return `★ ${p.rating.toFixed(1)}${b}`;
      case 'updated': return `${p.updated}${Object.keys(p.pending).length?'<span class="pend">待確認</span>':''}`;
    }
  };
  const mode = S.cmp.length ? `比較你選的 <b>${S.cmp.length}</b> 間` : `比較目前全部 <b>${results().length}</b> 間結果`;
  const out = S.cmpOut.length ? `<span>已移除 ${S.cmpOut.length} 間</span><button class="btn small" data-a="cmprestore">全部加回</button>` : '';
  const src = `<div class="cmpsrc"><span>${mode}・剩 <b>${ps.length}</b> 間</span>${out}${S.cmp.length?`<button class="btn small" data-a="cmpclearsel">改比較全部結果</button>`:''}</div>`;
  const area = curArea();
  const recs = area.places.filter(q => !ps.some(x=>x.id===q.id) && match(q, S.filters)).slice(0,3).map(q => ({...q, area}));
  return `${src}
    ${ps.length ? `<div class="cmphint" style="padding-top:0">共 ${ps.length} 間，左右滑動對照；按 ${ic('upa',12)} 把在意的項目移到最上面；不想要的店按「× 移除」。點店名看詳情，按「導航」直接出發。</div>
    <div class="ctable" id="ctable"><table><thead><tr><th class="rl">項目</th>${ps.map(p => `<th><div class="colh"><button class="nm" data-a="detail" data-id="${p.id}">${esc(p.name)}</button><button class="navb" data-a="navto" data-id="${p.id}">${ic('walk',14)}導航</button><button class="rm" data-a="cmpremove" data-id="${p.id}">× 移除</button></div></th>`).join('')}</tr></thead>
    <tbody>${rows.map(([k,t],i) => `<tr><td class="rl"><div class="rlb"><span>${t}</span>${i?`<button class="up" data-a="rowup" data-v="${k}" aria-label="把${t}移到最上面">${I.upa}</button>`:''}</div></td>${ps.map(p => `<td>${val(k,p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<div class="placeholder">都移除了。<br><button class="btn small" data-a="cmprestore" style="margin-top:10px">全部加回</button></div>`}
    ${recs.length ? `<div class="dsec" style="margin-top:12px"><h3>鄰近推薦</h3><div class="note" style="margin-bottom:4px">附近其他符合條件、還沒在表格裡的地方</div>
      ${recs.map(q => `<div class="altrow"><button style="flex:1;text-align:left" data-a="detail" data-id="${q.id}"><b>${esc(q.name)}</b><small>步行 ${walk(q)} 分鐘・${priceText(q)}・${q.outlet!=='no'?'有插座':'無插座'}・${limitText(q)}</small></button><button class="btn small" data-a="cmpadd" data-id="${q.id}">${ic('plus',16)}加入比較</button></div>`).join('')}</div>` : ''}
    ${ps.length ? `<div class="cmpdock"><button class="btn primary grow" style="flex:1" data-a="sharecmp">${ic('share',18)}分享這 ${ps.length} 間給同伴</button></div>` : ''}`;
}
function searchHTML(){
  const q = S.query.trim();
  const hits = q ? SUGGEST.filter(s => s.keys.some(k => q.includes(k) || k.includes(q)) || s.name.includes(q)) : [];
  const item = s => `<button class="lrow" data-a="pickloc" data-i="${SUGGEST.indexOf(s)}"><span class="ic">${I.pin}</span><span>${esc(s.name)}<small>${esc(s.addr)}</small></span></button>`;
  let body;
  if (!q) body = `<div class="sugg"><h4>最近搜尋的地點</h4>${item(SUGGEST[2])}<h4>附近熱門地點</h4>${item(SUGGEST[0])}${item(SUGGEST[1])}</div>`;
  else if (hits.length) body = `<div class="sugg"><h4>地點</h4>${hits.map(item).join('')}</div>`;
  else body = `<div class="empty"><span class="mibo">覓寶</span><p>找不到這個地址耶！<br>試試確認地址，或改用附近地標搜尋吧！</p></div>`;
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button>
    <label class="sbox">${I.search}<input id="q" type="search" placeholder="輸入地址、地標、店名或關鍵字" value="${esc(S.query)}" autocomplete="off" enterkeyhint="search" aria-label="搜尋地點"></label></div>
    <div class="body" id="body">${body}</div>`;
}
function favHTML(){
  return `<div class="subtop"><h2 style="padding-left:12px">個人收藏</h2></div><div class="body" id="body">
    <div class="note" style="padding:10px 16px">依最近常去排序</div>
    ${S.folders.map((f,i) => `<button class="lrow" data-a="openfolder" data-i="${i}"><span class="ic">${I.folder}</span><span><b>${esc(f.name)}</b><small>${f.ids.length} 間${f.ids.length?'・'+f.ids.map(id=>placeById(id).name).join('、'):''}</small></span>${I.back.replace('<svg','<svg class="go"')}</button>`).join('')}
    <div style="padding:14px 16px"><button class="btn block" data-a="newfolder">${ic('plus',16)}建立新分類</button></div></div>`;
}
function folderHTML(){
  const f = S.folders[S.folderIdx]; if (!f) return favHTML();
  const ps = f.ids.map(placeById).filter(Boolean);
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>${esc(f.name)}</h2></div><div class="body" id="body"><div class="crumb">收藏 › <b>${esc(f.name)}</b></div>
    ${ps.length ? `<div class="list">${ps.map(p => `<div class="favcard">${cardHTML(p,{noacts:true})}<input data-note="${p.id}" placeholder="寫個人心得，例如：靠窗那排插座最多" value="${esc(f.notes[p.id]||'')}" aria-label="${esc(p.name)}的心得">
      <div style="display:flex;border-top:1px solid var(--line2)"><button class="btn small" style="border:0;flex:1;border-radius:0" data-a="unfav" data-id="${p.id}">取消收藏</button></div></div>`).join('')}</div>`
      : `<div class="placeholder">這個分類還沒有場所。<br>在店家頁按 ♡ 收藏時選擇這個分類。</div>`}</div>`;
}
function recordsHTML(){
  const tabs = `<div class="rtabs" role="tablist">${[['search','搜尋紀錄'],['seen','看過的店家']].map(([k,t]) => `<button role="tab" aria-selected="${S.rtab===k}" class="${S.rtab===k?'on':''}" data-a="rtab" data-v="${k}">${t}</button>`).join('')}</div>`;
  const list = S.rtab === 'search'
    ? S.records.search.map((r,i) => `<div class="lwrap"><button class="lrow" data-a="userecord" data-i="${i}"><span class="ic">${I.history}</span><span><b>${esc(r.name)}</b><small>${r.when}・${r.area==='here'?'政大附近':'公館捷運站'}・點一下回主頁套用</small></span></button><button class="del" data-a="delrecord" data-i="${i}">刪除</button></div>`).join('')
    : S.records.seen.map((r,i) => { const p = placeById(r.id); return `<div class="lwrap"><button class="lrow" data-a="detail" data-id="${p.id}"><span class="ic">${I.pin}</span><span><b>${esc(p.name)}</b><small>${r.when}看過・${p.type}</small></span></button><button class="del" data-a="delseen" data-i="${i}">刪除</button></div>`; }).join('');
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>紀錄</h2></div>${tabs}<div class="body" id="body">${list || '<div class="placeholder">沒有紀錄</div>'}</div>`;
}
function accountHTML(sub){
  if (sub) return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>暱稱</h2></div><div class="body" id="body"><div class="crumb">帳號 › <b>暱稱</b></div><div style="padding:14px 16px"><input class="textin" value="訪客" aria-label="暱稱"><div class="note" style="margin-top:8px">（此原型不儲存帳號資料）</div></div></div>`;
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>帳號</h2></div><div class="body" id="body"><div class="crumb"><b>帳號</b></div>
    <button class="lrow" data-a="go" data-v="nick"><span class="ic">${I.user}</span><span><b>暱稱</b><small>訪客</small></span>${I.back.replace('<svg','<svg class="go"')}</button>
    <div class="lrow"><span class="ic">${I.history}</span><span><b>同步收藏、紀錄與常用篩選</b><small>登入後在不同裝置都能使用（此原型未製作）</small></span></div></div>`;
}
function settingsHTML(){
  return `<div class="subtop"><button class="iconbtn" data-a="back" aria-label="返回">${I.back}</button><h2>設定</h2></div><div class="body" id="body"><div class="crumb"><b>設定</b></div>
    <button class="lrow" data-a="toggleloc"><span class="ic">${I.pin}</span><span><b>使用定位</b><small>只用來搜尋附近空間，不會公開你的位置</small></span><span class="toggle ${S.locOK?'on':''}" role="switch" aria-checked="${S.locOK}"></span></button>
    <div class="lrow"><span class="ic">${ic('star',20)}</span><span><b>常用篩選</b><small>${S.saved.length ? S.saved.map(x=>esc(x.name)).join('、') : '還沒有存任何常用篩選'}</small></span></div>
    <button class="lrow" data-a="ext" data-v="操作手冊"><span class="ic">${I.book}</span><span><b>操作手冊</b><small>重新看一次怎麼使用 SpaceMate</small></span></button></div>`;
}
function drawerHTML(){
  if (!S.drawer) return '';
  return `<div class="dscrim" data-a="drawerclose"></div><nav class="drawer" aria-label="選單"><div class="who"><span class="mibo big">覓寶</span><div><b>訪客</b><div class="note">登入後可同步收藏與紀錄</div></div></div>
    <button class="ditem" data-a="go" data-v="records">${I.history}紀錄<small>搜尋紀錄、看過的店家</small></button>
    <button class="ditem" data-a="go" data-v="account">${I.user}帳號</button>
    <button class="ditem" data-a="go" data-v="settings">${I.gear}設定</button></nav>`;
}
function filterPanelHTML(){
  const d = S.sheet.draft; const n = curArea().places.filter(p => match(p, d)).length;
  const grp = (k) => { const F = FD[k]; return `<div class="fgrp"><span class="lb">${F.label}${F.multi?'（可複選）':''}${F.hint?'・'+F.hint:''}</span><div class="opts">${F.opts.map(([v,t,icn]) => { const on = F.multi ? d[k].includes(v) : d[k]===v; return `<button class="opt ${on?'on':''}" data-a="fopt" data-k="${k}" data-v="${v}" aria-pressed="${on}">${icn?ic(icn,16):''}${t}</button>`; }).join('')}</div></div>`; };
  const moreOpen = MORE_KEYS.some(k => isSet(d,k));
  return `<div class="scrim" data-a="sheetclose" style="z-index:29"></div><div class="sheet" role="dialog" aria-label="篩選條件"><div class="grab"></div>
    <div style="display:flex;align-items:center"><h3>篩選條件</h3><button class="btn small" style="margin-left:auto;border:0" data-a="sheetclose">${ic('close',18)}</button></div>
    ${S.saved.length ? `<div class="fsec"><span class="note">常用篩選</span><div class="opts" style="margin-top:6px">${S.saved.map((x,i)=>`<button class="opt" data-a="fsaved" data-i="${i}">${ic('star',16)}${esc(x.name)}</button>`).join('')}</div></div>`:''}
    <div class="fsec"><h4>能不能做事</h4>${MAIN_KEYS.map(grp).join('')}</div>
    <div class="fsec"><details class="more" ${moreOpen?'open':''}><summary>其他條件</summary>${MORE_KEYS.map(grp).join('')}</details></div>
    <div class="sfoot"><button class="btn" data-a="fclear">全部清除</button><button class="btn" data-a="fsave" ${activeCount(d)?'':'disabled'}>${ic('star',16)}存成常用</button><button class="btn primary" style="flex:1" data-a="fapply">套用（${n} 間）</button></div></div>`;
}
function sheetHTML(){
  if (!S.sheet) return '';
  const t = S.sheet.type;
  const wrap = (label, inner, z=29) => `<div class="scrim" data-a="sheetclose" style="z-index:${z}"></div><div class="sheet" role="dialog" aria-label="${label}"><div class="grab"></div>${inner}</div>`;
  if (t === 'cmplist'){
    const ps = S.cmp.map(placeById).filter(Boolean);
    return wrap('已選的比較清單', `<h3>已選 ${ps.length} 間</h3><div class="note" style="margin-bottom:6px">數量不限；不想比較的可以移除。</div>
      ${ps.map(p => `<div class="cmprow"><span><b>${esc(p.name)}</b><small>步行 ${walk(p)} 分鐘・${priceText(p)}・${limitText(p)}</small></span><button class="btn small" data-a="cmpunsel" data-id="${p.id}">× 移除</button></div>`).join('') || '<div class="placeholder">清單是空的</div>'}
      <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-a="cmpclearsel">全部清除</button><button class="btn" style="flex:1" data-a="sheetclose">關閉</button><button class="btn primary" style="flex:1.4" data-a="cmpgo" ${ps.length?'':'disabled'}>開始比較</button></div>`);
  }
  if (t === 'onboard') return `<div class="scrim" style="z-index:29"></div><div class="sheet" role="dialog" aria-label="歡迎"><div class="grab"></div>
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:8px 4px 4px"><span class="mibo big">覓寶</span>
    <h3>你好，我是覓寶，你的探索夥伴，<br>一起來找你的做事空間吧！</h3>
    <p class="note" style="margin:0;font-size:14px">SpaceMate 需要你的位置，才能找附近的讀書和工作空間。<br>位置只用在搜尋，不會公開；之後可以在「設定」關閉。</p>
    <button class="btn primary block" data-a="onboardok">允許使用定位</button><button class="btn block" data-a="onboardmanual">先不要，手動輸入地點</button></div></div>`;
  if (t === 'share'){
    const ps = S.sheet.ids.map(placeById);
    const ctxTime = S.filters.time && S.filters.time !== 'now' ? timeLabel(S.filters.time) : '';
    const where = ps[0].area.label === '目前位置' ? ps[0].area.sub : ps[0].area.label, cond = summary(S.filters);
    const item = p => `<div class="sp"><b class="spn">${esc(p.name)}</b><div class="meta">${p.type}・步行 ${walk(p)} 分鐘・${priceText(p)}・★${p.rating.toFixed(1)}</div><div class="meta">${limitText(p)}・${p.outlet!=='no'?'有插座':'無插座'}・${p.wifi?'有 Wi-Fi':'無 Wi-Fi'}・營業到 ${p.close}</div></div>`;
    return wrap('分享', `<h3>分享給同伴</h3><div class="note">會開啟手機的分享選單（外部 App）</div>
      <div class="preview">${ps.length>1?`<div class="meta" style="margin-bottom:4px">${esc(where)}附近的 ${ps.length} 個候選</div>`:''}${ps.map(item).join('')}
        <div class="spx">${ctxTime?`<div>預計時間：${esc(ctxTime)}</div>`:''}${cond?`<div>符合條件：${esc(cond)}</div>`:''}<div>${ps.length>1?'一起看看要去哪間？點連結可以直接比較。':'點連結可以看詳細資訊和導航。'}</div><div>由 SpaceMate 分享</div></div></div>
      <div class="targets">${[['LINE','LINE'],['Messenger','Msgr'],['Instagram','IG'],['複製連結','連結']].map(([n,s]) => `<button class="target" data-a="shareto" data-v="${n}"><i>${s}</i>${n}</button>`).join('')}</div>
      <button class="btn block" data-a="sheetclose">取消</button>`);
  }
  if (t === 'reserve'){
    const p = placeById(S.detailId);
    return wrap('訂位', `<h3>訂位・${esc(p.name)}</h3><div class="note" style="margin-bottom:6px">SpaceMate 不經手訂位，會帶你到店家的訂位管道（外部）。</div>
      <button class="extlink" data-a="ext" data-v="店家線上訂位頁">${ic('cal',18)}線上訂位<small>開啟店家訂位頁</small></button>
      <button class="extlink" data-a="ext" data-v="撥打電話 ${p.phone}">${ic('phone',18)}電話預約 ${p.phone}<small>撥打電話</small></button>
      <button class="extlink" data-a="ext" data-v="LINE 官方帳號">${ic('chat',18)}LINE 官方帳號<small>開啟 LINE</small></button>
      <button class="btn block" style="margin-top:10px" data-a="sheetclose">取消</button>`);
  }
  if (t === 'favpick'){
    const p = placeById(S.sheet.id);
    return wrap('加入收藏', `<h3>收藏到哪個分類？</h3><div class="note" style="margin-bottom:6px">${esc(p.name)}</div>
      ${S.folders.map((f,i) => `<button class="extlink" data-a="favto" data-i="${i}">${ic('folder',18)}${esc(f.name)}<small>${f.ids.length} 間</small></button>`).join('')}
      <div style="display:flex;gap:8px;margin-top:10px"><input class="textin" id="newfolder" placeholder="新分類名稱，例如：週末讀書" aria-label="新分類名稱"><button class="btn" data-a="favnew">建立並收藏</button></div>`);
  }
  if (t === 'newfolder') return wrap('建立分類', `<h3>建立新分類</h3><input class="textin" id="newfolder" placeholder="例如：週末讀書" aria-label="新分類名稱"><div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-a="sheetclose">取消</button><button class="btn primary" style="flex:2" data-a="foldercreate">建立</button></div>`);
  if (t === 'report'){
    const k = S.sheet.kind;
    const types = [['wrong','資訊錯誤','資料和現場不一樣'],['closed','歇業或暫停營業','店家沒開或已經收起來'],['exp','分享使用體驗','告訴下一位使用者這裡怎麼樣']];
    let step2 = '';
    if (k === 'wrong') step2 = `<div class="step2"><span class="note">哪一項不對？</span><div class="opts" style="margin:6px 0 10px">${Object.entries(PEND).map(([kk,d]) => `<button class="opt ${S.sheet.item===kk?'on':''}" data-a="rptitem" data-v="${kk}">${d}</button>`).join('')}</div>
      <input class="textin" id="rpttext" placeholder="正確的資訊是？（選填）" aria-label="正確的資訊" value="${esc(S.sheet.text||'')}"><div class="note" style="margin-top:6px">送出後這一項會先標成「待確認」；確認改正後，會顯示新的更新時間。</div></div>`;
    if (k === 'closed') step2 = `<div class="step2"><div class="opts" style="margin:6px 0">${['今天沒開','暫停營業','已經歇業'].map(o => `<button class="opt ${S.sheet.item===o?'on':''}" data-a="rptitem" data-v="${o}">${o}</button>`).join('')}</div></div>`;
    if (k === 'exp') step2 = `<div class="step2"><div class="opts" style="margin:6px 0 10px">${['插座夠用','很安靜','Wi-Fi 穩定','和照片一樣','有點吵','插座不夠'].map(o => `<button class="opt ${(S.sheet.picks||[]).includes(o)?'on':''}" data-a="rptpick" data-v="${o}">${o}</button>`).join('')}</div><textarea class="textin" rows="3" placeholder="想說的話（選填）。請不要寫到其他人的個人資料。" aria-label="使用心得" id="rptnote">${esc(S.sheet.note||'')}</textarea></div>`;
    const ok = k && (k==='exp' ? (S.sheet.picks||[]).length : S.sheet.item);
    return wrap('回報', `<h3>回報</h3><div class="note" style="margin-bottom:6px">${esc(placeById(S.detailId).name)}・先選回報類型</div>
      ${types.map(([kk,t2,d]) => `<button class="extlink" data-a="rptkind" data-v="${kk}" aria-pressed="${k===kk}" style="${k===kk?'font-weight:700':''}">${k===kk?ic('check',18):ic('flagr',18)}${t2}<small>${d}</small></button>${k===kk?step2:''}`).join('')}
      <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-a="sheetclose">取消</button><button class="btn primary" style="flex:2" data-a="rptsend" ${ok?'':'disabled'}>送出</button></div>`);
  }
  return '';
}
let toastTimer;
let snackTimer, snackUndo = null;
function snack(msg, undo){
  clearTimeout(snackTimer); snackUndo = undo;
  showSnack(msg);
  snackTimer = setTimeout(() => { snackUndo = null; const el = app.querySelector('.snack'); if (el) el.remove(); }, 5000);
}
function showSnack(msg){
  const old = app.querySelector('.snack'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'snack' + (app.querySelector('.sheet') ? ' top' : ''); el.setAttribute('role','status'); el.dataset.msg = msg;
  el.innerHTML = `<span>${esc(msg)}</span><button data-a="undo1">復原</button><i></i>`;
  app.appendChild(el);
}
function toast(msg, mibo=true){
  clearTimeout(toastTimer);
  const old = app.querySelector('.toast'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role','status');
  el.innerHTML = (mibo?'<span class="mibo">覓寶</span>':'') + `<span>${esc(msg)}</span>`;
  app.appendChild(el); toastTimer = setTimeout(() => el.remove(), 2800);
}

/* ---------- render ---------- */
function render(keep){
  const prev = app.querySelector('#sbody, #body'); const st = keep && prev ? prev.scrollTop : 0;
  const ct = app.querySelector('#ctable'); const cx = keep && ct ? ct.scrollLeft : 0;
  const cb = app.querySelector('.chipbar'); const cbx = cb ? cb.scrollLeft : 0;
  let h;
  switch(S.screen){
    case 'home': h = S.tab === 'fav' ? favHTML() + tabsHTML() : homeHTML() + tabsHTML(); break;
    case 'folder': h = folderHTML() + tabsHTML(); break;
    case 'detail': h = detailHTML(); break;
    case 'nav': h = navScreenHTML(); break;
    case 'search': h = searchHTML(); break;
    case 'compare': S.screen = 'home'; S.view = 'compare'; h = homeHTML() + tabsHTML(); break;
    case 'records': h = recordsHTML(); break;
    case 'account': h = accountHTML(false); break;
    case 'nick': h = accountHTML(true); break;
    case 'settings': h = settingsHTML(); break;
  }
  const sk = app.querySelector('.snack'); const skMsg = sk && snackUndo ? sk.dataset.msg : null;
  app.innerHTML = h + drawerHTML() + sheetHTML();
  if (skMsg){ showSnack(skMsg); const nb2 = app.querySelector('.snack i'); if (nb2) nb2.style.animation = 'none'; }
  const nb = app.querySelector('#sbody, #body'); if (nb && keep) nb.scrollTop = st;
  const nct = app.querySelector('#ctable'); if (nct && cx) nct.scrollLeft = cx;
  const ncb = app.querySelector('.chipbar'); if (ncb) ncb.scrollLeft = cbx;
  const dd = document.getElementById('dd'); if (dd){ const anchor = S.dd === 'sort' ? app.querySelector('#reshead') : app.querySelector('#topbar'); const r = anchor.getBoundingClientRect(), ar = app.getBoundingClientRect(); dd.style.top = (r.bottom - ar.top + 6) + 'px'; }
  if (S.screen === 'search'){ const q = document.getElementById('q'); if (q){ q.focus(); q.setSelectionRange(q.value.length,q.value.length); } }
  fitMaps(); bindGrab();
  const car = document.getElementById('carousel'); if (car){ const c = car.querySelector('.card.sel'); if (c) car.scrollLeft = c.offsetLeft - 16; bindCarousel(car); }
}
function fitMaps(){
  app.querySelectorAll('svg.map[data-fit]').forEach(svg => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
    const pts = JSON.parse(svg.dataset.fit);
    let x0 = Math.min(...pts.map(p=>p[0])), x1 = Math.max(...pts.map(p=>p[0])), y0 = Math.min(...pts.map(p=>p[1])), y1 = Math.max(...pts.map(p=>p[1]));
    const wrap = svg.parentElement, scope = wrap.parentElement, wr = wrap.getBoundingClientRect();
    let top = 0, bottom = 0, left = 0, right = 0;
    scope.querySelectorAll(':scope > [data-ov]').forEach(el => {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      if (el.dataset.ov === 'top' && r.width >= wr.width * 0.5) top = Math.max(top, r.bottom - wr.top);
      else if (r.width >= wr.width * 0.8) bottom = Math.max(bottom, wr.bottom - r.top);
      else if (r.left - wr.left < wr.width/2) left = Math.max(left, r.right - wr.left); else right = Math.max(right, wr.right - r.left);
    });
    const padT = 58, padB = 30, padX = 58;   /* px room for pin labels */
    const aw = Math.max(60, W - left - right - padX*2), ah = Math.max(50, H - top - bottom - padT - padB);
    const k = Math.max((x1-x0)/aw, (y1-y0)/ah, 0.7);   /* metres per pixel */
    const cx = (x0+x1)/2, cy = (y0+y1)/2;
    const vx = cx - (left + padX + aw/2)*k, vy = cy - (top + padT + ah/2)*k;
    svg.setAttribute('viewBox', `${vx.toFixed(1)} ${vy.toFixed(1)} ${(W*k).toFixed(1)} ${(H*k).toFixed(1)}`);
    svg.querySelectorAll('[data-s]').forEach(el => { const [x,y,ang] = el.dataset.s.split(',').map(Number); el.setAttribute('transform', `translate(${x} ${y}) scale(${k})${ang?` rotate(${ang})`:''}`); });
    svg.querySelectorAll('.rl-minor').forEach(el => el.style.display = k > 3.2 ? 'none' : '');
    const osm = wrap.querySelector('.osm'); if (osm){ osm.style.top = (top + 4) + 'px'; osm.style.right = (right + 6) + 'px'; }
  });
}
addEventListener('resize', fitMaps);
function bindCarousel(car){
  let t; car.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
    const cards = [...car.querySelectorAll('.card')]; if (!cards.length) return; const mid = car.scrollLeft + car.clientWidth/2;
    const c = cards.reduce((b,c) => Math.abs(c.offsetLeft + c.offsetWidth/2 - mid) < Math.abs(b.offsetLeft + b.offsetWidth/2 - mid) ? c : b, cards[0]);
    const id = c.dataset.card; if (id && id !== S.selPin){ S.selPin = id; const wrap = app.querySelector('#mapview .mapwrap'); wrap.innerHTML = mapSVG({places:results(), sel:id}); cards.forEach(x => x.classList.toggle('sel', x === c)); fitMaps(); }
  }, 140); });
}
function bindGrab(){
  const g = document.getElementById('grab'); if (!g) return;
  let y0 = null;
  g.addEventListener('pointerdown', e => { y0 = e.clientY; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointerup', e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null;
    const next = Math.abs(dy) < 8 ? (S.sheetState === 'list' ? 'map' : 'list') : (dy < 0 ? 'list' : 'map');
    if (next !== S.sheetState){ S.sheetState = next; log(dy<0||Math.abs(dy)<8&&next==='list'?'上拉清單':'下拉地圖'); render(); } });
  g.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' '){ e.preventDefault(); S.sheetState = S.sheetState==='list'?'map':'list'; render(); } });
}
function go(screen, extra={}){
  snackUndo = null; clearTimeout(snackTimer);
  S.history.push({screen:S.screen, detailId:S.detailId, tab:S.tab, dtab:S.dtab, folderIdx:S.folderIdx});
  Object.assign(S, extra); S.screen = screen; S.sheet = null; S.dd = null; S.drawer = false;
  log('前往畫面', screen + (S.detailId && (screen==='detail'||screen==='nav') ? ':' + placeById(S.detailId).name : ''));
  render();
}
function back(){
  const h = S.history.pop();
  if (!h) S.screen = 'home'; else Object.assign(S, h);
  S.sheet = null; S.navStep = -1; S.dd = null; log('返回', S.screen); render(true);
}
let loadT;
function refresh(){
  S.loading = true; render(true);
  clearTimeout(loadT); loadT = setTimeout(() => { S.loading = false; render(true); }, 420);
}
function setFilters(f, why){
  S.filters = normF(f); S.cmpOut = [];
  S.lastKeys = Object.keys(FD).filter(k => isSet(S.filters,k));
  S.scene = (SCENES.find(sc => sameF(sc.f, S.filters))||{}).k || null;
  saveLast(); log(why, `${summary(S.filters)||'無條件'}｜結果 ${results().length} 間`); refresh();
}
function cmpToggle(id){
  if (S.cmp.includes(id)){ S.cmp = S.cmp.filter(x=>x!==id); log('移出比較', placeById(id).name); render(true); return; }
  S.cmp = [...S.cmp, id]; log('加入比較', `${placeById(id).name}｜共 ${S.cmp.length} 間`); render(true); toast(`比較 +1（已選 ${S.cmp.length} 間）要來看看這幾間有什麼不同嗎？`);
}

/* ---------- events ---------- */
app.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t || !app.contains(t) || t.disabled) return;
  const a = t.dataset.a, id = t.dataset.id, v = t.dataset.v, k = t.dataset.k;
  const num = x => (x === '' || x === undefined) ? null : (isNaN(+x) ? x : +x);
  switch(a){
    case 'drawer': S.drawer = true; log('開啟抽屜'); render(true); break;
    case 'drawerclose': S.drawer = false; render(true); break;
    case 'go': go(v); break;
    case 'search': S.query=''; go('search'); break;
    case 'dd': S.dd = S.dd === k ? null : k; S.tdraft = (k === 'time' && S.dd && S.filters.time && S.filters.time !== 'now') ? tParse(S.filters.time) : null; log('開啟條件選單', FD[k].label); render(true); break;
    case 'savedd': S.dd = S.dd === 'saved' ? null : 'saved'; log('開啟常用條件'); render(true); break;
    case 'tcustom': S.tdraft = S.tdraft || tParse(S.filters.time) || {d:0, from:Math.ceil((NOW_MIN+30)/30)*30, to:Math.ceil((NOW_MIN+30)/30)*30 + 120}; render(true); break;
    case 'tday': S.tdraft.d = +v; render(true); break;
    case 'tapply': { const td = S.tdraft; if (td.to <= td.from){ toast('結束時間要晚於開始時間喔', false); break; }
      const f = clone(S.filters); f.time = `d${td.d}-${td.from}-${td.to}`; S.dd = null; S.tdraft = null; setFilters(f, '設定條件：想去的時段'); break; }
    case 'navto': S.detailId = id; addSeen(id); S.navStep = -1; log('比較頁直接導航', placeById(id).name); go('nav'); break;
    case 'sharep': S.sheet = {type:'share', ids:[id]}; log('開啟分享', placeById(id).name); render(true); break;
    case 'ddclose': S.dd = null; S.tdraft = null; render(true); break;
    case 'ddopt': { const val = num(v), k2 = S.dd, F = FD[k2]; const f = clone(S.filters);
      if (F.multi){ if (f[k2].includes(val)) f[k2] = f[k2].filter(x=>x!==val); else { f[k2] = [...f[k2], val]; if (k2 === 'env') f.env = val === 'quiet' ? ['quiet'] : f.env.filter(x => x !== 'quiet'); } }
      else { f[k2] = f[k2] === val ? null : val; S.dd = null; S.tdraft = null; }
      setFilters(f, '設定條件：' + F.label); break; }
    case 'qtoggle': { const f = clone(S.filters); const val = num(v);
      if (FD[k].multi) f[k] = f[k].includes(val) ? f[k].filter(x=>x!==val) : [...f[k], val]; else f[k] = f[k] === val ? null : val;
      setFilters(f, '切換常用條件'); break; }
    case 'clearall': setFilters(blank(), '清除全部條件'); break;
    case 'undo': { const f = clone(S.filters); const kk = S.lastKeys.pop(); if (kk) f[kk] = FD[kk].multi ? [] : null; setFilters(f, '取消最後一個條件'); break; }
    case 'savef': { const name = summary(S.filters); if (!S.saved.some(x => x.name === name)){ S.saved = [...S.saved, {name, f:clone(S.filters)}]; store.set('sm3-saved', S.saved); } log('存成常用篩選', name); render(true); toast('儲存成功！之後從條件列最前面的「常用」就能一鍵套用～'); break; }
    case 'sheetclose': if (S.sheet && S.sheet.type==='onboard') break; log('關閉面板', S.sheet && S.sheet.type); S.sheet = null; render(true); break;
    case 'scene': { const sc = SCENES.find(x=>x.k===v); setFilters(sc.f, '選擇情境：' + sc.t); break; }
    case 'uselast': setFilters(S.last.filters, '接續上次條件'); break;
    case 'usesaved': S.dd = null; setFilters(S.saved[+t.dataset.i].f, '套用常用篩選'); break;
    case 'sortdd': S.dd = S.dd==='sort' ? null : 'sort'; render(true); break;
    case 'sort': S.sortKey = v; S.dd = null; log('排序', v); render(true); break;
    case 'view': S.view = v; S.dd = null; log('切換顯示方式', {map:'地圖',list:'清單',compare:'比較'}[v]); render(); break;
    case 'pin': S.selPin = id; log('點選地圖標記', placeById(id).name); render(true); break;
    case 'cmptoggle': cmpToggle(id); break;
    case 'cmpremove': { const nm = placeById(id).name;
      if (S.cmp.length){ const i = S.cmp.indexOf(id); S.cmp = S.cmp.filter(x=>x!==id); log('比較表移除', nm); render(true); snack(`已移除「${nm}」`, () => { S.cmp.splice(i, 0, id); }); }
      else { S.cmpOut = [...S.cmpOut, id]; log('比較表移除', nm); render(true); snack(`已移除「${nm}」`, () => { S.cmpOut = S.cmpOut.filter(x=>x!==id); }); }
      break; }
    case 'undo1': { const u = snackUndo; snackUndo = null; clearTimeout(snackTimer); const el = app.querySelector('.snack'); if (el) el.remove(); if (u){ u(); log('復原移除'); render(true); } break; }
    case 'cmprestore': S.cmpOut = []; log('比較表全部加回'); render(true); break;
    case 'cmpadd': if (S.cmp.length){ S.cmp = [...S.cmp, id]; } else S.cmpOut = S.cmpOut.filter(x=>x!==id); if (!cmpIds().includes(id)) S.cmp = [...S.cmp, id]; log('鄰近推薦加入比較', placeById(id).name); render(true); break;
    case 'cmplist': S.sheet = {type:'cmplist'}; log('查看已選清單'); render(true); break;
    case 'cmpunsel': { const nm = placeById(id).name, i = S.cmp.indexOf(id); S.cmp = S.cmp.filter(x=>x!==id); log('已選清單移除', nm); if (!S.cmp.length) S.sheet = null; render(true);
      snack(`已從比較清單移除「${nm}」`, () => { S.cmp.splice(i, 0, id); }); break; }
    case 'cmpclearsel': S.cmp = []; S.cmpOut = []; S.sheet = null; log('清空已選清單'); render(true); break;
    case 'cmpgo': S.sheet = null; S.view = 'compare'; log('切換顯示方式', '比較'); render(); break;
    case 'rowup': { const rows = S.cmpRows || ROWS.map(r=>r[0]); S.cmpRows = [v, ...rows.filter(x=>x!==v)]; log('比較項目移到最上', v); render(true); break; }
    case 'sharecmp': { const ids = cmpIds(); if (ids.length){ S.sheet = {type:'share', ids}; log('開啟分享', `${ids.length} 間`); render(true); } break; }
    case 'share1': S.sheet = {type:'share', ids:[S.detailId]}; log('開啟分享', placeById(S.detailId).name); render(true); break;
    case 'shareto': log('完成分享', `${v}｜${S.sheet.ids.length} 間`); S.sheet = null; render(true); toast(v==='複製連結' ? '已複製連結，可以貼給同伴囉！' : `已分享到 ${v}！等等同伴的回覆吧～`); break;
    case 'detail': { if (S.screen === 'home') addRecord(); S.detailId = id; S.dtab = 'equip'; S.navStep = -1; addSeen(id); go('detail'); break; }
    case 'dtab': S.dtab = v; log('詳情分頁', t.textContent); render(true); break;
    case 'jumpalts': { const el = document.getElementById('alts'); if (el) el.scrollIntoView({block:'start', behavior:'smooth'}); log('看客滿備案'); break; }
    case 'back': back(); break;
    case 'favq': { const fi = favFolderOf(id); if (fi >= 0){ S.folders[fi].ids = S.folders[fi].ids.filter(x=>x!==id); store.set('sm3-folders', S.folders); log('取消收藏', placeById(id).name); render(true); toast('已取消收藏', false); } else { S.sheet = {type:'favpick', id}; render(true); } break; }
    case 'favto': { const f = S.folders[+t.dataset.i]; f.ids.push(S.sheet.id); store.set('sm3-folders', S.folders); log('收藏', `${placeById(S.sheet.id).name}→${f.name}`); S.sheet = null; render(true); toast('收藏成功！這個好地方已經幫你收好啦，下次想來隨時都能找到！'); break; }
    case 'favnew': { const nm = (document.getElementById('newfolder').value || '').trim(); if (!nm){ document.getElementById('newfolder').focus(); break; } S.folders.push({name:nm, ids:[S.sheet.id], notes:{}}); store.set('sm3-folders', S.folders); log('建立分類並收藏', nm); S.sheet = null; render(true); toast('收藏成功！這個好地方已經幫你收好啦，下次想來隨時都能找到！'); break; }
    case 'newfolder': S.sheet = {type:'newfolder'}; render(true); break;
    case 'foldercreate': { const nm = (document.getElementById('newfolder').value || '').trim(); if (!nm) break; S.folders.push({name:nm, ids:[], notes:{}}); store.set('sm3-folders', S.folders); log('建立分類', nm); S.sheet = null; render(true); break; }
    case 'openfolder': go('folder', {folderIdx:+t.dataset.i}); break;
    case 'unfav': { const f = S.folders[S.folderIdx]; f.ids = f.ids.filter(x=>x!==id); store.set('sm3-folders', S.folders); log('取消收藏', placeById(id).name); render(true); break; }
    case 'reserve': S.sheet = {type:'reserve'}; log('開啟訂位'); render(true); break;
    case 'ext': log('開啟外部 App', v); S.sheet = null; render(true); toast(`（原型）這裡會開啟外部 App：${v}`, false); break;
    case 'report': S.sheet = {type:'report', kind:null, item:null, picks:[]}; log('開啟回報'); render(true); break;
    case 'rptkind': S.sheet.kind = v; S.sheet.item = null; render(true); break;
    case 'rptitem': S.sheet.item = v; render(true); break;
    case 'rptpick': S.sheet.picks = S.sheet.picks.includes(v) ? S.sheet.picks.filter(x=>x!==v) : [...S.sheet.picks, v]; render(true); break;
    case 'rptsend': { const sh = S.sheet, raw = rawById(S.detailId);
      if (sh.kind === 'wrong') raw.pending[sh.item] = '你剛剛回報這一項與現場不符，我們會確認';
      if (sh.kind === 'closed') raw.pending.other = `你剛剛回報「${sh.item}」，我們會確認`;
      if (sh.kind === 'exp'){ raw.updated = '剛剛'; }
      log('送出回報', `${sh.kind}｜${sh.item || sh.picks.join('、')}`); S.sheet = null; render(true);
      toast('回報已送出！你的回饋我們收到啦！謝謝你幫助覓寶讓場所資訊更完整！'); break; }
    case 'nav': S.navStep = -1; go('nav'); break;
    case 'navstart': S.navStep = 0; log('開始導航', placeById(S.detailId).name); render(); break;
    case 'navnext': S.navStep++; log('導航下一步', S.navStep+1); render(true); break;
    case 'navend': { const r = routeFor(placeById(S.detailId)); if (S.navStep >= r.steps.length-1){ S.visited = S.detailId; S.fbPick = []; } log('結束導航', S.navStep >= r.steps.length-1 ? '已抵達' : '中途結束'); S.navStep = -1; back(); break; }
    case 'navexit': S.navStep = -1; back(); break;
    case 'fbpick': S.fbPick = S.fbPick.includes(v) ? S.fbPick.filter(x=>x!==v) : [...S.fbPick, v]; render(true); break;
    case 'fblater': log('回饋：稍後再說'); S.fbDone.push(S.visited); render(true); break;
    case 'fbsend': { const q = rawById(S.visited); q.updated = '剛剛'; q.source = '使用者回饋'; log('送出使用回饋', S.fbPick.join('、')); S.fbDone.push(S.visited); render(true); toast('謝謝你，已收到！這間店的資訊已經更新，能幫到下一位使用者。'); break; }
    case 'pickloc': { const s = SUGGEST[+t.dataset.i]; S.area = s.area; S.cmp = []; S.selPin = null; S.history = []; S.screen = 'home'; S.tab = 'home'; S.view = 'list'; S.cmpOut = [];
      if (s.area === 'gongguan') AREAS.gongguan.label = s.name; else S.locOK = true;
      log('選擇搜尋地點', s.name); refresh(); break; }
    case 'backhere': S.area = 'here'; S.cmp = []; S.selPin = null; log('回到目前位置'); refresh(); break;
    case 'locallow': case 'onboardok': S.locOK = true; S.onboarded = true; store.set('sm3-onboarded', true); S.sheet = null; log('允許定位'); refresh(); break;
    case 'onboardmanual': S.onboarded = true; store.set('sm3-onboarded', true); S.sheet = null; log('選擇手動輸入地點'); go('search'); break;
    case 'toggleloc': S.locOK = !S.locOK; log('設定定位', S.locOK); render(true); break;
    case 'tab': S.tab = v; S.screen = 'home'; S.history = []; S.dd = null; log('底部 Tab', v); render(); break;
    case 'rtab': S.rtab = v; render(true); break;
    case 'userecord': { const r = S.records.search[+t.dataset.i]; S.area = r.area; if (r.area==='here') S.locOK = true; S.screen = 'home'; S.tab = 'home'; S.history = []; S.view = 'list'; S.cmp = []; S.cmpOut = []; log('套用搜尋紀錄', r.name); setFilters(r.filters, '紀錄套用條件'); break; }
    case 'delrecord': S.records.search.splice(+t.dataset.i,1); store.set('sm3-records', S.records); log('刪除搜尋紀錄'); render(true); break;
    case 'delseen': S.records.seen.splice(+t.dataset.i,1); store.set('sm3-records', S.records); log('刪除看過的店家'); render(true); break;
  }
});
app.addEventListener('input', e => {
  if (e.target.id === 'q'){ S.query = e.target.value; const pos = e.target.selectionStart; render(); const q = document.getElementById('q'); q.setSelectionRange(pos,pos); }
  if (S.sheet && e.target.id === 'rpttext') S.sheet.text = e.target.value;
  if (S.sheet && e.target.id === 'rptnote') S.sheet.note = e.target.value;
  if (e.target.dataset && e.target.dataset.note){ S.folders[S.folderIdx].notes[e.target.dataset.note] = e.target.value; store.set('sm3-folders', S.folders); }
});
app.addEventListener('change', e => { if (S.tdraft && (e.target.id === 'tfrom' || e.target.id === 'tto')) S.tdraft[e.target.id === 'tfrom' ? 'from' : 'to'] = +e.target.value; if (e.target.id === 'q') log('輸入搜尋', e.target.value); if (e.target.dataset && e.target.dataset.note) log('寫收藏心得', e.target.value); });
app.addEventListener('keydown', e => {
  if (e.target.id === 'q' && e.key === 'Enter'){ log('按下搜尋', S.query); const first = app.querySelector('[data-a="pickloc"]'); if (first) first.click(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')){ e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape'){ if (S.sheet && S.sheet.type !== 'onboard'){ S.sheet = null; render(true); } else if (S.dd){ S.dd = null; render(true); } else if (S.drawer){ S.drawer = false; render(true); } }
  if (e.key === '`' || (e.altKey && e.key.toLowerCase() === 't')) toggleTP();
});

/* ---------- test panel (moderator) ---------- */
let taps = 0, tapT; app.addEventListener('click', e => { if (!e.target.closest('.drawer .who')) return; taps++; clearTimeout(tapT); tapT = setTimeout(()=>taps=0, 1200); if (taps >= 5){ taps = 0; S.drawer = false; render(true); toggleTP(); } });
let tpOpen = false;
const TASKS = [
  {id:'用例1',title:'用條件找到符合的店家',say:'你現在在政大附近，想找一間「有插座、有 Wi-Fi、可以不限時待著」的地方讀書。請用 App 找出所有符合的店家，並用你習慣的方式瀏覽結果。',preset:()=>{}},
  {id:'用例2',title:'比較後選一家並導航',say:'從剛剛的結果裡，比較這幾間店，選一間你最想去的，然後讓 App 帶你走過去。',preset:()=>{ S.filters = {...blank(), equip:['outlet','wifi'], limit:'none'}; S.lastKeys = ['equip','limit']; }},
  {id:'用例3',title:'預先規劃並分享給同伴',say:'明天下午 2 點你要和兩位同學在「公館捷運站」附近討論報告。請先搜尋公館，找出適合 3 個人邊討論邊工作的地方，比較幾個候選，分享給同學。',preset:()=>{}},
  {id:'延伸',title:'從紀錄重新套用並回報（作業四情境 C）',say:'你上週搜尋過「圖書館備考」。請找回那次的搜尋結果，進入其中一間，假設你發現營業時間不對，請回報給 SpaceMate。',preset:()=>{}}
];
function toggleTP(){ tpOpen = !tpOpen; renderTP(); if (tpOpen) log('開啟測試面板'); }
function fmt(ms){ const s = Math.floor(ms/1000); return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
let tick;
function renderTP(){
  const el = document.getElementById('tp');
  if (!tpOpen){ el.innerHTML = ''; return; }
  const last = T.log.slice(-40).map(l => `${l.at} [${l.task}] ${l.t?l.t+'s ':''}${l.action}${l.detail?'：'+l.detail:''}`).join('\n');
  el.innerHTML = `<div class="tp" role="dialog" aria-label="測試面板"><header><b>測試面板（受試者看不到）</b><button class="btn small" style="margin-left:auto" id="tpx">關閉</button></header><div class="tpb">
    <div><div class="timer" id="tptimer">${T.running?fmt(Date.now()-T.start):'00:00'}</div><div class="meta">${T.task?`目前：${T.task}${T.running?'（計時中）':''}`:'尚未開始任務'}</div></div>
    ${TASKS.map((tk,i) => `<div class="task ${T.task===tk.id?'cur':''}"><b>${tk.id}・${tk.title}</b><p>口述：「${tk.say}」</p><div class="row2"><button class="btn small" data-tp="start" data-i="${i}">重設並開始</button></div></div>`).join('')}
    <div class="row2"><button class="btn small" data-tp="done">完成任務</button><button class="btn small" data-tp="fail">放棄／失敗</button><button class="btn small" data-tp="reset">只重設原型</button><button class="btn small" data-tp="first">從首次開啟重設</button></div>
    <div><b>操作紀錄</b>（共 ${T.log.length} 筆，存在這台裝置的瀏覽器）<div class="log" id="tplog">${esc(last)||'（還沒有紀錄）'}</div></div>
    <div class="row2"><button class="btn small" data-tp="copy">複製全部紀錄（CSV）</button><button class="btn small" data-tp="clear">清空紀錄</button></div>
    <textarea id="tpcsv" readonly hidden aria-label="CSV 紀錄"></textarea>
    <div class="meta">開啟方式：打開左上角選單後，連點最上方的「訪客」區塊 5 下，或按鍵盤 \` 鍵，或網址加 #test。店家與資料皆為測試用虛構內容，時間固定為${NOW_LABEL}。「重設並開始」會清掉上次條件、常用篩選、收藏與紀錄，並略過首次開啟的定位說明。</div>
  </div></div>`;
  const lg = document.getElementById('tplog'); lg.scrollTop = lg.scrollHeight;
  clearInterval(tick); if (T.running) tick = setInterval(() => { const t = document.getElementById('tptimer'); if (t) t.textContent = fmt(Date.now()-T.start); }, 500);
}
function hardReset(onboarded){ KEYS.forEach(k => store.del(k)); if (onboarded) store.set('sm3-onboarded', true); reset(); }
document.getElementById('tp').addEventListener('click', e => {
  if (e.target.id === 'tpx'){ toggleTP(); return; }
  const b = e.target.closest('[data-tp]'); if (!b) return;
  const a = b.dataset.tp;
  if (a === 'start'){ const tk = TASKS[+b.dataset.i]; hardReset(true); tk.preset(); T.task = tk.id; T.start = Date.now(); T.running = true; log('任務開始', tk.title); render(); tpOpen = false; renderTP(); }
  if (a === 'done' || a === 'fail'){ if (T.running){ log(a==='done'?'任務完成':'任務失敗', `耗時 ${((Date.now()-T.start)/1000).toFixed(1)} 秒`); T.running = false; } renderTP(); }
  if (a === 'reset'){ hardReset(true); log('重設原型'); render(); renderTP(); }
  if (a === 'first'){ hardReset(false); log('從首次開啟重設'); render(); renderTP(); }
  if (a === 'clear'){ T.log = []; try{ localStorage.removeItem('sm-proto-log'); }catch(e){} renderTP(); }
  if (a === 'copy'){
    const rows = [['時間','任務','任務秒數','畫面','動作','細節'], ...T.log.map(l => [l.at,l.task,l.t,l.screen,l.action,l.detail])];
    const csv = rows.map(r => r.map(x => `"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n');
    const ta = document.getElementById('tpcsv'); ta.hidden = false; ta.value = csv; ta.select();
    if (navigator.clipboard) navigator.clipboard.writeText(csv).then(() => { b.textContent = '已複製'; }).catch(() => { b.textContent = '請手動複製下方文字'; });
    else b.textContent = '請手動複製下方文字';
  }
});
reset();
if (location.hash === '#test') tpOpen = true;
addEventListener('hashchange', () => { if (location.hash === '#test' && !tpOpen) toggleTP(); });
render(); renderTP();
}
}
