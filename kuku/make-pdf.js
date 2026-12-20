const {chromium}=require('playwright');const fs=require('fs');
const F='/tmp/claude-0/s/396914153984/scratchpad/fnt/package/files/';
const ff=w=>['japanese','latin'].map(s=>`@font-face{font-family:Z;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(F+`zen-maru-gothic-${s}-${w}-normal.woff2`).toString('base64')})}`).join('');
let seed=20261220;const r=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const N=30,days=[];
for(let d=0;d<5;d++){
  let pool=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)if(a>1||r()<.35)pool.push([a,b]);
  const ps=shuf(pool).slice(0,N);
  const kinds=shuf([...Array(18).fill('s'),...Array(6).fill('A'),...Array(6).fill('B')]);
  days.push(ps.map(([a,b],i)=>({a,b,k:kinds[i]})));
}
const ans=p=>p.k==='s'?p.a*p.b:p.k==='A'?p.a:p.b;
const B=(p,show)=>`<span class="bx">${show?ans(p):''}</span>`;
const eq=(p,show)=>p.k==='s'?`${p.a} × ${p.b} ＝ ${B(p,show)}`:p.k==='A'?`${B(p,show)} × ${p.b} ＝ ${p.a*p.b}`:`${p.a} × ${B(p,show)} ＝ ${p.a*p.b}`;
const page=(ps,d)=>`<section class="pg"><header><h1>九九 れんしゅう <span>${d+1}日め</span></h1><div class="info"><span>　　月　　日</span><span>なまえ<i></i></span><span class="sc">　　／${N}</span></div></header>
<p class="hint">□に あてはまる かずを かこう。</p>
<ol>${ps.map((p,i)=>`<li><b>${i+1}</b><span class="q">${eq(p,false)}</span></li>`).join('')}</ol>
<footer>できたら おうちの人に まるつけしてもらおう</footer></section>`;
const key=`<section class="pg key"><header><h1>こたえ</h1></header><div class="kg">${days.map((ps,d)=>`<div><h2>${d+1}日め</h2><ol>${ps.map((p,i)=>`<li><b>${i+1}</b><span class="q">${eq(p,true)}</span></li>`).join('')}</ol></div>`).join('')}</div></section>`;
const html=`<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><style>${ff(700)}${ff(900)}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Z,sans-serif;font-weight:700;color:#2b2118}
.pg{width:210mm;height:297mm;padding:14mm 14mm 10mm;display:flex;flex-direction:column;page-break-after:always}
header{border-bottom:2.5px solid #f2542d;padding-bottom:4mm}
h1{margin:0;font-size:30px;font-weight:900}h1 span{background:#f2542d;color:#fff;border-radius:999px;padding:1px 14px;font-size:22px;margin-left:8px;vertical-align:4px}
.info{display:flex;gap:10mm;margin-top:3mm;font-size:16px;align-items:end}.info i{display:inline-block;width:55mm;border-bottom:1.5px solid #2b2118;margin-left:3mm}
.sc{margin-left:auto;border:2px solid #f2542d;border-radius:8px;padding:2mm 4mm}
.hint{margin:4mm 0 2mm;font-size:15px;color:#6b5848}
ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(15,1fr);column-gap:10mm;flex:1}
li{display:flex;align-items:center;gap:4mm;border-bottom:1px dashed #d8c9ad;font-size:25px;font-variant-numeric:tabular-nums}
li b{font-size:13px;color:#9a8670;width:7mm;text-align:right}
.bx{display:inline-flex;width:16mm;height:11.5mm;border:2px solid #2b2118;border-radius:6px;vertical-align:middle;align-items:center;justify-content:center}
footer{text-align:center;font-size:13px;color:#9a8670;padding-top:3mm}
.key .kg{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm 6mm;margin-top:4mm}
.key h2{margin:0 0 1mm;font-size:16px;color:#f2542d}
.key ol{flex:none;grid-template-rows:repeat(15,auto);column-gap:3mm}.key li{font-size:13px;gap:1.5mm;border:0;line-height:1.55}.key li b{font-size:9px;width:4mm}
.key .bx{width:auto;height:auto;border:0;color:#e0301e;font-weight:900;text-decoration:underline}
</style></head><body>${days.map(page).join('')}${key}</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'/home/user/claude/kuku/kuku-5days.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});
await p.setViewportSize({width:794,height:1123});await p.screenshot({path:'/tmp/claude-0/s/396914153984/scratchpad/p1.png'});
await p.evaluate(()=>window.scrollTo(0,0));const k=await p.$('.key');await k.screenshot({path:'/tmp/claude-0/s/396914153984/scratchpad/pk.png'});await b.close()})();
