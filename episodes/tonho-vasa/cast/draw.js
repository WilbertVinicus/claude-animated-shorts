const {chromium}=require('playwright');
const I='#241726';
const P=(d,f,w=9)=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L=(d,w=10,c=I)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f=I,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const R=(x,y,w,h,f,r=0,s=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${I}" stroke-width="${s}"/>`;
const HD='M-4,-96 C58,-98 104,-52 106,2 C108,60 62,94 6,95 C-54,96 -98,62 -99,6 C-100,-50 -58,-94 -4,-96Z';
const TD='M0,66 C52,66 66,110 76,178 C88,262 58,304 0,304 C-58,304 -88,262 -76,178 C-66,110 -52,66 0,66Z';
let n=0;
// heavier ink on the lower/shadow side, soft crescent shade
function blob(d,f,inner='',sh=.2){const k='k'+(n++);return `<path d="${d}" transform="translate(3,5)" fill="${I}" stroke="${I}" stroke-width="11"/><clipPath id="${k}"><path d="${d}"/></clipPath><path d="${d}" fill="${f}" stroke="${I}" stroke-width="7"/><g clip-path="url(#${k})">${inner}<path d="${d}" fill="none" stroke="#5a2468" stroke-opacity="${sh}" stroke-width="48" transform="translate(-16,-14) scale(1.1)" filter="url(#soft)"/></g><path d="${d}" fill="none" stroke="${I}" stroke-width="7"/>`}
const lid=(x,y=2)=>L(`M${x-19},${y-6} H${x+19}`,8)+`<path d="M${x-16},${y-4} H${x+16} A16,18 0 0 1 ${x-16},${y-4}Z" fill="${I}"/>`;
const wide=(x,px=0,py=0)=>C(x,2,25,'#fff',6)+C(x+px,2+py,7);
const legs=L('M-32,290 Q-38,420 -46,556 L-78,562',12)+L('M32,290 Q38,420 46,556 L80,562',12);
const arm=(d,x,y)=>L(d,11)+C(x,y,13);
function fig({skin,torso,inner,face,hat='',back='',arms,front='',tilt=-3,sh}){
 return back+legs+blob(TD,torso,inner,sh?.34:.34)+arms+`<g transform="rotate(${tilt})">${blob(HD,skin,'',.2)}${face}${hat}</g>`+front}
const T='#f2bd8c';
const tonho=lid(-14)+lid(42)+L('M-36,-34 L2,-38',9)+L('M28,-44 L60,-52',9)+L('M2,42 L28,38',8)
 +`<g transform="translate(-62,-34) rotate(-28)">${R(-24,-9,48,18,'#ffe9c9',8,4)}${C(-4,-2,2)}${C(5,3,2)}</g>`;
const tuft=L('M-6,-96 Q-22,-128 -42,-128',9)+L('M0,-96 Q0,-134 14,-146',9)+L('M8,-96 Q24,-120 44,-120',9);
const down=arm('M-58,150 Q-100,215 -94,272',-94,274), cup=arm('M58,150 Q112,200 120,158',120,156);
const A={
tonho:fig({skin:T,torso:'#ffc629',inner:R(-90,150,190,26,'#e8542f')+R(-90,206,190,26,'#e8542f'),face:tonho,hat:tuft,arms:down+arm('M58,150 Q112,210 116,168',116,166),
 front:`<g transform="translate(116,166) rotate(20)">${L('M0,24 Q-2,40 -16,34 M0,24 V-250',8)+P('M-118,-170 Q-100,-262 0,-264 Q62,-262 92,-214 L70,-206 L84,-190 L118,-170 Q96,-190 78,-170 Q58,-190 38,-170 Q18,-190 0,-170 Q-20,-190 -40,-170 Q-60,-190 -78,-170 Q-98,-190 -118,-170Z','#2fa39a',8)+L('M0,-264 Q-34,-230 -40,-172 M0,-264 Q32,-230 38,-172',5)+L('M118,-170 L140,-196',6)}</g>`+C(116,166,13)}),
// medieval
med:fig({skin:T,torso:'#9fb0c4',inner:R(-42,60,84,260,'#c9352f')+L('M-42,60 V320 M42,60 V320',5)+P('M0,140 L16,172 L0,204 L-16,172Z','#ffd257',5),face:tonho,
 hat:P('M-112,-22 C-112,-130 -50,-150 2,-150 C60,-150 116,-126 116,-22 Q2,-52 -112,-22Z','#b9c7d8')+L('M2,-150 V-42',6)+P('M2,-150 Q-10,-214 -84,-196 Q-50,-184 -44,-160 Q-20,-172 2,-150Z','#e8542f',7),
 arms:arm('M58,150 Q104,190 128,190',128,190),front:R(122,20,13,440,'#9a5b2c',5,5)+P('M128,-48 L150,24 H106Z','#e6edf5',7)+P('M-150,142 Q-96,120 -42,142 Q-40,236 -96,272 Q-152,236 -150,142Z','#2f6fc4')+L('M-96,134 V266 M-146,184 H-46',9,'#ffd257')}),
// pirate ship
sea:fig({skin:T,torso:'#fff4e2',inner:[96,136,176,216,256,296].map(y=>R(-90,y,190,17,'#2b6fd0')).join('')+R(-90,262,190,60,'#7a4a2a'),face:tonho,
 hat:P('M-106,-26 C-104,-116 -50,-124 2,-124 C62,-124 108,-110 110,-26 Q2,-58 -106,-26Z','#d93636')+[[-50,-84],[0,-98],[52,-80],[-20,-66],[28,-64]].map(a=>C(a[0],a[1],7,'#fff')).join('')+P('M104,-44 L150,-62 L142,-30 L152,-4Z','#d93636',7),
 arms:down+arm('M58,150 Q100,210 128,200',128,200),front:L('M128,200 L182,-60',13,'#8a5127')+P('M104,204 L176,214 L166,300 Q134,312 102,294Z','#c98440')+L('M104,236 L172,246 M102,272 L168,280',6,'#ffd257')+P('M100,190 Q140,168 180,200',"none",7)}),
// space
space:fig({skin:T,torso:'#f3f5fb',inner:R(-90,236,190,20,'#e8542f'),face:tonho,hat:tuft.replace(/-1[2-4]\d/g,'-112')+`<ellipse cx="3" cy="-6" rx="140" ry="134" fill="#a9e2ff" fill-opacity=".2" stroke="${I}" stroke-width="10"/>`+L('M-106,-54 Q-84,-98 -44,-112',12,'#fff'),
 back:R(-104,96,208,160,'#aab4c8',28,10),arms:down+arm('M58,150 Q118,160 132,92',132,90),front:R(-40,150,80,56,'#3b4a73',9,6)+C(-18,170,8,'#ff5b4a')+C(6,170,8,'#ffd257')+L('M-24,192 H22',6,'#6fe0b0')}),
zefa:fig({skin:'#b9774c',torso:'#8b3fa8',tilt:4,inner:[[-50,150],[0,190],[48,150],[-44,236],[40,240],[0,282]].map(([x,y])=>[0,72,144,216,288].map(a=>C(x+10*Math.cos(a/57.3),y+10*Math.sin(a/57.3),8,'#ffb3d1')).join('')+C(x,y,6,'#ffd257')).join(''),
 back:C(6,-122,44,'#e4e1ec',9)+L('M-16,-128 Q6,-150 30,-126',5),
 face:P('M-103,6 C-108,-64 -58,-98 0,-98 C64,-98 110,-58 106,6 Q84,-54 6,-62 Q-74,-58 -103,6Z','#e4e1ec',7)+L('M-60,-66 Q-20,-84 4,-80 M34,-82 Q62,-74 78,-54',4)+C(-26,6,31,'#dff3ff55',7)+C(40,6,31,'#dff3ff55',7)+lid(-26,4)+lid(40,4)+L('M5,4 H9',7)+L('M-46,-38 L-10,-36 M24,-40 L58,-48',8)+L('M-8,58 Q10,50 30,56',8)+C(-98,40,8,'#ffd257',4)+C(103,40,8,'#ffd257',4),
 arms:arm('M-58,160 Q-130,210 -62,226',-60,226)+cup,
 front:P('M-62,104 Q0,138 62,104 L78,150 Q0,190 -78,150Z','#2fa39a')+P('M92,108 H150 L144,160 H98Z','#fff')+L('M150,118 Q174,122 146,146',7)+L('M108,92 Q98,72 110,54 M132,92 Q122,70 134,50',6,'#ffffffcc')}),
est:fig({skin:'#ffd9b0',torso:'#dcecff',tilt:-5,inner:L('M0,70 V310',5)+R(-90,262,190,60,'#39466b'),
 face:P('M-103,-8 C-118,-70 -84,-112 -58,-106 L-62,-134 L-22,-112 L-4,-146 L20,-112 L60,-132 L60,-102 C96,-92 114,-50 107,-6 Q92,-50 62,-56 L44,-34 L24,-58 L0,-36 L-22,-58 L-46,-34 L-66,-54 Q-94,-40 -103,-8Z','#8a4322',8)+wide(-14,5,5)+wide(42,-3,5)+L('M-40,-28 L-8,-40 M34,-42 L68,-28',8)+L('M-14,54 q8,-12 16,0 t16,0 t16,0',8)+P('M-76,-6 q-16,26 0,30 q16,-4 0,-30Z','#7fd0ff',5),
 arms:'',front:P('M-10,98 L14,98 L10,116 L30,206 L8,226 L-12,202 L-4,116Z','#e8542f',7)+L('M-40,92 L-52,178',5,'#2b6fd0')+R(-74,176,44,54,'#fff',5,6)+C(-52,194,8,'#ffb38a')+L('M-64,214 H-40',5)
 +[0,1,2,3,4,5,6].map(i=>`<g transform="rotate(${[-2,3,-3,2,-4,3,-6][i]} 120 ${230-i*22})">${R(54+[0,8,-6,4,-4,8,0][i],216-i*22,136,20,i%3==1?'#ffe08a':'#fff',3,6)}</g>`).join('')+L('M58,150 Q80,250 112,248',11)+C(114,248,13)+L('M-58,150 Q-118,230 -98,272',11)+C(-98,274,13)})};
const sky=(a,b)=>`<defs><linearGradient id="g${++n}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".75" stop-color="${b}"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g${n})"/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0,40 q-40,-4 -30,-36 q14,-30 46,-16 q20,-44 66,-20 q36,-12 46,24 q40,4 24,48Z" fill="#fff" stroke="#8fb5e8" stroke-width="5"/></g>`;
const win=(x,y,w,h,f)=>R(x,y,w,h,f,4,5)+L(`M${x+w/2},${y} v${h}`,4);
const B={
tonho:sky('#2f8df0','#bfe8ff')+cloud(90,110,1.2)+cloud(590,210,.9)+P('M-20,760 V330 H150 V760Z','#f0764a',6)+P('M150,760 V430 H300 V760Z','#ffd27a',6)+P('M520,760 V380 H680 V760Z','#5cc0b0',6)+P('M680,760 V280 H830 V760Z','#c86fb4',6)+[[20,390],[90,390],[20,520],[90,520],[178,490],[240,490],[178,610],[240,610],[550,440],[620,440],[550,570],[620,570],[710,350],[710,480],[710,610]].map(a=>win(a[0],a[1],38,66,'#fff2b0')).join('')+R(-10,750,820,260,'#8b82a8',0,6)+R(-10,750,820,40,'#d8cfe4',0,6)+`<ellipse cx="650" cy="915" rx="110" ry="24" fill="#68b8f0" stroke="${I}" stroke-width="5"/>`,
med:sky('#2c7fe0','#ffe3a8')+cloud(80,130)+P('M-20,760 V420 h60 v40 h50 v-40 h60 v40 h50 v-40 h50 V760Z','#b9a58f',6)+P('M560,760 V300 h46 v36 h46 v-36 h46 v36 h46 v-36 h66 V760Z','#cdb89c',6)+P('M640,470 q36,-60 72,0 v70 h-72Z','#4a3550',6)+P('M90,560 q30,-50 60,0 v60 h-60Z','#4a3550',6)+P('M-20,760 Q400,660 820,760 V1020 H-20Z','#6fb33f',6)+P('M300,1010 Q380,850 340,722 H440 Q560,850 600,1010Z','#e0b978',5),
sea:sky('#1976e0','#9fe6ff')+cloud(560,120,1.2)+R(-10,520,820,260,'#1a8fd8')+L('M40,580 q30,-16 60,0 t60,0 M560,560 q30,-16 60,0 t60,0 M600,640 q30,-16 60,0 t60,0',6,'#bdf0ff')+R(150,-10,42,800,'#a8662f',0,6)+P('M60,60 H300 Q330,240 290,420 H70 Q100,240 60,60Z','#fff1d6',7)+P('M74,130 H306 Q314,180 313,220 H86 Q86,180 74,130Z','#e8433a',5)+P('M88,300 H308 Q304,340 298,370 H80Z','#e8433a',5)+R(-10,690,820,34,'#c9352f',0,6)+[30,190,350,510,670].map(x=>R(x,722,26,70,'#ffd257',0,5)).join('')+R(-10,780,820,240,'#c98440',0,6)+L('M-10,840 H810 M-10,920 H810 M200,780 V840 M560,840 V920 M140,920 V1000',5),
space:sky('#120a3c','#4b2a94')+[...Array(60)].map((_,i)=>C((i*137)%800,(i*89)%640,2+i%3,'#fff')).join('')+C(640,190,92,'#2f9be8',7)+`<path d="M580,160 q40,-50 80,-20 q10,40 -30,50 q-40,10 -50,-30Z M660,220 q40,-10 50,20 q-20,36 -50,20Z" fill="#6fcf5a"/>`+P('M-20,760 Q260,690 820,770 V1020 H-20Z','#cfc9dc',6)+[[150,860,70],[640,930,90],[620,810,36]].map(a=>`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[2]*.28}" fill="#9a90b4" stroke="${I}" stroke-width="5"/>`).join('')+L('M130,790 V500',9)+P('M134,504 H270 V590 H134Z','#ffc629',7),
zefa:sky('#ff9a4d','#ffe0a0')+R(-10,-10,820,790,'#f6b65a')+[...Array(9)].map((_,i)=>R(i*100-10,-10,44,790,'#f0a547')).join('')+R(90,160,210,250,'#7cc8ff',0,10)+cloud(130,260,.6)+L('M195,160 V410 M90,285 H300',8)+P('M60,140 H330 L300,210 Q195,170 90,210Z','#e8433a',7)+R(560,420,260,360,'#3fa08f',8,8)+C(630,600,8)+L('M690,420 V780',6)+R(590,310,60,104,'#e8542f',8,7)+R(680,340,54,74,'#fff',8,7)+R(-10,770,820,250,'#b5623a',0,6)+L('M-10,850 H810 M-10,940 H810 M160,770 L110,1000 M400,770 V1000 M640,770 L690,1000',5),
est:sky('#9fd8ff','#dff3ff')+R(-10,-10,820,780,'#7fb7c9')+R(70,110,290,250,'#ffe3a0',0,9)+P('M70,360 V260 h60 v-50 h60 v90 h50 v-120 h60 v60 h60 V360Z','#e88a5a',5)+L('M215,110 V360',7)+C(620,190,62,'#fff',9)+L('M620,190 V148 M620,190 L648,206',8)+R(540,560,280,220,'#a8662f',0,8)+R(600,420,160,120,'#39466b',10,8)+R(616,436,128,88,'#8ff0c8',4)+R(664,540,30,22,'#39466b',0,5)+R(-10,770,820,250,'#4f6f9a',0,6)+[[120,880],[690,930],[250,950]].map(([x,y],i)=>`<g transform="rotate(${[14,-20,-8][i]} ${x} ${y})">${R(x-46,y-16,92,32,'#fff',2,5)}</g>`).join('')};
const panel=(k,name,sub)=>{const s=`<svg viewBox="0 0 800 1000"><defs><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter><filter id="bl"><feGaussianBlur stdDeviation="2.2"/></filter></defs><g filter="url(#bl)">${B[k]}</g><ellipse cx="410" cy="884" rx="130" ry="17" fill="#2a1240" opacity=".38" filter="url(#soft)"/><g transform="translate(390,322)">${A[k]}</g><text x="400" y="972" text-anchor="middle" font-family="DejaVu Sans,Arial" font-weight="900" font-size="${sub?44:50}" fill="#fff" stroke="${I}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${name}</text></svg>`;return s};
(async()=>{const b=await chromium.launch();const out=[['1_tonho',[['tonho','TONHO, O AZARADO']]],['2_dona_zefa',[['zefa','DONA ZEFA']]],['3_estagiario',[['est','O ESTAGIÁRIO']]],['4_tonho_epocas',[['tonho','HOJE'],['med','IDADE MÉDIA'],['sea','NAVIO PIRATA'],['space','NA LUA']]]];
for(const [f,ps] of out){const m=ps.length>1;const p=await b.newPage({viewport:{width:m?1000:640,height:m?1250:800},deviceScaleFactor:2});
// unique ids per panel
await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:${m?'1fr 1fr':'1fr'}}svg{display:block;width:100%}</style>`+ps.map(a=>panel(...a)).join(''));await p.screenshot({path:f+'.png'});}
await b.close()})();
