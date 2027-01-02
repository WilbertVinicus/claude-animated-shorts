// original cast, drawn as SVG -> textures
const I='#241726';
const P=(d,f,w=9)=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L=(d,w=10,c=I)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f=I,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const R=(x,y,w,h,f,r=0,s=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${I}" stroke-width="${s}"/>`;
const HD='M-4,-96 C58,-98 104,-52 106,2 C108,60 62,94 6,95 C-54,96 -98,62 -99,6 C-100,-50 -58,-94 -4,-96Z';
const TD='M0,66 C52,66 66,110 76,178 C88,262 58,304 0,304 C-58,304 -88,262 -76,178 C-66,110 -52,66 0,66Z';
let n=0;
function blob(d,f,inner='',sh=.2){const k='k'+(n++);return `<path d="${d}" transform="translate(4,6)" fill="${I}" stroke="${I}" stroke-width="13"/><clipPath id="${k}"><path d="${d}"/></clipPath><path d="${d}" fill="${f}"/><g clip-path="url(#${k})">${inner}<path d="${d}" fill="none" stroke="#5a2468" stroke-opacity="${sh}" stroke-width="48" transform="translate(-16,-14) scale(1.1)" filter="url(#soft)"/></g><path d="${d}" fill="none" stroke="${I}" stroke-width="8"/>`}
const lid=(x,y=2)=>L(`M${x-19},${y-6} H${x+19}`,8)+`<path d="M${x-16},${y-4} H${x+16} A16,18 0 0 1 ${x-16},${y-4}Z" fill="${I}"/>`;
const wide=(x,px=0,py=0)=>C(x,0,26,'#fff',6)+C(x+px,py,8);
const M='#54212a';
const mouthBig=(y=46,w=34,h=27)=>P(`M${14-w},${y-h*.6} Q14,${y-h*1.1} ${14+w},${y-h*.6} Q${16+w},${y+h} 14,${y+h} Q${12-w},${y+h} ${14-w},${y-h*.6}Z`,M,7)+`<path d="M${20-w},${y-h*.5} Q14,${y-h*.9} ${8+w},${y-h*.5} L${4+w},${y-h*.15} H${24-w}Z" fill="#fff"/>`+`<ellipse cx="14" cy="${y+h*.66}" rx="${w*.5}" ry="${h*.26}" fill="#e8706a"/>`;
const F={
 bored:lid(-14)+lid(42)+L('M-36,-34 L2,-38',9)+L('M28,-44 L60,-52',9)+L('M2,42 L28,38',8),
 side:lid(-14)+lid(42)+L('M-36,-36 L2,-36',9)+L('M28,-54 L60,-60',9)+L('M0,44 Q16,48 30,34',8),
 closed:L('M-32,2 Q-14,10 4,2',8)+L('M24,2 Q42,10 60,2',8)+L('M-36,-32 L2,-34',9)+L('M26,-34 L60,-36',9)+L('M2,42 H28',8),
 shock:wide(-15)+wide(41)+L('M-42,-42 L-6,-52',9)+L('M34,-52 L70,-42',9)+P('M14,30 C34,30 34,72 14,72 C-6,72 -6,30 14,30Z',M,7),
 shout:wide(-15,4,2)+wide(41,-4,2)+L('M-44,-46 L2,-28',11)+L('M26,-28 L70,-46',11)+mouthBig(),
 happy:L('M-32,4 Q-14,-16 4,4',8)+L('M24,4 Q42,-16 60,4',8)+L('M-34,-36 Q-16,-46 0,-38',8)+L('M28,-38 Q44,-46 62,-36',8)+mouthBig(42,30,24),
 worry:wide(-15,4,5)+wide(41,-4,5)+L('M-42,-30 L-8,-42',8)+L('M34,-42 L68,-30',8)+L('M-14,50 q8,-12 16,0 t16,0 t16,0',8),
 smug:lid(-14)+lid(42)+L('M-36,-36 L2,-30',9)+L('M26,-30 L60,-38',9)+L('M-8,40 Q16,58 40,36',8),
 none:''};
const sweat=P('M-76,-6 q-16,26 0,30 q16,-4 0,-30Z','#7fd0ff',5)+P('M92,-40 q-14,22 0,27 q14,-5 0,-27Z','#7fd0ff',5);
const LG={stand:L('M-32,290 Q-38,420 -46,556 L-78,562',13)+L('M32,290 Q38,420 46,556 L80,562',13),
 r0:L('M-20,290 Q-80,400 -110,520 L-140,508',13)+L('M20,290 Q100,380 96,540 L134,546',13),
 r1:L('M-20,290 Q-20,420 -10,556 L28,562',13)+L('M20,290 Q100,360 30,440 L50,466',13),
 r2:L('M20,290 Q-60,400 -96,530 L-128,516',13)+L('M-20,290 Q90,380 110,536 L146,540',13),
 sit:L('M-30,290 Q-60,340 -70,430 L-100,436',13)+L('M30,290 Q60,340 64,430 L96,436',13)};
const arm=(d,x,y)=>L(d,12)+C(x,y,14);
const AR={down:arm('M-58,150 Q-100,215 -94,272',-94,274)+arm('M58,150 Q100,215 96,272',96,274),
 up:arm('M-58,150 Q-120,80 -130,-20',-130,-22)+arm('M58,150 Q124,80 136,-20',136,-22),
 point:arm('M-58,150 Q-100,215 -94,272',-94,274)+arm('M58,150 Q120,120 176,60',178,58),
 hip:arm('M-58,160 Q-130,210 -62,226',-60,226)+arm('M58,160 Q132,210 64,226',62,226),
 wave:arm('M-58,150 Q-100,215 -94,272',-94,274)+arm('M58,150 Q130,110 140,0',140,-2),
 run:arm('M-58,150 Q-120,180 -140,120',-140,118)+arm('M58,150 Q110,200 150,160',150,158),
 hold:arm('M-58,150 Q-100,215 -94,272',-94,274)+arm('M58,150 Q106,214 124,176',124,174), no:''};
function fig({skin='#f2bd8c',torso='#fff',inner='',face='bored',hat='',back='',arms='down',front='',tilt=-3,legs='stand',extra=''}){
 return back+LG[legs]+blob(TD,torso,inner,.34)+AR[arms]+`<g transform="rotate(${tilt})">${blob(HD,skin,'',.2)}${F[face]}${extra}${hat}</g>`+front}
const band=`<g transform="translate(-62,-38) rotate(-28)">${R(-24,-9,48,18,'#ffe9c9',8,4)}${C(-4,-2,2)}${C(5,3,2)}</g>`;
const tuft=L('M-6,-96 Q-22,-128 -42,-128',10)+L('M0,-96 Q0,-134 14,-146',10)+L('M8,-96 Q24,-120 44,-120',10);
const stripes=c=>[86,126,166,206,246].map(y=>R(-95,y,190,19,c)).join('')+R(-95,268,190,60,'#6b4127');
const mop=L('M124,300 L124,-150',13)+L('M124,300 L124,-150',6,'#b0713a')+P('M92,-150 Q84,-214 74,-226 Q100,-214 104,-232 Q118,-214 128,-236 Q138,-214 156,-228 Q160,-208 172,-216 Q160,-180 156,-150Z','#f3ead8',7)+C(124,176,14);
const T=(o)=>fig({torso:'#fff4e2',inner:stripes('#2b6fd0'),extra:band,hat:tuft,...o});
const SK=['#f7cfa4','#e8a877','#a9683f','#ffe0bd','#c98954'];
const scarf=(c)=>P('M-106,-26 C-104,-116 -50,-124 2,-124 C62,-124 108,-110 110,-26 Q2,-58 -106,-26Z',c)+P('M104,-44 L150,-62 L142,-30 L152,-4Z',c,7);
const cap=c=>P('M-104,-40 C-96,-124 -40,-130 4,-130 C60,-130 104,-114 108,-40 Q0,-66 -104,-40Z',c)+P('M-112,-34 Q0,-70 116,-34 L112,-18 Q0,-50 -108,-18Z',c,7);
const wool=c=>P('M-102,-34 C-100,-110 -40,-122 4,-122 C60,-122 102,-106 106,-34Z',c)+R(-108,-50,220,28,c,12,8)+C(4,-134,18,c,8);
const hairBack=c=>P('M-101,10 C-104,-60 -58,-100 0,-100 C62,-100 110,-58 108,8 Q106,66 60,86 Q0,70 -56,84 Q-98,62 -101,10Z',c);
const bun=c=>C(4,-116,34,c,8);
const plume=P('M70,-100 Q150,-190 226,-120 Q180,-120 190,-96 Q150,-110 140,-84 Q110,-98 70,-84Z','#fff',8);
const admHat=plume+P('M-170,-50 Q-100,-84 -84,-66 C-80,-150 -40,-156 4,-152 C50,-156 84,-146 88,-66 Q110,-84 176,-58 Q100,-26 2,-34 Q-100,-24 -170,-50Z','#1f3f8f')+L('M-82,-70 Q0,-96 88,-70',13,'#ffc629');
const stache=P('M14,26 Q-20,10 -52,38 Q-40,44 -50,54 Q-10,54 14,36 Q38,54 78,54 Q68,44 80,38 Q48,10 14,26Z','#7a3d1c',6);
const ADM=o=>fig({skin:'#ffd3ad',torso:'#2452b8',inner:L('M0,60 V310',6)+[118,156,194,232].map(y=>C(-16,y,8,'#ffc629',3)+C(18,y,8,'#ffc629',3)).join('')+R(-95,250,190,22,'#e8b020'),hat:admHat,front:P('M-44,92 Q0,128 48,92 L62,116 Q0,156 -58,116Z','#fff',7),extra:stache,...o});
const crown=P('M-84,-62 L-98,-150 L-50,-112 L-28,-168 L6,-118 L40,-170 L60,-112 L106,-148 L92,-60 Q0,-92 -84,-62Z','#ffc629')+C(-98,-152,10,'#e8433a',6)+C(-28,-170,10,'#2fb4a6',6)+C(40,-172,10,'#e8433a',6)+C(106,-150,10,'#2fb4a6',6)+C(4,-98,11,'#e8433a',5);
const beard=P('M-50,38 Q-20,20 14,26 Q50,20 76,36 Q70,90 14,136 Q-40,90 -50,38Z','#f0b23c',7);
const KING=o=>{const f=o.face;const m={bored:L('M-4,56 H34',8),shout:mouthBig(60,26,20),smug:L('M-10,54 Q16,68 40,50',8),closed:L('M-4,56 H34',8)}[f]||'';
 const s=fig({skin:'#ffdcba',torso:'#c2263a',inner:R(-26,60,52,260,'#fff7ea')+[100,150,200,250].map((y,i)=>C(-8+(i%2)*18,y,6)).join('')+R(-95,214,190,20,'#ffc629'),hat:crown,
 front:P('M-70,98 Q0,150 74,98 L92,150 Q0,204 -88,150Z','#fff7ea')+C(-48,134,6)+C(0,160,6)+C(50,134,6),back:P('M-60,110 Q-150,300 -170,520 H176 Q150,300 64,110Z','#8a1730'),...o,extra:''});
 // beard above face, mouth above beard
 return s.replace(F[f],F[f].split('<path').length?F[f]+beard+m:'')};
const dress=c=>P('M-60,180 Q-120,380 -132,500 Q0,540 136,500 Q120,380 62,180Z',c);
export const SP={};
const add=(k,s,o={})=>SP[k]={svg:s,...o};
for(const f of ['bored','side','closed','shock'])add('tonho_'+f,T({face:f,arms:'hold',front:mop}),{hi:1});
add('tonho_slide',T({face:'bored',arms:'hip',tilt:-8}),{hi:1});
add('tonho_wave',T({face:'bored',arms:'wave',legs:'sit'}),{hi:1});
add('tonho_fridge',T({face:'bored',arms:'down',tilt:-10,front:L('M-60,110 Q-20,150 -50,250',11,'#8a5127')+L('M60,110 Q20,150 50,250',11,'#8a5127')}),{hi:1});
add('tonho_fridge2',T({face:'shock',arms:'up',tilt:-10,front:L('M-60,110 Q-20,150 -50,250',11,'#8a5127')+L('M60,110 Q20,150 50,250',11,'#8a5127')}),{hi:1});
for(const l of ['r0','r1','r2'])add('tonho_'+l,T({face:'bored',arms:'down',legs:l}));
const guard=o=>T({torso:'#26335f',inner:L('M0,60 V310',5)+[170,210,250].map(y=>C(14,y,7,'#ffc629',3)).join('')+P('M-20,70 L0,120 L20,70Z','#fff',5)+P('M-8,96 L8,96 L14,170 L0,188 L-14,170Z','#e8433a',5)+R(-62,140,34,24,'#ffc629',4,4),hat:P('M-104,-50 C-112,-122 -60,-146 4,-144 C64,-146 116,-122 108,-50Z','#26335f')+R(-104,-72,212,22,'#ffc629',4,7)+P('M-92,-52 Q10,-36 116,-50 Q118,-36 96,-34 Q0,-28 -86,-38Z','#151c38',7)+C(6,-100,12,'#ffc629',5),...o});
add('guard_bored',guard({face:'bored',arms:'down'}),{hi:1});add('guard_side',guard({face:'side',arms:'down'}),{hi:1});add('guard_closed',guard({face:'closed',arms:'down'}),{hi:1});
add('adm_shout',ADM({face:'shout',arms:'up',extra:sweat+P('M14,18 Q-20,4 -56,24 Q-46,32 -54,40 Q-14,36 14,26 Q40,36 84,40 Q74,32 82,24 Q48,4 14,18Z','#7a3d1c',6)}),{hi:1});
add('adm_worry',ADM({face:'worry',arms:'down',extra:sweat+stache}),{hi:1});
add('king_point',KING({face:'smug',arms:'point'}),{hi:1});add('king_bored',KING({face:'bored',arms:'hip'}),{hi:1});add('king_shout',KING({face:'shout',arms:'point'}),{hi:1});
add('builder',fig({skin:'#e8a877',torso:'#4f9a62',inner:P('M-56,120 H56 V320 H-56Z','#c98440',6),face:'worry',extra:sweat,hat:P('M-98,-20 Q-120,-60 -84,-70 M98,-20 Q122,-60 88,-70','none',16)+L('M-98,-16 Q-122,-60 -84,-68',18,'#9a9aa8')+L('M100,-16 Q124,-60 88,-68',18,'#9a9aa8'),arms:'no',front:P('M-150,150 L60,130 L76,290 L-136,312Z','#ffe9b8')+L('M-120,250 Q-40,296 46,232 M-36,262 V166 M-36,172 L10,222 H-36',6,'#2452b8')+C(-144,236,14)+C(70,216,14)}),{hi:1});
const cols=['#e8542f','#2fa39a','#ffc629','#8b3fa8','#5b8f3a','#d93673','#3a6fd0','#c98440'];
const HT=[scarf('#d93636'),wool('#2fa39a'),cap('#6b4127'),scarf('#2b6fd0'),wool('#ffc629'),P('M-100,-30 C-96,-110 -40,-112 4,-112 C60,-112 102,-100 106,-30 Q60,-70 10,-62 Q-50,-70 -100,-30Z','#8a4322')];
for(let i=0;i<6;i++){const o={skin:SK[i%5],torso:['#fff4e2','#e8542f','#5b8f3a','#ffe08a','#fff4e2','#3a6fd0'][i],inner:i%2?R(-95,240,190,70,'#4a2f4d')+R(-95,232,190,14,'#ffc629'):stripes(['#d93636','','#2fa39a','','#8b3fa8',''][i]||'#333'),hat:HT[i]};
 for(const l of ['r0','r1','r2'])add(`sail${i}_${l}`,fig({...o,face:['happy','shock','worry'][i%3],arms:'run',legs:l}));
 add(`sail${i}_panic`,fig({...o,face:'shock',arms:'up'}));add(`sail${i}_stand`,fig({...o,face:['happy','bored','smug'][i%3]}))}
for(let i=0;i<8;i++){const c=cols[i],hc=['#8a4322','#2a1c22','#e0a040','#c9c4cc','#5a3018','#2a1c22','#b5502a','#e0a040'][i];const w=i%2;
 add(`back${i}`,fig({skin:SK[i%5],torso:c,face:'none',hat:hairBack(hc)+(w?bun(hc):HT[i%5]),arms:i%3==0?'up':i%3==1?'wave':'down',tilt:i%2?4:-5,back:'',front:w?dress(c):R(-70,236,144,16,'#4a2f4d',0,5)}));
 add(`tour${i}`,fig({skin:SK[(i+2)%5],torso:c,inner:i%3==0?stripes('#fff'):R(-95,256,190,60,'#39466b'),face:['happy','shock','happy','side'][i%4],arms:i%2?'up':'point',hat:i%4==1?cap('#e8542f'):P('M-103,-8 C-118,-70 -84,-112 -30,-118 L20,-122 C86,-112 114,-50 107,-6 Q92,-50 52,-62 Q0,-40 -60,-60 Q-92,-44 -103,-8Z',hc,8)+(w?bun(hc):''),front:i%2?R(-44,-60+190,88,58,'#39304f',9,7)+C(0,159,19,'#8fd6ff',6)+L('M-44,134 L-30,80 M44,134 L30,80',5):''}));}
// fx
const raw=(k,vb,svg,w,h)=>SP[k]={vb,svg,w,h,raw:1};
raw('puff','-110 -110 220 220',P('M-80,30 q-30,-40 10,-60 q4,-50 54,-42 q40,-32 70,10 q46,8 30,56 q10,46 -40,42 q-30,34 -66,8 q-50,16 -58,-14Z','#fff',8),256,256);
raw('splash','-110 -130 220 240',P('M-90,100 Q-104,20 -60,-30 Q-58,20 -40,30 Q-40,-60 4,-116 Q-4,-30 18,24 Q36,-10 70,-50 Q56,20 62,34 Q84,20 98,4 Q96,60 90,100Z','#eafaff',8)+L('M-60,84 Q-64,50 -50,30 M4,80 Q-8,20 2,-30 M56,84 Q62,60 64,48',7,'#8fd6ff'),256,280);
raw('drop','-40 -60 80 110',P('M0,-50 Q36,4 24,26 Q0,54 -24,26 Q-36,4 0,-50Z','#bfeaff',8),96,132);
raw('bubble','-60 -60 120 120',C(0,0,48,'#bfeaff88',7)+L('M-24,-8 Q-20,-26 -4,-28',8,'#fff'),128,128);
raw('wind','-300 -170 600 340',P('M-250,60 q-40,-60 20,-90 q4,-70 84,-66 q50,-60 116,-14 q74,-10 76,56 q50,40 0,78 q-10,46 -72,38 q-60,44 -112,4 q-90,26 -112,-6Z','#fff',11)+L('M-40,-26 L-6,-10 M76,-12 L40,-6',11)+C(-22,8,9)+C(44,10,9)+C(66,46,15,I)+`<ellipse cx="20" cy="42" rx="22" ry="15" fill="#ffb3c7"/>`+L('M110,30 q60,-26 130,0 q40,16 50,-14 M110,54 h120 M116,76 q60,26 110,10',10,'#fff'),768,436);
raw('fish','-110 -70 220 140',P('M-60,0 L-104,-40 L-96,0 L-104,42Z','#ffc629',8)+P('M-66,0 Q-10,-62 60,-34 Q96,-14 98,2 Q90,26 50,38 Q-20,56 -66,0Z','#ff8a3c',8)+lid(50,-6)+L('M10,-40 Q-4,0 10,42',7)+L('M76,16 L92,14',6),256,164);
raw('fish2','-110 -70 220 140',P('M-60,0 L-104,-40 L-96,0 L-104,42Z','#8b6fe8',8)+P('M-66,0 Q-10,-62 60,-34 Q96,-14 98,2 Q90,26 50,38 Q-20,56 -66,0Z','#5fd0d8',8)+lid(50,-6)+L('M10,-40 Q-4,0 10,42',7)+L('M76,16 L92,14',6),256,164);
raw('sand','-150 -230 300 460',P('M-96,-170 H96 Q96,-60 22,0 Q96,60 96,170 H-96 Q-96,60 -22,0 Q-96,-60 -96,-170Z','#d8f2ff')+P('M-66,-90 H66 Q50,-40 0,-6 Q-50,-40 -66,-90Z','#ffc629',5)+P('M-80,164 Q-40,90 0,80 Q44,90 80,164Z','#ffc629',5)+L('M0,0 V90',7,'#ffc629')+R(-118,-208,236,40,'#a8562a',8,10)+R(-118,168,236,40,'#a8562a',8,10),320,490);
raw('cloud','-260 -130 520 260',`<path d="M-220,90 q-40,-70 30,-90 q10,-80 100,-66 q50,-70 130,-20 q70,-20 90,50 q90,10 80,126Z" fill="#fff"/><path d="M-214,92 q-20,-34 10,-48 q60,26 110,0 q60,34 120,-4 q70,30 130,-6 q52,12 52,58Z" fill="#b9cdf6"/>`,768,384);
raw('star','-60 -60 120 120',P('M0,-50 L12,-12 L50,0 L12,12 L0,50 L-12,12 L-50,0 L-12,-12Z','#fff7c0',5),128,128);
raw('sign','-330 -260 660 760',L('M0,200 V480',26)+L('M0,200 V480',12,'#9aa4b8')+R(-310,-240,620,440,'#fff',22,15)+R(-284,-214,568,110,'#e8433a',10,0)+`<g font-family="DejaVu Sans" font-weight="900" text-anchor="middle"><text y="-134" font-size="78" fill="#fff">PROIBIDO</text><text y="-22" font-size="58" fill="${I}">CORRER DE UM</text><text y="58" font-size="58" fill="${I}">LADO PRO OUTRO</text></g>`+L('M-200,130 H190 M-160,96 L-206,130 L-160,164 M150,96 L196,130 L150,164',15,'#e8433a'),1024,1180);
for(let i=0;i<4;i++)raw('conf'+i,'-30 -30 60 60',R(-18,-12,36,24,['#ffc629','#2b6fd0','#e8433a','#2fb4a6'][i],3,5),48,48);
export async function loadSprites(THREE){const out={};
 await Promise.all(Object.entries(SP).map(async([k,s])=>{const vb=s.raw?s.vb:'-260 -260 520 840',w=s.raw?s.w:s.hi?1024:512,h=s.raw?s.h:Math.round(w*840/520);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"><defs><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter></defs>${s.svg}</svg>`;
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);try{await im.decode()}catch(e){throw Error('svg '+k)}
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;const v=vb.split(' ').map(Number);out[k]={t,w:v[2],h:v[3],raw:!!s.raw}}));return out}
