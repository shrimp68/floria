// Only the public, versioned application assets are cached. Drafts,
 // favoured plants, incoming URL fragments and cards remain in the page.
const VERSION='8bf31e3d9ee72031';
const ROOT=self.registration.scope;
const FAMILY='floria-'+new URL(ROOT).pathname+'-';
const CACHE=FAMILY+VERSION;
const FILES=["mark.svg","floria-180.png","floria-192.png","floria-512.png","site.webmanifest","fonts/cormorant-cyrillic-italic.woff2","fonts/cormorant-cyrillic-normal.woff2","fonts/cormorant-latin-italic.woff2","fonts/cormorant-latin-normal.woff2","fonts/manrope-cyrillic-normal.woff2","fonts/manrope-latin-normal.woff2","thumbs/acacia.webp","thumbs/allium.webp","thumbs/alstro.webp","thumbs/amaryllis.webp","thumbs/anemone.webp","thumbs/anthurium.webp","thumbs/apple.webp","thumbs/asiatic.webp","thumbs/asparagus.webp","thumbs/aster.webp","thumbs/astilbe.webp","thumbs/astrantia.webp","thumbs/bell.webp","thumbs/berry.webp","thumbs/bird.webp","thumbs/buttercup.webp","thumbs/cactus.webp","thumbs/calendula.webp","thumbs/california.webp","thumbs/calla.webp","thumbs/camellia.webp","thumbs/carnation.webp","thumbs/cattleya.webp","thumbs/chamomile.webp","thumbs/chickweed.webp","thumbs/chrys.webp","thumbs/clover.webp","thumbs/cornflower.webp","thumbs/cosmos.webp","thumbs/cotton.webp","thumbs/crocus.webp","thumbs/dahlia.webp","thumbs/daisy.webp","thumbs/daylily.webp","thumbs/delphinium.webp","thumbs/dicentra.webp","thumbs/digitalis.webp","thumbs/double-lily.webp","thumbs/double-tulip.webp","thumbs/dusty.webp","thumbs/echinacea.webp","thumbs/english.webp","thumbs/eucalyptus.webp","thumbs/eustoma.webp","thumbs/fern.webp","thumbs/flax.webp","thumbs/forget.webp","thumbs/frangipani.webp","thumbs/freesia.webp","thumbs/fuchsia.webp","thumbs/gardenia.webp","thumbs/gazania.webp","thumbs/gerbera.webp","thumbs/gladiolus.webp","thumbs/gloriosa.webp","thumbs/grass.webp","thumbs/gypsum.webp","thumbs/hellebore.webp","thumbs/hibiscus.webp","thumbs/hyacinth.webp","thumbs/hydrangea.webp","thumbs/iris.webp","thumbs/ivy.webp","thumbs/ixia.webp","thumbs/jasmine.webp","thumbs/lagurus.webp","thumbs/lantern.webp","thumbs/lavender.webp","thumbs/lilac.webp","thumbs/lily.webp","thumbs/lotus.webp","thumbs/lupine.webp","thumbs/magnolia.webp","thumbs/mallow.webp","thumbs/marigold.webp","thumbs/martagon.webp","thumbs/matthiola.webp","thumbs/mimosa.webp","thumbs/mini-rose.webp","thumbs/muscari.webp","thumbs/narcissus.webp","thumbs/nerine.webp","thumbs/olive.webp","thumbs/orchid.webp","thumbs/pansy.webp","thumbs/paper-botanica.webp","thumbs/paper-envelope.webp","thumbs/paper-kraft.webp","thumbs/paper-paris.webp","thumbs/paper-pleat.webp","thumbs/paper-seoul.webp","thumbs/paper-silk.webp","thumbs/paper-vellum.webp","thumbs/parrot.webp","thumbs/passion.webp","thumbs/peony.webp","thumbs/pincushion.webp","thumbs/pistachio.webp","thumbs/pompon.webp","thumbs/poppy.webp","thumbs/primrose.webp","thumbs/protea.webp","thumbs/ranunculus.webp","thumbs/rose.webp","thumbs/rudbeckia.webp","thumbs/ruscus.webp","thumbs/sakura.webp","thumbs/salal.webp","thumbs/scabiosa.webp","thumbs/snowball.webp","thumbs/snowdrop.webp","thumbs/star.webp","thumbs/succulent.webp","thumbs/sunflower.webp","thumbs/sweetpea.webp","thumbs/tanacetum.webp","thumbs/tie-lace.webp","thumbs/tie-organza.webp","thumbs/tie-silk.webp","thumbs/tie-twine.webp","thumbs/tie-velvet.webp","thumbs/tiger.webp","thumbs/trumpet.webp","thumbs/tulip.webp","thumbs/valley.webp","thumbs/veronica.webp","thumbs/waterlily.webp","thumbs/waxflower.webp","thumbs/wheat.webp","thumbs/wildrose.webp","thumbs/willow.webp","thumbs/wisteria.webp","thumbs/zinnia.webp","ideas/0.webp","ideas/1.webp","ideas/10.webp","ideas/11.webp","ideas/2.webp","ideas/3.webp","ideas/4.webp","ideas/5.webp","ideas/6.webp","ideas/7.webp","ideas/8.webp","ideas/9.webp","ideas/cascade.webp","ideas/fan.webp","ideas/garden.webp","ideas/round.webp","media/first.webp","media/garden.mp3","media/grove.webp","shades/blue.webp","shades/gold.webp","shades/ivory.webp","shades/mint.webp","shades/peach.webp","shades/pink.webp","shades/purple.webp","shades/red.webp","js/floria.js?v=2b749d28187f","css/floria.css?v=3793a0a59a47","index.html"];
const keys=new Set(FILES.map(x=>new URL(x,ROOT).href));
const index=new URL('index.html',ROOT).href;
async function precache(){
  const storage=await caches.open(CACHE);
  const items=Array.from(keys);
  let at=0;
  async function fill(){
    while(at<items.length){
      const src=items[at++];
      const request=new Request(src,{cache:'reload',credentials:'omit'});
      let response=await fetch(request).catch(()=>null);
      if(!response?.ok)response=await fetch(request);
      if(!response.ok||response.type==='opaque'||response.redirected)throw Error('Asset unavailable');
      await storage.put(src,response);
    }
  }
  await Promise.all(Array.from({length:6},fill));
}
self.addEventListener('install',event=>{
  event.waitUntil(precache().then(()=>self.skipWaiting()).catch(async e=>{await caches.delete(CACHE);throw e}));
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(FAMILY)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
function sound(response,range){
  return response.arrayBuffer().then(body=>{
    const len=body.byteLength;
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!match)return new Response(body,{status:200,headers:response.headers});
    const from=match[1]?Number(match[1]):Math.max(0,len-Number(match[2]));
    const to=match[1]&&match[2]?Math.min(len-1,Number(match[2])):len-1;
    if(to<from||from>=len)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}});
    return new Response(body.slice(from,to+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(to-from+1),'Content-Range':'bytes '+from+'-'+to+'/'+len}});
  });
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(ROOT))return;
  const url=new URL(req.url);
  const page=req.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(index).pathname);
  const src=page?index:url.href;
  if(!keys.has(src))return;
  event.respondWith((async()=>{
    const saved=await caches.match(src,{cacheName:CACHE});
    if(saved){
      if(url.pathname.endsWith('.mp3')&&req.headers.has('Range'))return sound(saved,req.headers.get('Range'));
      return saved;
    }
    return fetch(req);
  })());
});
