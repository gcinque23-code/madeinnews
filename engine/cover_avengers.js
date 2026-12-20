const fs=require('fs');const src=fs.readFileSync(__dirname+'/avengers_build.js','utf8').split('const V=')[0];
const m={};new Function('require','__dirname','m',src+';Object.assign(m,{poster,tv,F,defs,INK,RED,YEL,W})')(require,__dirname,m);
const {poster,tv,F,defs,INK,RED,YEL}=m;
module.exports=defs+`<rect width="1080" height="1920" fill="#f6efe2"/><rect width="1080" height="1920" filter="url(#paper)"/>
<text x="540" y="400" text-anchor="middle" ${F('Gochi Hand')} font-size="60" fill="${INK}">Sapevi che per Avengers: Doomsday…</text>
<g class="bx"><rect x="0" y="430" width="1080" height="150" fill="none"/><text x="540" y="560" text-anchor="middle" ${F('Luckiest Guy')} font-size="104" fill="${INK}">BASTANO 6 FILM</text></g>
<g filter="url(#wob)"><g class="bx"><rect x="240" y="590" width="600" height="125" rx="12" fill="${YEL}"/><text x="540" y="685" text-anchor="middle" ${F('Luckiest Guy')} font-size="72" fill="${INK}">+ 1 SERIE?</text></g></g>
${poster(220,960,0.8,'?','????','#e9a23b')}${poster(420,960,0.8,'?','????','#8e5aa8')}${poster(620,960,0.8,'?','????','#2b2d42')}${poster(820,960,0.8,'?','????','#3a86ff')}
${poster(330,1270,0.8,'?','????','#3a3a44')}${tv(700,1260,0.75,'?')}
<g transform="translate(540,1610)"><rect x="-150" y="-24" width="70" height="48" fill="${INK}"/><text x="-115" y="14" text-anchor="middle" ${F('Anton')} font-size="34" fill="#fff">MN<tspan fill="${RED}">.</tspan></text><text x="-66" y="13" ${F('Inter Tight')} font-weight="900" font-size="38" fill="${INK}" letter-spacing="-1.5">madeinnews<tspan fill="${RED}">.</tspan></text></g>`;
