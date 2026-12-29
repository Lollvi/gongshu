// 先用手机里存的，存的里没有才联网。网页内容一变，版本号就变，会自动换新。
const V='gongshu-76562cdf46',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// 网页本身必须存好；图标之类存不下也不影响使用。no-cache：内容没变就用刚下载的那份，不重复下载。
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map((f,i)=>{const p=c.add(new Request(f,{cache:'no-cache'}));return i?p.catch(()=>{}):p}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gongshu-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
