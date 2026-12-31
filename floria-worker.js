// Only the public, versioned application assets are cached. Drafts,
 // favoured plants, incoming URL fragments and cards remain in the page.
const VERSION='cbc72b3fc58ffab6';
const ROOT=self.registration.scope;
const FAMILY='floria-'+new URL(ROOT).pathname+'-';
const CACHE=FAMILY+VERSION;
const FILES=["mark.svg","floria-180.png","floria-192.png","floria-512.png","site.webmanifest","fonts/cormorant-cyrillic-italic.woff2","fonts/cormorant-cyrillic-normal.woff2","fonts/cormorant-latin-italic.woff2","fonts/cormorant-latin-normal.woff2","fonts/manrope-cyrillic-normal.woff2","fonts/manrope-latin-normal.woff2","thumbs/acacia.webp","thumbs/agapanthus.webp","thumbs/agrostemma.webp","thumbs/allium.webp","thumbs/alstro.webp","thumbs/amaryllis.webp","thumbs/ammi.webp","thumbs/anemone-peony.webp","thumbs/anemone.webp","thumbs/anthurium.webp","thumbs/apple.webp","thumbs/aquilegia.webp","thumbs/asiatic.webp","thumbs/asparagus.webp","thumbs/aster.webp","thumbs/astilbe.webp","thumbs/astrantia.webp","thumbs/azalea.webp","thumbs/balloon.webp","thumbs/bamboo.webp","thumbs/banksia.webp","thumbs/bat.webp","thumbs/bell.webp","thumbs/berry.webp","thumbs/bird.webp","thumbs/bluebell.webp","thumbs/bougainvillea.webp","thumbs/brassia.webp","thumbs/brunia.webp","thumbs/buttercup.webp","thumbs/cactus.webp","thumbs/calathea.webp","thumbs/calendula.webp","thumbs/california.webp","thumbs/calla.webp","thumbs/camellia.webp","thumbs/campion.webp","thumbs/candida.webp","thumbs/carnation.webp","thumbs/cattleya.webp","thumbs/celosia.webp","thumbs/cercis.webp","thumbs/chamomile.webp","thumbs/chickweed.webp","thumbs/chicory.webp","thumbs/chocolate.webp","thumbs/chrys.webp","thumbs/clematis.webp","thumbs/cleome.webp","thumbs/clivia.webp","thumbs/clover.webp","thumbs/cornflower.webp","thumbs/cosmos.webp","thumbs/cotton.webp","thumbs/crocosmia.webp","thumbs/crocus.webp","thumbs/crown.webp","thumbs/cyclamen.webp","thumbs/cymbidium.webp","thumbs/dahlia.webp","thumbs/daisy.webp","thumbs/dandelion.webp","thumbs/daylily.webp","thumbs/delphinium.webp","thumbs/dendrobium.webp","thumbs/dicentra.webp","thumbs/digitalis.webp","thumbs/double-lily.webp","thumbs/double-tulip.webp","thumbs/duet.webp","thumbs/dusty.webp","thumbs/echinacea.webp","thumbs/echinops.webp","thumbs/edelweiss.webp","thumbs/english.webp","thumbs/eremurus.webp","thumbs/eryngium.webp","thumbs/eucalyptus.webp","thumbs/eustoma.webp","thumbs/fern.webp","thumbs/fir.webp","thumbs/flame.webp","thumbs/flax.webp","thumbs/forget.webp","thumbs/forsythia.webp","thumbs/frangipani.webp","thumbs/freesia.webp","thumbs/fringed.webp","thumbs/fritillary.webp","thumbs/fuchsia.webp","thumbs/gaillardia.webp","thumbs/gallica.webp","thumbs/gardenia.webp","thumbs/gaura.webp","thumbs/gazania.webp","thumbs/gentian.webp","thumbs/gerbera.webp","thumbs/ginkgo.webp","thumbs/gladiolus.webp","thumbs/gloriosa.webp","thumbs/gloxinia.webp","thumbs/gomphrena.webp","thumbs/grass.webp","thumbs/gypsum.webp","thumbs/helenium.webp","thumbs/heliconia.webp","thumbs/hellebore.webp","thumbs/hibiscus.webp","thumbs/hip.webp","thumbs/honeysuckle.webp","thumbs/hops.webp","thumbs/hoya.webp","thumbs/hyacinth.webp","thumbs/hyacinthoides.webp","thumbs/hydrangea.webp","thumbs/hymenocallis.webp","thumbs/iceland.webp","thumbs/ilex.webp","thumbs/iris.webp","thumbs/ivy.webp","thumbs/ixia.webp","thumbs/jasmine.webp","thumbs/kandyk.webp","thumbs/kniphofia.webp","thumbs/lagurus.webp","thumbs/lantern.webp","thumbs/laurel.webp","thumbs/lavender.webp","thumbs/lewisia.webp","thumbs/lilac.webp","thumbs/lily.webp","thumbs/lotus.webp","thumbs/lunaria.webp","thumbs/lupine.webp","thumbs/magnolia.webp","thumbs/maidenhair.webp","thumbs/mallow.webp","thumbs/maple.webp","thumbs/marguerite.webp","thumbs/marigold.webp","thumbs/martagon.webp","thumbs/matthiola.webp","thumbs/meconopsis.webp","thumbs/medinilla.webp","thumbs/mimosa.webp","thumbs/mini-rose.webp","thumbs/mint.webp","thumbs/monstera.webp","thumbs/moonflower.webp","thumbs/morning.webp","thumbs/muscari.webp","thumbs/narcissus.webp","thumbs/nemophila.webp","thumbs/nerine.webp","thumbs/nigella.webp","thumbs/oat.webp","thumbs/olive.webp","thumbs/orchid.webp","thumbs/ornithogalum.webp","thumbs/palm.webp","thumbs/pampa.webp","thumbs/panicle.webp","thumbs/pansy.webp","thumbs/paper-botanica.webp","thumbs/paper-envelope.webp","thumbs/paper-kraft.webp","thumbs/paper-paris.webp","thumbs/paper-pleat.webp","thumbs/paper-seoul.webp","thumbs/paper-silk.webp","thumbs/paper-vellum.webp","thumbs/parachute.webp","thumbs/parrot.webp","thumbs/passion.webp","thumbs/peony.webp","thumbs/petunia.webp","thumbs/phlox.webp","thumbs/picotee.webp","thumbs/pieris.webp","thumbs/pincushion.webp","thumbs/pinks.webp","thumbs/pistachio.webp","thumbs/pocket.webp","thumbs/pod.webp","thumbs/poetic.webp","thumbs/pompon.webp","thumbs/poppy-pod.webp","thumbs/poppy.webp","thumbs/primrose.webp","thumbs/protea.webp","thumbs/quaking.webp","thumbs/rain-lily.webp","thumbs/ranunculus.webp","thumbs/ratibida.webp","thumbs/rose.webp","thumbs/rosemary.webp","thumbs/rowan.webp","thumbs/rudbeckia.webp","thumbs/ruscus.webp","thumbs/sakura.webp","thumbs/salal.webp","thumbs/salvia.webp","thumbs/sandersonia.webp","thumbs/scabiosa-pod.webp","thumbs/scabiosa.webp","thumbs/sedum.webp","thumbs/shooting-star.webp","thumbs/slipper.webp","thumbs/smoke.webp","thumbs/snapdragon.webp","thumbs/snowball.webp","thumbs/snowberry.webp","thumbs/snowdrop.webp","thumbs/solidago.webp","thumbs/spider.webp","thumbs/split-cup.webp","thumbs/spoon.webp","thumbs/spray-clove.webp","thumbs/spray-rose.webp","thumbs/star.webp","thumbs/statice.webp","thumbs/stellata.webp","thumbs/stipa.webp","thumbs/strawflower.webp","thumbs/succulent.webp","thumbs/summer-snow.webp","thumbs/sunflower.webp","thumbs/sweetpea.webp","thumbs/tanacetum.webp","thumbs/tie-lace.webp","thumbs/tie-organza.webp","thumbs/tie-silk.webp","thumbs/tie-twine.webp","thumbs/tie-velvet.webp","thumbs/tiger.webp","thumbs/tigridia.webp","thumbs/toad-lily.webp","thumbs/trollius.webp","thumbs/trumpet.webp","thumbs/tuberose.webp","thumbs/tulip.webp","thumbs/valley.webp","thumbs/vanda.webp","thumbs/vase-celadon.webp","thumbs/vase-clay.webp","thumbs/vase-crystal.webp","thumbs/vase-louise.webp","thumbs/vase-mist.webp","thumbs/vase-pedestal.webp","thumbs/vase-prism.webp","thumbs/vase-willow-blue.webp","thumbs/veronica.webp","thumbs/waterlily.webp","thumbs/waxflower.webp","thumbs/wheat.webp","thumbs/wildrose.webp","thumbs/williams.webp","thumbs/willow.webp","thumbs/willowcat.webp","thumbs/wisteria.webp","thumbs/zinnia.webp","ideas/0.webp","ideas/1.webp","ideas/10.webp","ideas/11.webp","ideas/12.webp","ideas/13.webp","ideas/14.webp","ideas/15.webp","ideas/16.webp","ideas/17.webp","ideas/18.webp","ideas/19.webp","ideas/2.webp","ideas/20.webp","ideas/21.webp","ideas/22.webp","ideas/23.webp","ideas/24.webp","ideas/25.webp","ideas/26.webp","ideas/27.webp","ideas/28.webp","ideas/29.webp","ideas/3.webp","ideas/30.webp","ideas/31.webp","ideas/32.webp","ideas/33.webp","ideas/34.webp","ideas/35.webp","ideas/36.webp","ideas/37.webp","ideas/38.webp","ideas/39.webp","ideas/4.webp","ideas/5.webp","ideas/6.webp","ideas/7.webp","ideas/8.webp","ideas/9.webp","ideas/cascade.webp","ideas/fan.webp","ideas/garden.webp","ideas/round.webp","media/blue.webp","media/dusk.webp","media/first.webp","media/garden.mp3","media/grove.webp","media/light.webp","media/window.webp","shades/blue.webp","shades/gold.webp","shades/ivory.webp","shades/mint.webp","shades/peach.webp","shades/pink.webp","shades/purple.webp","shades/red.webp","js/floria.js?v=fdbd6511f927","css/floria.css?v=3a37675ab365","index.html"];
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
