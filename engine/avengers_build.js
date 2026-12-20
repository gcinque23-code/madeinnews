const fs=require('fs');
const INK='#1b1b1f',RED='#e63946',YEL='#ffd23f';const F=f=>`style="font-family:'${f}'"`;
const S=i=>`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;overflow:visible">${i}</svg>`;
const C='style="transform-box:fill-box;transform-origin:center"';
const defs=`<defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.07 0"/></filter></defs>`;
const bg=defs+`<rect width="1080" height="1920" fill="#f6efe2"/><rect width="1080" height="1920" filter="url(#paper)"/>`;
let IDK=0;const pop=(t,inner,d=.45)=>`<g data-pop="${t},${d}" ${C}>${inner}</g>`;
const title=(y,t,size=110)=>`<g class="bx"><rect x="0" y="${y}" width="1080" height="${size*1.1}" fill="none"/><text x="540" y="${y+size}" text-anchor="middle" ${F('Luckiest Guy')} font-size="${size}" fill="${INK}">${t}</text></g>`;
const hl=(y,w,t,size=72,fill=YEL,col=INK)=>`<g filter="url(#wob)"><g class="bx"><rect x="${540-w/2}" y="${y}" width="${w}" height="${size*1.5}" rx="12" fill="${fill}"/><text x="540" y="${y+size*1.1}" text-anchor="middle" ${F('Luckiest Guy')} font-size="${size}" fill="${col}">${t}</text></g></g>`;
const tagAt=(cx,y,w,t,size,fill,col=INK)=>`<g filter="url(#wob)"><g class="bx"><rect x="${cx-w/2}" y="${y}" width="${w}" height="${size*1.5}" rx="12" fill="${fill}"/><text x="${cx}" y="${y+size*1.1}" text-anchor="middle" ${F('Luckiest Guy')} font-size="${size}" fill="${col}">${t}</text></g></g>`;
const hand=(x,y,t,size=56,col=INK)=>`<text x="${x}" y="${y}" text-anchor="middle" ${F('Gochi Hand')} font-size="${size}" fill="${col}">${t}</text>`;
const W='stroke="'+INK+'" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"';
const phone=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" filter="url(#wob)" ${W}><rect x="-230" y="-430" width="460" height="860" rx="60" fill="${INK}"/><rect x="-200" y="-390" width="400" height="780" rx="36" fill="#fffaf0"/>
 <circle cx="-110" cy="-260" r="70" fill="${INK}"/><text x="-110" y="-238" text-anchor="middle" ${F('Anton')} font-size="52" fill="#fff" stroke="none">MN<tspan fill="${RED}">.</tspan></text>
 <text x="-30" y="-270" ${F('Inter Tight')} font-weight="900" font-size="27" fill="${INK}" stroke="none">madeinnews.it</text><text x="-30" y="-230" ${F('Gochi Hand')} font-size="28" fill="#666" stroke="none">pillole di sapere</text>
 ${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${-180+c*124}" y="${-140+r*170}" width="110" height="155" rx="8" fill="${['#ffd23f','#a8c7e6','#f2c6a0','#c7e3c0','#e8b4b8','#f3e1a1'][(r*3+c)%6]}" stroke-width="5"/>`).join('')).join('')}</g>`;
const phoneCTA=(t1,t2,t3)=>`<g data-rise="${t1},0.6,600">${phone(540,1100,0.85)}</g>
 <g data-pop="${t2},0.4" ${C}><g filter="url(#wob)"><g class="bx"><rect x="370" y="1330" width="340" height="100" rx="20" fill="#3a86ff" stroke="${INK}" stroke-width="7"/><text x="540" y="1400" text-anchor="middle" ${F('Luckiest Guy')} font-size="56" fill="#fff">SEGUI</text></g></g></g>
 <g data-win="${t3},0,99"><g filter="url(#wob)"><g class="bx"><rect x="370" y="1330" width="340" height="100" rx="20" fill="#e5e7eb" stroke="${INK}" stroke-width="7"/><text x="540" y="1400" text-anchor="middle" ${F('Luckiest Guy')} font-size="50" fill="${INK}">SEGUITO</text></g></g></g>
 <g data-fade="${t2},0.15" style="opacity:0"><g data-mv="0,0.01,500,500,500,500,${t2},0.5,500,500,0,0"><g transform="translate(680,1460)" filter="url(#wob)" ${W}><path d="M0 0 L0 -60 Q0 -80 20 -80 Q40 -80 40 -60 L40 -10 L70 -10 Q100 -10 100 20 L100 90 Q100 130 60 130 L20 130 Q-20 130 -40 90 L-70 30 Q-80 10 -60 0 Q-40 -8 -25 10Z" fill="#f3c9a0"/></g></g></g>`;
// locandina generica disegnata da noi (niente immagini Marvel): titolo + anno
const poster=(x,y,s,title,year,col,sub='FILM')=>`<g transform="translate(${x},${y}) scale(${s})"><g filter="url(#wob)" ${W}><rect x="-120" y="-170" width="240" height="340" rx="14" fill="${col}"/><rect x="-100" y="-150" width="200" height="200" rx="8" fill="#fff" opacity=".18" stroke="none"/></g>
 <text x="0" y="-60" text-anchor="middle" ${F('Luckiest Guy')} font-size="${title.length>10?26:title.length>7?34:42}" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">${title}</text>
 <text x="0" y="110" text-anchor="middle" ${F('Luckiest Guy')} font-size="56" fill="${YEL}" stroke="${INK}" stroke-width="6" paint-order="stroke">${year}</text>
 <text x="0" y="150" text-anchor="middle" ${F('Inter Tight')} font-weight="900" font-size="22" fill="#fff">${sub}</text></g>`;
const tv=(x,y,s,title)=>`<g transform="translate(${x},${y}) scale(${s})"><g filter="url(#wob)" ${W}><rect x="-200" y="-140" width="400" height="260" rx="24" fill="#2b2d42"/><rect x="-175" y="-115" width="350" height="210" rx="12" fill="#3a86ff"/><line x1="-60" y1="120" x2="-90" y2="170"/><line x1="60" y1="120" x2="90" y2="170"/></g><text x="0" y="5" text-anchor="middle" ${F('Luckiest Guy')} font-size="70" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke">${title}</text><text x="0" y="70" text-anchor="middle" ${F('Inter Tight')} font-weight="900" font-size="28" fill="#fff">SERIE TV</text></g>`;
const popcorn=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" filter="url(#wob)" ${W}>${[[-50,-80],[0,-95],[50,-80],[-25,-110],[25,-112],[-60,-50],[60,-50]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="32" fill="#fff6dc"/>`).join('')}<path d="M-80 -60 L80 -60 L60 100 L-60 100Z" fill="#fff"/>${[-50,-10,30].map(a=>`<path d="M${a} -60 L${a+20} -60 L${a+15} 100 L${a+5} 100Z" fill="${RED}" stroke="none"/>`).join('')}<path d="M-80 -60 L80 -60 L60 100 L-60 100Z" fill="none"/></g>`;
const clock=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><g filter="url(#wob)" ${W}><circle r="120" fill="#fff"/><rect x="-25" y="-160" width="50" height="30" rx="8" fill="${RED}"/></g><g data-rot="${t},1.6,0,320" style="transform-origin:0 0"><line x1="0" y1="0" x2="0" y2="-90" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g><circle r="14" fill="${INK}"/></g>`;
const hero2villain=(x,y,t1,t2)=>`<g transform="translate(${x},${y})">${pop(t1,`<g filter="url(#wob)" ${W}><circle cx="-200" cy="0" r="110" fill="${YEL}"/><path d="M-200 -60 l18 40 l44 4 l-33 30 l10 44 l-39 -23 l-39 23 l10 -44 l-33 -30 l44 -4z" fill="#fff"/></g><text x="-200" y="160" text-anchor="middle" ${F('Luckiest Guy')} font-size="48" fill="${INK}">EROE</text>`)}
 ${pop(t2,`<path d="M-60 0 L40 0 M10 -30 L40 0 L10 30" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><g filter="url(#wob)" ${W}><circle cx="200" cy="0" r="110" fill="#5a6b3a"/><circle cx="165" cy="-20" r="20" fill="${INK}"/><circle cx="235" cy="-20" r="20" fill="${INK}"/><path d="M160 45 L180 30 L200 45 L220 30 L240 45" fill="none"/></g><text x="200" y="160" text-anchor="middle" ${F('Luckiest Guy')} font-size="48" fill="${INK}">CATTIVO</text>`)}</g>`;
const V=["Vuoi vedere Avengers: Doomsday ma non hai visto tutti i film Marvel? Non ti servono trenta film: ne bastano sei, più una serie. Salva il video.",
"Primo: X-Men, del 2000. Sembra vecchissimo, ma in Doomsday tornano proprio loro: Patrick Stewart e Ian McKellen.",
"Poi Avengers: Infinity War ed Endgame. Lì finisce la storia di Iron Man… e in Doomsday Robert Downey Jr. torna, ma da cattivo: è il Dottor Destino.",
"Prima del consiglio del regista: segui Made in News.",
"Poi la serie Loki, e due film del 2025: Thunderbolts e I Fantastici 4: Gli inizi. Lì conosci i nuovi personaggi.",
"E se hai fretta? Il regista Joe Russo dice che ne bastano due: Endgame e la serie Loki.",
"Tu l'hai già visto? Scrivi nei commenti com'era, ma senza spoiler. Made in News: una pillola di sapere al giorno."];
const SCN=[
{cam:"0,1.0,0,0",
 html:S(bg+`${pop('@Avengers',hl(420,840,'AVENGERS: DOOMSDAY',62,RED,'#fff'))}${pop('@tutti',hand(540,640,'non hai visto tutti i Marvel?',52,RED))}
 ${[...Array(12)].map((_,k)=>`<g data-drop="${(0.05+k*0.07).toFixed(2)},0.45,-900"><g transform="translate(${180+(k%6)*144},${880+Math.floor(k/6)*230}) scale(0.42) rotate(${(k%3-1)*6})"><g filter="url(#wob)" ${W}><rect x="-120" y="-170" width="240" height="340" rx="14" fill="${['#e63946','#3a86ff','#2b2d42','#7bd389','#8e5aa8','#e9a23b'][k%6]}"/></g><text x="0" y="40" text-anchor="middle" ${F('Luckiest Guy')} font-size="110" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">?</text></g></g>`).join('')}
 <g data-off="@sei">${pop(0.9,tagAt(540,1440,420,'30 FILM?!',80,RED,'#fff'))}</g>
 <g data-pop="@servono,0.3" ${C}><path d="M140 820 L940 1380 M940 820 L140 1380" stroke="${RED}" stroke-width="30" stroke-linecap="round" filter="url(#wob)"/></g>
 ${pop('@sei',tagAt(540,1180,560,'NE BASTANO 6 + 1',60,YEL))}${pop('@Salva',hl(1440,560,'SALVA IL VIDEO',64,RED,'#fff'))}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`${pop('@Primo',`<g transform="translate(540,470)" filter="url(#wob)" ${W}><circle r="62" fill="${RED}"/><text y="26" text-anchor="middle" ${F('Luckiest Guy')} font-size="80" fill="#fff" stroke="none">1</text></g>`)}
 ${pop('@X',poster(540,900,1.3,'X-MEN','2000','#e9a23b'))}${pop('@2000',tagAt(540,1250,360,'25 ANNI FA',52,'#fff'))}${pop('@vecchissimo',hand(540,1430,'sembra vecchissimo…',58,RED))}
 ${pop('@tornano',tagAt(540,1500,520,'MA TORNANO IN DOOMSDAY',44,YEL))}${pop('@Patrick',tagAt(290,570,340,'P. STEWART',44,'#fff'))}${pop('@McKellen',tagAt(790,570,340,'I. McKELLEN',44,'#fff'))}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`<g data-off="@Downey">${pop('@Infinity',poster(330,900,1.05,'INFINITY WAR','2018','#8e5aa8'))}${pop('@Endgame',poster(750,900,1.05,'ENDGAME','2019','#2b2d42'))}
 ${pop('@finisce',hand(540,1330,'qui finisce la storia di Iron Man',50,RED))}${pop('@Iron',tagAt(750,1080,220,'FINE',52,RED,'#fff'))}${pop('@Doomsday',tagAt(540,1440,440,'E IN DOOMSDAY…',50,YEL))}</g>
 ${pop('@Downey',tagAt(540,520,600,'ROBERT DOWNEY JR.',56,'#fff'))}${hero2villain(540,950,'@torna','@cattivo')}${pop('@Dottor',hl(1260,700,'DOTTOR DESTINO',72,'#5a6b3a','#fff'))}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`${pop('@Prima',hl(420,800,'PRIMA DEL CONSIGLIO…',62,YEL))}${pop('@regista',hand(540,690,'del regista',56,RED))}
 ${phoneCTA('@Prima','@segui','@Made')}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`${pop('@serie',tv(540,760,1.0,'LOKI'))}${pop('@2025',tagAt(540,1010,300,'FILM 2025',50,YEL))}
 ${pop('@Thunderbolts',poster(330,1330,0.9,'THUNDERBOLTS','2025','#3a3a44'))}${pop('@Fantastici',poster(750,1330,0.9,'FANTASTICI 4','2025','#3a86ff'))}
 ${pop('@inizi',`<path d="M900 1150 l14 30 l32 4 l-24 22 l7 32 l-29 -16 l-29 16 l7 -32 l-24 -22 l32 -4z" fill="${YEL}" stroke="${INK}" stroke-width="6"/>`)}${pop('@conosci',hand(540,1140,'chi sono i nuovi?',54,RED))}${pop('@nuovi',tagAt(540,1560,480,'I NUOVI PERSONAGGI',46,'#fff'))}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`${pop('@fretta',hl(420,640,'HAI FRETTA?',96,RED,'#fff'))}${clock(540,800,0.9,'@fretta')}
 ${pop('@regista',tagAt(540,960,420,'IL REGISTA',56,'#fff'))}${pop('@bastano',hand(540,1110,'ne bastano due:',60,RED))}
 ${pop('@Endgame',poster(330,1340,0.85,'ENDGAME','2019','#2b2d42'))}${pop('@Loki',tv(750,1320,0.7,'LOKI'))}`)},
{cam:"0,1.0,0,0",
 html:S(bg+`<g data-off="@Made">${pop('@visto',hl(560,760,"TU L'HAI GIÀ VISTO?",66,YEL))}${popcorn(540,1080,1.4)}
 ${pop('@commenti',hl(1330,700,'SCRIVI NEI COMMENTI',60,RED,'#fff'))}${pop('@spoiler',tagAt(540,1460,400,'NO SPOILER!',56,'#fff'))}</g>
 <g data-fade="@Made,0.3" style="opacity:0">${pop('@Made',`<rect x="390" y="700" width="300" height="300" fill="${INK}"/><text x="540" y="917" text-anchor="middle" ${F('Anton')} font-size="186" fill="#fff">MN<tspan fill="${RED}">.</tspan></text>`,0.5)}
 <g data-rise="@News,0.5"><text x="540" y="1170" text-anchor="middle" ${F('Inter Tight')} font-size="96" font-weight="900" fill="${INK}" letter-spacing="-4">madeinnews<tspan fill="${RED}">.</tspan></text></g>
 <g data-rise="@pillola,0.5">${hand(540,1280,'una pillola di sapere al giorno',62)}</g></g>`)}];
const still=process.argv[3]=='still';
fs.writeFileSync(process.argv[2],JSON.stringify({voiceId:"GOAZNavLupajyL3YafaD",title:["Avengers Doomsday"],logo:'plain',bg:'#f6efe2',light:true,accent:RED,pad:0,scenes:SCN.map((s,i)=>still?{voice:V[i],cam:s.cam,html:s.html.replace(/data-off="@[^"]*"/g,'data-off="2.5"').replace(/data-fade="@[^"]*,/g,'data-fade="2.6,').replace(/@[^,"'\s]+(?=[,"'])/g,'0.2'),dur:5,words:[]}:{voice:V[i],cam:s.cam,html:s.html})},null,1));console.log('ok');
