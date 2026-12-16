/* SpaceMate 地圖：MapLibre GL JS ＋ OpenFreeMap 圖磚（免費、不需 API key），套用品牌色。
   只建立一個地圖實體，畫面重繪時把它搬到新的位置，避免每次重建。 */
{
const CFG = window.SPACEMATE_CONFIG || {};
const STYLE_URL = CFG.STYLE_URL || 'https://tiles.openfreemap.org/styles/positron';
const B = CFG.BOUNDS || {south:24.67, west:121.28, north:25.30, east:122.01};
const FALLBACK_STYLE = {version:8, sources:{}, layers:[{id:'bg', type:'background', paint:{'background-color':'#EEF1FA'}}]};
const C = {bg:'#EEF1FA', water:'#C9D6FB', waterLine:'#A5BAF7', green:'#E3E9F5', bldg:'#E2E6F3', road:'#FFFFFF', casing:'#D3D9EE', major:'#A5BAF7', rail:'#C3CBEA', text:'#5B6286'};

let map = null, box = null, ready = false, failed = false, markers = [], cur = null, pending = null, styleOK = false;
let live = null, follow = false, onUser = null, lastFit = null, meMarker = null;
/* 即時位置跟出發點重疊時（剛出發），只顯示即時位置的藍點 */
function syncMe(){ if (!meMarker) return; let hide = false;
  if (live){ const a = live.getLngLat(), b = meMarker.getLngLat(); hide = Math.abs(a.lat - b.lat) < 0.0003 && Math.abs(a.lng - b.lng) < 0.0003; }
  meMarker.getElement().style.visibility = hide ? 'hidden' : ''; }
const hasGL = () => { try { const c = document.createElement('canvas'); return !!(window.maplibregl && (c.getContext('webgl2') || c.getContext('webgl'))); } catch(e){ return false; } };

function brand(){
  const st = map.getStyle(); if (!st) return;
  const set = (id,k,v) => { try { map.setPaintProperty(id,k,v); } catch(e){} };
  for (const l of st.layers){ const id = l.id, t = l.type;
    if (t === 'background') set(id,'background-color',C.bg);
    else if (/water/.test(id)) { if (t === 'fill') set(id,'fill-color',C.water); else if (t === 'line') set(id,'line-color',C.waterLine); }
    else if (t === 'fill' && /building/.test(id)) { set(id,'fill-color',C.bldg); set(id,'fill-outline-color',C.casing); }
    else if (t === 'fill' && /park|wood|grass|landcover|landuse|cemetery|pitch|green/.test(id)) set(id,'fill-color',C.green);
    else if (t === 'line' && /rail|transit/.test(id)) set(id,'line-color',C.rail);
    else if (t === 'line' && /road|highway|street|bridge|tunnel|path|motorway|trunk|primary|secondary|tertiary|minor|service/.test(id))
      set(id,'line-color', /casing|outline/.test(id) ? (/motorway|trunk|primary|major/.test(id) ? C.major : C.casing) : C.road);
    else if (t === 'symbol'){
      if (/poi/.test(id)) { try { map.setLayoutProperty(id,'visibility','none'); } catch(e){} }
      else { set(id,'text-color',C.text); set(id,'text-halo-color',C.bg);
        if (l.layout && l.layout['text-field']) { try { map.setLayoutProperty(id,'text-field',['coalesce',['get','name:zh-Hant'],['get','name:zh'],['get','name']]); } catch(e){} } }
    }
  }
}
function ensure(){
  if (map || failed) return;
  box = document.createElement('div'); box.className = 'mlmap';
  if (!hasGL()){ failed = true; return; }
  try {
    map = new maplibregl.Map({container:box, style:STYLE_URL, center:[121.5761,24.9869], zoom:15, attributionControl:{compact:true},
      maxBounds:[[B.west-0.05,B.south-0.05],[B.east+0.05,B.north+0.05]], localIdeographFontFamily:'"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif',
      dragRotate:false, pitchWithRotate:false, cooperativeGestures:false});
    map.touchZoomRotate.disableRotation();
    map.on('style.load', () => { brand(); addRoute(); ready = true; styleOK = map.getStyle().layers.length > 1; if (pending){ const p = pending; pending = null; apply(p); } });
    map.on('dragstart', e => { if (e.originalEvent && onUser) onUser(); });
    map.on('dataloading', () => box.classList.add('loading')); map.on('idle', () => box.classList.remove('loading'));
    map.on('error', e => { if (!ready && !map._smFallback){ map._smFallback = true; map.setStyle(FALLBACK_STYLE); box.classList.add('offline'); offlineNote(); } });
  } catch(e){ failed = true; map = null; }
}
function offlineNote(){
  if (box.querySelector('.mapoff')) return;
  const d = document.createElement('div'); d.className = 'mapoff';
  d.innerHTML = `<span class="mibo">${window.Mibo ? Mibo.head({face:'calm', size:30}) : ''}</span><span>地圖底圖暫時無法載入，先顯示店家的相對位置。請確認網路後重新整理。</span>`;
  box.appendChild(d);
}
function addRoute(){
  if (map.getSource('route')) return;
  map.addSource('route', {type:'geojson', data:{type:'FeatureCollection', features:[]}});
  map.addLayer({id:'route-base', type:'line', source:'route', paint:{'line-color':'#39457A','line-width':6}, layout:{'line-cap':'round','line-join':'round'}});
  map.addLayer({id:'route-dash', type:'line', source:'route', paint:{'line-color':'#F6D881','line-width':2,'line-dasharray':[0.5,2.5]}, layout:{'line-cap':'round','line-join':'round'}});
}
const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function pinEl(p, i, o){
  const sel = o.sel === p.id, el = document.createElement('button');
  el.className = 'mpin' + (sel ? ' sel' : '') + (o.dest ? ' dest' : '');
  el.dataset.a = 'pin'; el.dataset.id = p.id; el.setAttribute('aria-label', p.name);
  el.innerHTML = `<i><span>${o.dest ? '' : i+1}</span></i>${sel || o.dest ? `<b>${esc(p.name)}</b>` : ''}`;
  return el;
}
function apply(o){
  const prev = cur, keep = !!(o.viewKey && prev && prev.viewKey === o.viewKey);
  cur = o;
  markers.forEach(m => m.remove()); markers = [];
  const me = document.createElement('div'); me.className = 'mme'; me.innerHTML = `<i></i><b>${esc(o.meLabel || '你在這裡')}</b>`;
  markers.push(new maplibregl.Marker({element:me}).setLngLat([o.center[1], o.center[0]]).addTo(map));
  me.setAttribute('aria-label', o.meLabel || '你在這裡'); me.removeAttribute('title');
  meMarker = markers[0]; syncMe();
  const list = (o.places || []).slice(0, 60);
  list.forEach((p,i) => { const el = pinEl(p,i,o); markers.push(new maplibregl.Marker({element:el, anchor:'bottom'}).setLngLat([p.lng,p.lat]).addTo(map)); el.setAttribute('aria-label', p.name); el.removeAttribute('title'); });
  const src = map.getSource('route');
  if (src) src.setData({type:'FeatureCollection', features: o.route ? [{type:'Feature', geometry:{type:'LineString', coordinates:o.route}, properties:{}}] : []});
  const pts = [[o.center[1],o.center[0]], ...(o.dest || o.fitAll ? list : list.slice(0, 6)).map(p => [p.lng,p.lat]), ...(o.route || [])];
  if (o.sel && !o.dest){ const s = list.find(p => p.id === o.sel); if (s) pts.push([s.lng,s.lat]); }
  const bb = pts.reduce((b,[x,y]) => [Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)], [180,90,-180,-90]);
  const pad = o.pad || {top:60, bottom:60, left:40, right:40};
  lastFit = {bb, pad, n:pts.length, c:pts[0]};
  const pf = prev && prev.focus, nf = o.focus, moved = nf && (!keep || !pf || pf[0] !== nf[0] || pf[1] !== nf[1]);
  if (follow && live && o.viewKey) { if (!keep) map.jumpTo({center:live.getLngLat(), zoom:17, padding:pad}); return; }
  if (moved){ map.easeTo({center:nf, zoom:Math.max(map.getZoom(), 17), padding:pad, duration: keep ? 500 : 0}); return; }
  if (keep) return;   // 同一條導航路線：保留使用者自己拖曳、縮放後的畫面
  fitAll(0);
}
function fitAll(duration){
  if (!lastFit) return; const {bb, pad, n, c} = lastFit;
  if (n > 1) map.fitBounds([[bb[0],bb[1]],[bb[2],bb[3]]], {padding:pad, maxZoom:17, duration});
  else map.jumpTo({center:c, zoom:16});
}
function setLive(pos){
  if (!map) return;
  if (!pos){ if (live){ live.remove(); live = null; } syncMe(); return; }
  if (!live){ const el = document.createElement('div'); el.className = 'mlive'; el.setAttribute('aria-label', '你目前的位置'); el.innerHTML = '<i></i><b>你在這裡</b>';
    live = new maplibregl.Marker({element:el}).setLngLat([pos.lng, pos.lat]).addTo(map); }
  else live.setLngLat([pos.lng, pos.lat]);
  live.getElement().classList.toggle('rough', (pos.acc || 0) > 60); syncMe();
  if (follow) map.easeTo({center:[pos.lng, pos.lat], duration:600, padding:(cur && cur.pad) || undefined});
}
function fallbackSVG(host, o){
  const list = (o.places || []).slice(0, 60), c = o.center;
  const xy = p => [(p.lng - c[1]) * 101000, -(p.lat - c[0]) * 111000];
  const all = [[0,0], ...list.map(xy)]; const xs = all.map(v=>v[0]), ys = all.map(v=>v[1]);
  const pad = 80, x0 = Math.min(...xs)-pad, y0 = Math.min(...ys)-pad, w = Math.max(...xs)-x0+pad, h = Math.max(...ys)-y0+pad;
  host.innerHTML = `<svg class="map" viewBox="${x0} ${y0} ${Math.max(w,200)} ${Math.max(h,200)}" preserveAspectRatio="xMidYMid meet"><rect x="-1e5" y="-1e5" width="2e5" height="2e5" fill="#EEF1FA"/>
    <circle r="12" fill="#596DBD"/>${list.map((p,i) => { const [x,y] = xy(p); return `<g data-a="pin" data-id="${p.id}"><circle cx="${x}" cy="${y}" r="${o.sel===p.id?16:12}" fill="${o.sel===p.id?'#39457A':'#596DBD'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+4}" font-size="12" text-anchor="middle" fill="#fff">${o.dest?'':i+1}</text></g>`; }).join('')}</svg>
    <div class="mapoff"><span class="mibo">${window.Mibo ? Mibo.head({face:'calm', size:30}) : ''}</span><span>這台裝置無法顯示互動地圖，先顯示店家的相對位置。</span></div>`;
}
window.MapView = {
  get map(){ return map; },
  mount(host, o){
    ensure();
    if (failed || !map){ fallbackSVG(host, o); return; }
    if (box.parentNode !== host) host.appendChild(box);
    map.resize();
    if (!ready) pending = o; else apply(o);
  },
  select(id){
    if (!map || !cur) return; cur = {...cur, sel:id};
    for (const m of markers){ const el = m.getElement(); if (!el.dataset || !el.dataset.id) continue;
      const on = el.dataset.id === id; el.classList.toggle('sel', on);
      const b = el.querySelector('b'); if (on && !b){ el.insertAdjacentHTML('beforeend', `<b>${esc(el.getAttribute('aria-label'))}</b>`); } else if (!on && b && !cur.dest) b.remove();
      if (on){ el.parentNode && el.parentNode.appendChild(el); map.easeTo({center:m.getLngLat(), duration:300}); } }
  },
  get online(){ return !!map && styleOK; },
  live: setLive,
  get hasLive(){ return !!live; },
  set follow(v){ follow = !!v; if (follow && live && map) map.easeTo({center:live.getLngLat(), zoom:Math.max(map.getZoom(), 17), duration:500, padding:(cur && cur.pad) || undefined}); },
  get follow(){ return follow; },
  set onUser(fn){ onUser = fn; },
  zoom(d){ if (map) map.easeTo({zoom:map.getZoom() + d, duration:250}); },
  overview(){ if (map) fitAll(500); }
};
}
