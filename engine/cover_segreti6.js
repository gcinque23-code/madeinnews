const fs=require('fs');const src=fs.readFileSync(__dirname+'/segreti6_build.js','utf8').split('const V=')[0];
const m={};new Function('require','__dirname','m',src+';Object.assign(m,{dogSki,waves,ufo,F,defs,INK,RED,YEL,W})')(require,__dirname,m);
const {dogSki,waves,F,defs,INK,RED,YEL,W}=m;
module.exports=defs+`<rect width="1080" height="1920" fill="#f6efe2"/><rect width="1080" height="1920" filter="url(#paper)"/>
<text x="540" y="400" text-anchor="middle" ${F('Gochi Hand')} font-size="66" fill="${INK}">Sapevi che in GTA 6…</text>
<g class="bx"><rect x="0" y="430" width="1080" height="150" fill="none"/><text x="540" y="560" text-anchor="middle" ${F('Luckiest Guy')} font-size="100" fill="${INK}">SE SEI IN MARE</text></g>
<g filter="url(#wob)"><g class="bx"><rect x="110" y="590" width="860" height="135" rx="12" fill="${YEL}"/><text x="540" y="690" text-anchor="middle" ${F('Luckiest Guy')} font-size="74" fill="${INK}">TI SALVA UN CANE?</text></g></g>
<rect x="60" y="780" width="960" height="760" rx="30" fill="#2a6f97" stroke="${INK}" stroke-width="9" filter="url(#wob)"/><defs><clipPath id="sea"><rect x="64" y="784" width="952" height="752" rx="28"/></clipPath></defs><g clip-path="url(#sea)">${waves(1380)}${waves(1480)}</g>
${dogSki(560,1250,1.25)}
<text x="900" y="930" text-anchor="middle" ${F('Luckiest Guy')} font-size="140" fill="${YEL}" stroke="${INK}" stroke-width="7" paint-order="stroke">?!</text>
<g transform="translate(540,1610)"><rect x="-150" y="-24" width="70" height="48" fill="${INK}"/><text x="-115" y="14" text-anchor="middle" ${F('Anton')} font-size="34" fill="#fff">MN<tspan fill="${RED}">.</tspan></text><text x="-66" y="13" ${F('Inter Tight')} font-weight="900" font-size="38" fill="${INK}" letter-spacing="-1.5">madeinnews<tspan fill="${RED}">.</tspan></text></g>`;
