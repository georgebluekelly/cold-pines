// Standalone mode: answers the site's /api calls from bundled data. No account, bookmarks stay on this device.
(()=>{const real=window.fetch.bind(window);
window.fetch=(url,opts)=>{const u=String(url);
if(u==='/api/stories')return real('data-stories.json').then(r=>r);
if(u==='/api/me')return Promise.resolve(new Response(JSON.stringify({signedIn:false}),{headers:{'Content-Type':'application/json'}}));
if(u.startsWith('/api/'))return Promise.resolve(new Response('{}',{status:503}));
return real(url,opts)}})();
