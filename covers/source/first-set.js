// Makes the first three covers: Multimedia Expert, Creative Lead and Content Producer.
const {chromium}=require('playwright');const fs=require('fs');const path_=require('path');
const OUT=path_.join(process.env.OUT||path_.join(__dirname,'..'),'/');
const FONTS=path_.join(path_.dirname(require.resolve('@fontsource-variable/archivo/package.json')),'files/');fs.mkdirSync(OUT,{recursive:true});
const font=fs.readdirSync(FONTS).find(f=>/latin-full-normal/.test(f))||fs.readdirSync(FONTS).find(f=>/latin-wdth-normal/.test(f));
const F=fs.readFileSync(FONTS+font).toString('base64');
const W=1584,H=396;
const t=(x,y,s,txt,fill,o={})=>`<text x="${x}" y="${y}" font-size="${s}" fill="${fill}" style="font-weight:${o.w||700};font-stretch:${o.st||112}%;letter-spacing:${o.ls||'-0.01em'}" text-anchor="${o.a||'start'}">${txt}</text>`;
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
// 1 timeline
function timeline(){
 const bg='#0f3440',rail='#164453',cream='#fff6e4';let g=`<rect width="${W}" height="${H}" fill="${bg}"/>`;
 // ruler
 g+=`<rect y="206" width="${W}" height="190" fill="#0a2731"/>`;
 for(let x=8;x<W;x+=22){const b=((x-8)/22)%5===0;g+=`<rect x="${x}" y="206" width="2" height="${b?14:7}" fill="#4f7f8c"/>`}
 const rows=[[228,48],[280,48],[332,56]];rows.forEach(r=>g+=`<rect y="${r[0]}" width="${W}" height="${r[1]}" fill="${rail}"/>`);
 const clip=(x,w,r,c,l,d='#0f2a33')=>{const[y,h]=rows[r];return`<rect x="${x+1.5}" y="${y}" width="${w-3}" height="${h}" rx="5" fill="${c}"/><rect x="${x+1.5}" y="${y}" width="${w-3}" height="5" rx="2" fill="#fff" opacity=".35"/>`+(l?t(x+18,y+34,26,l,d,{w:650,st:100,ls:'0'}):'')};
 g+=clip(-10,250,0,'#f2b632')+clip(240,300,0,'#ff8a65')+clip(600,300,0,'#ff6f4e','Motion graphics')+clip(900,178,0,'#f2b632','AI video')+clip(1140,260,0,'#ff6f4e','Color grading')+clip(1400,220,0,'#ffc9a8');
 g+=clip(60,420,1,'#74d0c0')+clip(520,222,1,'#74d0c0','Brand films')+clip(742,300,1,'#bfe8d8','Explainer videos')+clip(1122,208,1,'#74d0c0','Social reels')+clip(1330,300,1,'#bfe8d8','Video ads');
 // audio
 const[ay]=rows[2];g+=`<rect x="0" y="${ay}" width="${W}" height="56" fill="#1d5a6b"/>`;let p='';for(let x=4;x<W;x+=6){const e=.25+.75*Math.abs(Math.sin(x/97)*Math.cos(x/41+1));const h=6+44*e*(.45+.55*rnd());p+=`<rect x="${x}" y="${ay+28-h/2}" width="3.4" height="${h}" rx="1.7" fill="#9fdcea"/>`}g+=p;
 // transition + keyframes
 // playhead
 g+=`<rect x="1098" y="206" width="4" height="190" fill="${cream}"/><path d="M1084 194h32v16l-16 16-16-16z" fill="${cream}"/>`;
 g+=t(566,104,88,'Multimedia Expert',cream,{w:750})+t(569,160,37,'Creative lead and content producer, working with AI',cream,{w:450,st:100,ls:'0'});
 return g}
// scene used in 2
const scene=(id,x,y,w,h,cx,cy,k)=>{ // scene coords centred on (0,0)
 return`<g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x+w/2-cx*k} ${y+h/2-cy*k}) scale(${k})">
 <rect x="-600" y="-500" width="1200" height="1000" fill="#7fd3e6"/><rect x="-600" y="-60" width="1200" height="600" fill="#c9eef0"/>
 <circle cx="95" cy="-95" r="62" fill="#fff3c4"/>
 <path d="M-600 40C-420-40-330-70-210-20S-10 60 110-10 330-90 600 10V500H-600z" fill="#4aa9a0"/>
 <path d="M-600 110C-380 40-250 60-120 100S180 120 300 60 480 40 600 70V500H-600z" fill="#1f7a78"/>
 <path d="M-600 190C-400 150-200 130 0 160S400 190 600 140V500H-600z" fill="#0f4a52"/>
 <path d="M-40 500C-30 330 60 300 20 235S-60 180-10 158l14 1C-30 185 60 205 84 245S120 330 160 500z" fill="#ffe2a0"/>
 <g transform="translate(0 70)"><path d="M-22 92l-3 96h20l5-70 5 70h20l-3-96z" fill="#1c2f3a"/><path d="M-30 186h26v11h-34q0-9 8-11zM30 186H4v11h34q0-9-8-11z" fill="#0b1a20"/>
 <path d="M-26 6q-20 4-22 28l-6 58q0 9 8 9t9-8l8-46zM26 6q20 4 22 28l6 58q0 9-8 9t-9-8l-8-46z" fill="#c7351f"/><circle cx="-46" cy="102" r="8" fill="#b9774e"/><circle cx="46" cy="102" r="8" fill="#b9774e"/>
 <path d="M-34 100q-4-60 2-84 6-13 20-13h24q14 0 20 13 6 24 2 84z" fill="#e8432e"/><rect x="-9" y="-12" width="18" height="18" fill="#a5663f"/><rect x="-24" y="16" width="48" height="66" rx="13" fill="#ffc21c"/><path d="M-24 50h48v19q0 13-13 13h-22q-13 0-13-13z" fill="#e59a00"/><rect x="-8" y="8" width="16" height="12" rx="5" fill="none" stroke="#b97a00" stroke-width="4"/>
 <circle cy="-30" r="22" fill="#b9774e"/><path d="M-23-32a23 23 0 0 1 46 0q0 12-6 18-8 5-17 5t-17-5q-6-6-6-18z" fill="#1a1512"/></g>
 </g></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#141414" stroke-width="5"/></g>`};
function lead(){
 const bg='#ffc21c',ink='#141414';let g=`<rect width="${W}" height="${H}" fill="${bg}"/>`;
 g+=t(566,132,70,'Creative Lead',ink,{w:780,st:108})+t(569,190,35,'Campaign films, brand video',ink,{w:500,st:100,ls:'0'})+t(569,234,35,'and motion, cut for every screen',ink,{w:500,st:100,ls:'0'});
 g+=scene('s1',1130,40,254,143,82,22,.62)+scene('s2',1231,203,153,153,14,42,.72)+scene('s3',1404,40,150,316,8,70,1.02);
 return g}
// 3 script to screen
function producer(){
 const D=1190,blue='#1d3bd8',w='#fff';let g=`<defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f2503b"/><stop offset=".7" stop-color="#ffb648"/></linearGradient><clipPath id="L"><rect width="${D}" height="${H}"/></clipPath><clipPath id="R"><rect x="${D}" width="${W-D}" height="${H}"/></clipPath></defs>`;
 const ridge=[ [[-20,300],[90,250],[170,280],[300,215],[420,275],[560,300],[700,262],[800,290],[930,236],[1040,276],[1130,226],[1230,170],[1330,232],[1420,196],[1600,250]],
  [[-20,350],[120,310],[260,336],[400,300],[540,340],[690,318],[850,346],[980,306],[1120,322],[1260,268],[1380,300],[1500,262],[1600,290]],
  [[-20,392],[200,366],[420,380],[640,364],[860,384],[1080,352],[1290,336],[1450,344],[1600,328]] ];
 const path=(p,close)=>'M'+p.map(a=>a.join(' ')).join('L')+(close?`L1600 400L-20 400z`:'');
 g+=`<g clip-path="url(#L)"><rect width="${W}" height="${H}" fill="${blue}"/>`;
 for(let x=0;x<D;x+=44)g+=`<rect x="${x}" width="1" height="${H}" fill="#fff" opacity=".13"/>`;for(let y=0;y<H;y+=44)g+=`<rect y="${y}" width="${D}" height="1" fill="#fff" opacity=".13"/>`;
 ridge.forEach((r,i)=>{g+=`<path d="${path(r,1)}" fill="${blue}"/>`;const nx=ridge[i+1];r.forEach((a,j)=>{if(nx){const b=nx[Math.min(nx.length-1,Math.round(j*nx.length/r.length))];g+=`<path d="M${a}L${b}" stroke="#fff" stroke-width="1.2" opacity=".45"/>`}});g+=`<path d="${path(r)}" fill="none" stroke="#fff" stroke-width="2.6"/>`;r.forEach(a=>g+=`<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="${blue}" stroke="#fff" stroke-width="2.4"/>`)});
 g+=`</g><g clip-path="url(#R)"><rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="1330" cy="150" r="74" fill="#fff0c2"/>`;
 g+=`<path d="${path(ridge[0],1)}" fill="#c23a4b"/><path d="${path(ridge[1],1)}" fill="#7a2450"/><path d="${path(ridge[2],1)}" fill="#2c1238"/>`;
 // camera on tripod
 g+=`<g transform="translate(1446 214)" fill="#1a0a24"><path d="M-6 54h12l44 84h-13L0 72l-37 66h-13z"/><rect x="-4" y="54" width="8" height="84"/><rect x="-20" y="42" width="40" height="13" rx="3"/><rect x="-44" y="-12" width="84" height="54" rx="6"/><path d="M-44 2l-34-14v54l34-14z"/><rect x="-92" y="-18" width="16" height="66" rx="3"/><circle cx="-14" cy="-34" r="23"/><circle cx="32" cy="-28" r="17"/><rect x="40" y="0" width="26" height="16" rx="3"/><circle cx="-14" cy="-34" r="7" fill="#ffb648"/><circle cx="32" cy="-28" r="5" fill="#ffb648"/></g></g>`;
 g+=`<rect x="${D-2.5}" width="5" height="${H}" fill="#fff"/><circle cx="${D}" cy="126" r="25" fill="#fff"/><path d="M${D-6} 116l-9 10 9 10M${D+6} 116l9 10-9 10" fill="none" stroke="${blue}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
 g+=t(563,98,63,'Content Producer',w,{w:760,st:108})+t(565,152,35,'From script to screen, with AI',w,{w:480,st:100,ls:'0'})+t(565,196,35,'in the workflow',w,{w:480,st:100,ls:'0'});
 return g}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});
for(const[n,f]of[['cover-1-multimedia-expert',timeline],['cover-2-creative-lead',lead],['cover-3-content-producer',producer]]){
 await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${F});font-weight:100 900;font-stretch:62% 125%}body{margin:0}svg{display:block;font-family:A}</style><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${f()}</svg>`);
 await p.evaluate(()=>document.fonts.ready);const o=await p.evaluate(()=>[...document.querySelectorAll('text')].map(t=>[t.textContent,Math.round(t.getBBox().x),Math.round(t.getBBox().x+t.getBBox().width)]));
 await p.screenshot({path:OUT+n+'.png'});console.log(n,JSON.stringify(o))}
await b.close()})()
