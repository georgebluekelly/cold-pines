(function(){
const FONTS={
'Newsreader':'"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,serif',
'DM Sans':'"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif',
'Young Serif':'"Young Serif",Georgia,serif',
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
const rng=(k,t)=>`<label><span>${t} · <b data-fv="${k}">${p[k]}%</b></span><input type="range" min="80" max="150" step="5" value="${p[k]}" data-fr="${k}"></label>`;
window.CPFonts={apply,
panel(){return `<div class="fontset"><h3>Fonts &amp; text size</h3>${sel('app','App font')}${sel('head','Heading font')}${sel('read','Reader font')}<div class="fs-row"><label style="min-width:180px">Use one font everywhere<select data-fall><option value="">Choose a font…</option>${Object.keys(FONTS).map(n=>`<option>${n}</option>`).join('')}</select></label></div>${rng('appSize','App text size')}${rng('headSize','Heading size')}${rng('readSize','Story text size')}<p class="fs-sample">The quick brown fox, set in your chosen fonts.</p><div class="fs-row"><button data-freset>Reset to default</button></div></div>`},
bind(root){const q=s=>root.querySelectorAll(s);
q('[data-fk]').forEach(e=>e.onchange=()=>{p[e.dataset.fk]=e.value;save()});
q('[data-fall]').forEach(e=>e.onchange=()=>{if(!e.value)return;p.app=p.head=p.read=e.value;save();q('[data-fk]').forEach(x=>x.value=e.value)});
q('[data-fr]').forEach(e=>e.oninput=()=>{p[e.dataset.fr]=+e.value;root.querySelector(`[data-fv="${e.dataset.fr}"]`).textContent=e.value+'%';save()});
q('[data-freset]').forEach(e=>e.onclick=()=>{p=Object.assign({},DEF);save();location.reload()})}};
apply();
})();
