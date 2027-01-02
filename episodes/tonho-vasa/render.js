// node render.js stills t1,t2.. | node render.js video w h part parts
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{const [,,mode,...a]=process.argv;const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const w=mode=='stills'?+(a[1]||540):+a[0],h=Math.round(w*16/9);const p=await b.newPage({viewport:{width:w,height:h}});p.on('console',m=>/error|THREE/i.test(m.text())&&console.log(m.text().slice(0,600)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html');const dur=await p.evaluate(([w,h])=>V.init(w,h),[w,h]);
const get=i=>p.evaluate(i=>V.frame(i).toDataURL('image/jpeg',.95).slice(23),i);
if(mode=='stills'){fs.mkdirSync('st',{recursive:true});for(const t of a[0].split(',')){const t0=Date.now();fs.writeFileSync(`st/${(+t).toFixed(2).padStart(5,'0')}.jpg`,Buffer.from(await get(Math.round(t*30)),'base64'));console.log(t,Date.now()-t0)}}
else{const part=+a[1],n=+a[2],N=Math.floor(dur*30);fs.mkdirSync('fr',{recursive:true});for(let i=part;i<N;i+=n){const f=`fr/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f)&&!a[3])continue;fs.writeFileSync(f,Buffer.from(await get(i),'base64'))}}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
