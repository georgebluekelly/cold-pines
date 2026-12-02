// Cold Pines service worker: caches the app shell and stories so the app opens offline.
const V='cold-pines-20261202201942';
const SHELL=['./','index.html','style.css','fonts.css','fontprefs.js','app.js','art.js','story-layout.js','bar-hide.js','static-shim.js','data-stories.json','manifest.webmanifest','offline.html','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
'fonts/Newsreader-normal-latin.woff2','fonts/Newsreader-italic-latin.woff2','fonts/DMSans-normal-latin.woff2','fonts/Caveat-normal-latin.woff2','fonts/YoungSerif-Regular.ttf','fonts/KelmscottRoman.ttf','fonts/KelmscottRoman-Bold.ttf','fonts/TypographyTimes.ttf','fonts/HappyTimes.woff2','fonts/HappyTimes-Italic.woff2','fonts/NimbusRoman.otf','fonts/NimbusRoman-Italic.otf','fonts/NimbusRoman-Bold.otf','fonts/NimbusRoman-BoldItalic.otf','fonts/CaslonAntique.ttf','fonts/CaslonAntique-Italic.ttf','fonts/CaslonAntique-Bold.ttf','fonts/CaslonAntique-BoldItalic.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request; if(r.method!=='GET')return; const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('index.html').then(x=>x||caches.match('offline.html'))));return}
 if(u.origin===location.origin){
  // stories data: network first so new stories show up, cache as fallback
  if(u.pathname.endsWith('data-stories.json')){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x})));
 }else if(/\.(png|jpe?g|webp|avif|gif)(\?|$)/.test(u.pathname)||u.hostname==='images.unsplash.com'){
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put(r,c));return x}).catch(()=>hit)));
 }
});
