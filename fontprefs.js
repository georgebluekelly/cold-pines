(function(){
const FONTS={
'Newsreader':'"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,serif',
'DM Sans':'"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif',
'Young Serif':'"Young Serif",Georgia,serif',
'Caslon Antique':'"Caslon Antique",Georgia,serif',
'Kelmscott Roman':'"Kelmscott Roman",Georgia,serif',
'Typography Times':'"Typography Times","Times New Roman",serif',
'Happy Times':'"Happy Times","Times New Roman",serif',
'Nimbus Roman':'"Nimbus Roman","Times New Roman",serif',
'Palatino':'"Palatino Linotype",Palatino,"Book Antiqua",serif',
'Baskerville':'Baskerville,"Baskerville Old Face","Libre Baskerville",Georgia,serif',
'Garamond':'Garamond,"EB Garamond","Apple Garamond",Georgia,serif',
'Didot':'Didot,"Bodoni 72","Bodoni MT",Georgia,serif',
'Hoefler Text':'"Hoefler Text","Iowan Old Style",Georgia,serif',
'Times New Roman':'"Times New Roman",Times,serif',
'Cambria':'Cambria,"Iowan Old Style",Georgia,serif',
'Avenir':'"Avenir Next",Avenir,"Segoe UI",sans-serif',
'Helvetica':'"Helvetica Neue",Helvetica,Arial,sans-serif',
'Gill Sans':'"Gill Sans","Gill Sans MT",Calibri,sans-serif',
'Trebuchet':'"Trebuchet MS",Tahoma,sans-serif',
'Verdana':'Verdana,Geneva,sans-serif',
'Optima':'Optima,Candara,"Segoe UI",sans-serif',
'Courier':'"Courier New",Courier,monospace',
'Typewriter':'"American Typewriter","Courier New",monospace',
'Caveat':'"Caveat","Segoe Script",cursive',
'Georgia':'Georgia,"Times New Roman",serif',
'System sans':'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
'System mono':'ui-monospace,Menlo,Consolas,monospace'};
const DEF={app:'DM Sans',head:'Newsreader',read:'Newsreader',appSize:100,headSize:100,readSize:100};
let p=Object.assign({},DEF);
try{Object.assign(p,JSON.parse(localStorage.getItem('cp-fonts')||'{}'))}catch{}
function apply(){const r=document.documentElement.style;
r.setProperty('--sans',FONTS[p.app]||FONTS[DEF.app]);
r.setProperty('--head',FONTS[p.head]||FONTS[DEF.head]);
r.setProperty('--serif',FONTS[p.read]||FONTS[DEF.read]);
r.setProperty('--app-scale',p.appSize/100);r.setProperty('--head-scale',p.headSize/100);r.setProperty('--read-scale',p.readSize/100)}
function save(){try{localStorage.setItem('cp-fonts',JSON.stringify(p))}catch{}apply()}
const opts=v=>Object.keys(FONTS).map(n=>`<option${n===v?' selected':''}>${n}</option>`).join('');
const sel=(k,t)=>`<label>${t}<select data-fk="${k}">${opts(p[k])}</select></label>`;
const grp=(k,sk,t,sample)=>`<div class="fs-card"><div class="fs-top"><span class="fs-t">${t}</span><div class="fs-step"><button data-fm="${sk}" aria-label="Smaller ${t}">−</button><b data-fv="${sk}">${p[sk]}%</b><button data-fp="${sk}" aria-label="Larger ${t}">+</button></div></div><select data-fk="${k}" aria-label="${t} font">${opts(p[k])}</select><div class="fs-prev" data-pv="${k}" style="font-family:${FONTS[p[k]]}">${sample}</div></div>`;
window.CPFonts={apply,
panel(){return `<div class="fontset"><div class="fs-card fs-all"><span class="fs-t">One font for everything</span><select data-fall><option value="">Choose a font…</option>${Object.keys(FONTS).map(n=>`<option>${n}</option>`).join('')}</select></div>${grp('app','appSize','App','Menus, buttons and labels')}${grp('head','headSize','Headings','The Long Dark Road')}${grp('read','readSize','Story text','The call came in a little after midnight.')}<div class="fs-row"><button data-freset>Reset to default</button></div></div>`},
bind(root){const q=s=>root.querySelectorAll(s);
const pv=k=>q(`[data-pv="${k}"]`).forEach(e=>e.style.fontFamily=FONTS[p[k]]);
q('[data-fk]').forEach(e=>e.onchange=()=>{p[e.dataset.fk]=e.value;save();pv(e.dataset.fk)});
q('[data-fall]').forEach(e=>e.onchange=()=>{if(!e.value)return;p.app=p.head=p.read=e.value;save();q('[data-fk]').forEach(x=>x.value=e.value);['app','head','read'].forEach(pv)});
const step=(k,d)=>{p[k]=Math.max(80,Math.min(150,p[k]+d));q(`[data-fv="${k}"]`).forEach(x=>x.textContent=p[k]+'%');save()};
q('[data-fm]').forEach(e=>e.onclick=()=>step(e.dataset.fm,-5));
q('[data-fp]').forEach(e=>e.onclick=()=>step(e.dataset.fp,5));
q('[data-freset]').forEach(e=>e.onclick=()=>{p=Object.assign({},DEF);save();location.reload()})}};
apply();
})();
