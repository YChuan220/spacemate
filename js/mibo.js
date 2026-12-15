/* 覓寶 Mibo 角色模型（SVG）
   依 SpaceMate 品牌提案：白色圓潤機器人精靈、深色面罩與青色發光眼、海軍藍耳朵與黃色星芒、
   頭頂定位標誌與光環、海軍藍背包與星星吊飾、手持地圖、環繞光軌、黃色閃光線。
   用法：Mibo.svg({face, pose, size, anim, label})、Mibo.head({face, size}) */
{
let uid = 0;
const C = {navy:'#39457A', navy2:'#2C3765', mid:'#596DBD', sky:'#A5BAF7', pale:'#E8ECF8', cream:'#F6D881', gold:'#F2C94C', visor:'#1C2240', eye:'#5EE6FF', cheek:'#FF8FB1', white:'#FFFFFF'};
const star = (x, y, r, fill, op = 1) => `<path d="M${x} ${y-r} Q${x+r*.18} ${y-r*.18} ${x+r} ${y} Q${x+r*.18} ${y+r*.18} ${x} ${y+r} Q${x-r*.18} ${y+r*.18} ${x-r} ${y} Q${x-r*.18} ${y-r*.18} ${x} ${y-r}Z" fill="${fill}" opacity="${op}"/>`;
const glow = d => `<path d="${d}" fill="none" stroke="${C.eye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".22"/><path d="${d}" fill="none" stroke="${C.eye}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx+3}" ry="${ry+3}" fill="${C.eye}" opacity=".22"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.eye}"/>`;
const cheeks = `<ellipse cx="68" cy="95" rx="7" ry="4" fill="${C.cheek}" opacity=".55"/><ellipse cx="132" cy="95" rx="7" ry="4" fill="${C.cheek}" opacity=".55"/>`;

/* 表情：眼睛中心 (82,82)、(118,82) */
const FACES = {
  happy:   () => glow('M72 86 Q82 72 92 86') + glow('M108 86 Q118 72 128 86') + cheeks,
  smile:   () => dot(82,81,5.5,7.5) + dot(118,81,5.5,7.5) + glow('M95 97 Q100 101 105 97') + cheeks,
  focus:   () => glow('M72 74 L90 79') + glow('M128 74 L110 79') + dot(82,87,5,5.5) + dot(118,87,5,5.5),
  think:   () => glow('M72 85 Q82 75 92 85') + dot(118,82,4.5,5) + glow('M96 98 L105 97'),
  confused:() => dot(82,82,4,4) + dot(118,82,4,4) + glow('M90 99 Q95 94 100 99 Q105 104 110 99'),
  sorry:   () => glow('M72 78 Q82 89 92 78') + glow('M108 78 Q118 89 128 78') + `<ellipse cx="136" cy="68" rx="3" ry="4.5" fill="${C.sky}"/>`,
  star:    () => star(82,82,10,C.eye) + star(118,82,10,C.eye) + cheeks,
  wink:    () => glow('M72 86 Q82 72 92 86') + glow('M112 74 L124 81 L112 88') + cheeks,
  calm:    () => dot(82,83,7,3.5) + dot(118,83,7,3.5),
  sleep:   () => glow('M74 84 L90 84') + glow('M110 84 L126 84')
};

/* 道具與姿勢 */
const MAP = `<g transform="rotate(-8 144 140)"><path d="M126 124 L140 128 L154 122 L166 127 L166 156 L154 151 L140 157 L126 152Z" fill="${C.pale}" stroke="${C.mid}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M140 128 V157 M154 122 V151" stroke="${C.sky}" stroke-width="2"/><path d="M130 146 Q142 136 162 140" fill="none" stroke="${C.mid}" stroke-width="2" stroke-dasharray="3 3"/>
  <path d="M157 130 a4.5 4.5 0 1 1 9 0 c0 3.5 -4.5 8 -4.5 8 s-4.5 -4.5 -4.5 -8Z" fill="${C.gold}"/></g>`;
const LENS = `<g><line x1="132" y1="160" x2="146" y2="146" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><circle cx="154" cy="136" r="15" fill="#DDF6FF" fill-opacity=".75" stroke="${C.navy}" stroke-width="5"/><path d="M146 130 Q150 125 156 125" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
const WRENCH = `<g transform="rotate(35 146 146)"><rect x="142" y="132" width="9" height="30" rx="4" fill="${C.navy}"/><path d="M136 128 a11 11 0 1 1 21 0 l-5 -1 -2 -6 h-7 l-2 6Z" fill="${C.navy}"/></g>
  <g><rect x="150" y="92" width="42" height="30" rx="7" fill="#fff" stroke="${C.sky}" stroke-width="2"/><rect x="150" y="92" width="42" height="8" rx="4" fill="${C.pale}"/>
  <path d="M171 104 L178 116 H164Z" fill="#E5564B"/><rect x="170.3" y="107" width="1.6" height="5" fill="#fff"/><circle cx="171.1" cy="113.6" r=".9" fill="#fff"/></g>`;
const HEART = `<path d="M150 158 C138 149 132 142 132 135 a8 8 0 0 1 18 -3 a8 8 0 0 1 18 3 c0 7 -6 14 -18 23Z" fill="#F27A9B" stroke="#fff" stroke-width="2.5"/>`;
const bubble = (t, fill, color) => `<g><circle cx="166" cy="38" r="15" fill="${fill}"/><path d="M155 48 L151 56 L160 50Z" fill="${fill}"/><text x="166" y="44.5" text-anchor="middle" font-family="Inter, 'Noto Sans TC', sans-serif" font-weight="800" font-size="18" fill="${color}">${t}</text></g>`;
const DOTS = `<g><rect x="146" y="24" width="40" height="24" rx="12" fill="#fff" stroke="${C.sky}" stroke-width="2"/><circle class="mb-d1" cx="157" cy="36" r="3" fill="${C.mid}"/><circle class="mb-d2" cx="166" cy="36" r="3" fill="${C.mid}"/><circle class="mb-d3" cx="175" cy="36" r="3" fill="${C.mid}"/></g>`;

/* 手臂：預設兩手在身體前方；wave 右手舉起；hold 右手拿道具 */
const arm = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#D9DFF0" stroke-width="15" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
const POSES = {
  idle:    {arms: arm(74,136,66,152) + arm(126,136,134,152)},
  map:     {arms: arm(74,136,82,150) + arm(126,136,138,146), front: MAP},
  search:  {arms: arm(74,136,66,152) + arm(126,136,136,152), front: LENS, top: DOTS, spin:true},
  wave:    {raise:true, arms: arm(74,136,66,152) + arm(128,128,152,104), extra: `<path d="M162 92 q8 6 6 16 M168 84 q12 9 9 24" fill="none" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/>`},
  fix:     {arms: arm(74,136,66,152) + arm(126,136,140,150), front: WRENCH},
  think:   {raise:true, arms: arm(74,136,66,152) + arm(126,134,118,122), top: bubble('?', '#fff', C.navy)},
  alert:   {raise:true, arms: arm(74,136,66,152) + arm(128,128,148,106), top: bubble('!', C.cream, C.navy)},
  heart:   {arms: arm(74,136,128,150) + arm(126,136,140,150), front: HEART},
  nopin:   {arms: arm(74,136,66,152) + arm(126,136,134,152), top: bubble('?', '#fff', C.navy), pinOff:true},
  cheer:   {raise:true, arms: arm(72,132,54,112) + arm(128,132,146,112), extra: star(40,104,7,C.cream) + star(162,98,6,C.cream) + star(150,64,4,C.sky)}
};

function svg(o = {}){
  const face = FACES[o.face] ? o.face : 'happy', pose = POSES[o.pose] ? o.pose : 'map', P = POSES[pose];
  const id = 'mb' + (++uid), size = o.size || 120, anim = o.anim !== false;
  const pinFill = P.pinOff ? '#B9C0D9' : C.mid;
  const label = o.label || '覓寶';
  return `<svg class="mibo-svg ${anim ? 'mb-anim' : ''} ${P.spin ? 'mb-spin' : ''}" viewBox="0 0 200 204" width="${size}" height="${Math.round(size*1.02)}" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="${id}h" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#F2F4FB"/><stop offset="1" stop-color="#D4DAEE"/></radialGradient>
    <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3258"/><stop offset="1" stop-color="${C.visor}"/></linearGradient>
    <radialGradient id="${id}e" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#7189E0"/><stop offset="1" stop-color="${C.navy2}"/></radialGradient>
  </defs>
  ${o.headOnly ? '' : `<ellipse class="mb-shadow" cx="100" cy="197" rx="36" ry="4.5" fill="${C.navy}" opacity=".14"/>`}
  <g class="mb-body">
    ${o.headOnly ? '' : `<ellipse cx="100" cy="148" rx="84" ry="17" transform="rotate(-10 100 148)" fill="none" stroke="${C.sky}" stroke-width="2.5" opacity=".55"/>
    <path d="M150 16 l7 -9 M157 23 l10 -4 M159 32 l10 1" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
    ${star(30,58,6,C.cream,.9)}${star(172,160,5,C.sky,.9)}`}
    ${o.headOnly ? '' : `<!-- 背包 -->
    <rect x="42" y="118" width="38" height="48" rx="13" fill="${C.navy}"/><rect x="47" y="128" width="20" height="22" rx="7" fill="${C.navy2}"/><circle cx="57" cy="139" r="5" fill="${C.mid}"/>
    <path d="M56 166 v6" stroke="${C.sky}" stroke-width="2"/>${star(56,178,7,C.cream)}
    <!-- 身體與腳 -->
    <ellipse cx="88" cy="182" rx="10" ry="8" fill="url(#${id}h)"/><ellipse cx="114" cy="180" rx="10" ry="8" fill="url(#${id}h)"/><ellipse cx="88" cy="186" rx="9" ry="3" fill="${C.navy}" opacity=".9"/><ellipse cx="114" cy="184" rx="9" ry="3" fill="${C.navy}" opacity=".9"/>
    <rect x="68" y="120" width="64" height="58" rx="28" fill="url(#${id}h)" stroke="#D5DBEE" stroke-width="1.5"/>
    <path d="M78 126 Q90 146 84 170" fill="none" stroke="${C.navy}" stroke-width="6" stroke-linecap="round"/><rect x="82" y="144" width="10" height="8" rx="2.5" fill="${C.cream}"/>
    ${star(114,152,6,C.cream)}
    ${P.raise ? '' : P.arms}`}
    <!-- 頭 -->
    <circle cx="35" cy="84" r="17" fill="url(#${id}e)"/><circle cx="165" cy="84" r="17" fill="url(#${id}e)"/>
    ${star(35,84,7,C.cream)}${star(165,84,7,C.cream)}
    <rect x="40" y="30" width="120" height="104" rx="48" fill="url(#${id}h)"/>
    <path d="M58 44 Q80 34 108 36" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    <rect x="53" y="50" width="94" height="66" rx="31" fill="url(#${id}v)"/>
    <path d="M64 60 Q76 54 92 54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".18"/>
    <g class="mb-face">${FACES[face]()}</g>
    <!-- 頭頂定位標誌與光環 -->
    <ellipse cx="100" cy="31" rx="15" ry="5.5" fill="#E2E6F4"/>
    <ellipse cx="100" cy="24" rx="27" ry="6" fill="none" stroke="${C.sky}" stroke-width="2.5" ${P.pinOff ? 'stroke-dasharray="4 4"' : ''} opacity=".8"/>
    <g class="mb-pin"><path d="M88 14 a12 12 0 1 1 24 0 c0 9 -12 19 -12 19 s-12 -10 -12 -19Z" fill="${pinFill}"/><circle cx="100" cy="13" r="4.6" fill="#fff"/></g>
    ${o.headOnly ? '' : (P.raise ? P.arms : '') + (P.front || '') + (P.extra || '') + (P.top || '')}
  </g>
</svg>`;
}
/* 頭像：只取頭部，適合提示訊息與小卡片 */
function head(o = {}){
  const s = svg({...o, pose:'idle', anim:false, headOnly:true});
  const size = o.size || 32;
  return s.replace(/viewBox="0 0 200 204" width="\d+" height="\d+"/, `viewBox="14 -2 172 140" width="${size}" height="${Math.round(size*140/172)}"`).replace('class="mibo-svg', 'class="mibo-svg mibo-head');
}
window.Mibo = {svg, head, FACES:Object.keys(FACES), POSES:Object.keys(POSES)};
}
