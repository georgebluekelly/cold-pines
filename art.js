// Cold Pines cover art: a unique black, red and cream graphic picture for every story, drawn from its id.
(()=>{
const RED='#e5262c',INK='#14110f',PAPER='#f1ebdd';
function rng(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pats=(id)=>`<defs>
<pattern id="s${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="14" height="14" fill="${PAPER}"/><rect width="14" height="6" fill="${INK}"/></pattern>
<pattern id="d${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${PAPER}"/><circle cx="8" cy="8" r="3.4" fill="${INK}"/></pattern>
<pattern id="z${id}" width="36" height="24" patternUnits="userSpaceOnUse"><rect width="36" height="24" fill="${RED}"/><path d="M0 18 9 6 18 18 27 6 36 18" fill="none" stroke="${INK}" stroke-width="7"/></pattern>
<pattern id="w${id}" width="40" height="18" patternUnits="userSpaceOnUse"><rect width="40" height="18" fill="${PAPER}"/><path d="M0 9Q10 0 20 9T40 9" fill="none" stroke="${INK}" stroke-width="5"/></pattern>
<pattern id="c${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${INK}"/><path d="M0 6H12" stroke="${PAPER}" stroke-width="2"/></pattern>
</defs>`;
function ridge(r,y0,amp,W,H,fill){const n=3+Math.floor(r()*3),pts=[];const ph=r()*6,fq=1+r()*2.2;
 let d=`M0 ${H} L0 ${y0}`;for(let x=0;x<=W;x+=20){const y=y0+Math.sin(x/W*Math.PI*fq+ph)*amp+Math.sin(x/W*Math.PI*fq*2.7+ph*2)*amp*.35;d+=` L${x} ${y.toFixed(1)}`}
 return `<path d="${d} L${W} ${H}Z" fill="${fill}"/>`}
window.coldPinesArt=function(story){
 const id=String(story.id||story.title||'x').replace(/[^a-z0-9]/gi,'').slice(0,12);
 const r=rng(String(story.id||story.title)),W=1200,H=800,kind=Math.floor(r()*3);
 const fills=[`url(#s${id})`,`url(#d${id})`,`url(#w${id})`,INK,`url(#c${id})`,`url(#z${id})`];
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${pats(id)}<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
 const sx=180+r()*840,sy=130+r()*170,sr=70+r()*80,sunRed=r()<.65;
 const body=()=>{let b='';
  b+=`<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sunRed?RED:INK}"/>`;
  for(let i=0,n=2+Math.floor(r()*4);i<n;i++){const bx=sx-260+r()*520,by=60+r()*180;b+=`<path d="M${bx} ${by}q12-14 24 0q12-14 24 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
  const layers=4+Math.floor(r()*3),pool=[...fills].sort(()=>r()-.5);
  for(let i=0;i<layers;i++){const y=300+i*(H-300)/layers+r()*30,amp=20+r()*60;let f=pool[i%pool.length];if(i===layers-1)f=INK;b+=ridge(r,y,amp,W,H,f)}
  if(r()<.7){const rx=100+r()*1000;b+=`<path d="M${rx} ${H} V${H-190-r()*80}" stroke="${INK}" stroke-width="6"/><path d="M${rx} ${H-250} q-70-10-95 30 q50-35 95-6 q45-29 95 6 q-25-40-95-30z" fill="${INK}"/>`}
  return b};
 if(kind===1){ // arch window on cream, red field behind
  s+=`<rect x="0" y="0" width="${W}" height="${H}" fill="${RED}"/><path d="M${W*.18} ${H} V${H*.42} a${W*.32} ${W*.32} 0 0 1 ${W*.64} 0 V${H}Z" fill="${PAPER}"/><clipPath id="k${id}"><path d="M${W*.18} ${H} V${H*.42} a${W*.32} ${W*.32} 0 0 1 ${W*.64} 0 V${H}Z"/></clipPath><g clip-path="url(#k${id})">${body()}</g>`;
 }else if(kind===2){ // red night block
  s+=`<rect width="${W}" height="${H}" fill="${INK}"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${PAPER}"/>${[...Array(26)].map(()=>`<circle cx="${r()*W}" cy="${r()*300}" r="${1+r()*3}" fill="${PAPER}"/>`).join('')}`;
  const layers=3+Math.floor(r()*3);for(let i=0;i<layers;i++){const y=330+i*(H-330)/layers+r()*30;s+=ridge(r,y,20+r()*55,W,H,[RED,`url(#c${id})`,`url(#d${id})`,`url(#z${id})`,PAPER][i%5])}s+=ridge(r,H-90,18,W,H,INK);
 }else{s+=body()}
 s+='</svg>';
 return 'data:image/svg+xml;utf8,'+encodeURIComponent(s);
};
})();
