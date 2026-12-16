// 物理大樓 離線快取。更新內容時把 VERSION 加 1，學生下次開啟就會拿到新版。
const VERSION="v120";
const CACHE="physics-building-"+VERSION;
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "icons/apple-touch-icon.png",
 "vendor/three.min.js",
 "vendor/react.production.min.js",
 "vendor/react-dom.production.min.js",
 "vendor/chart.umd.min.js",
 "sims/b-ampere-rule.html",
 "sims/b-blackbody.html",
 "sims/b-bohr.html",
 "sims/b-brownian.html",
 "sims/b-coulomb-field.html",
 "sims/b-davisson.html",
 "sims/b-doppler-circle.html",
 "sims/b-doppler-linear.html",
 "sims/b-doppler-shm.html",
 "sims/b-electron-slit.html",
 "sims/b-electroscope.html",
 "sims/b-em-spectrum.html",
 "sims/b-energy-conservation.html",
 "sims/b-franck-hertz.html",
 "sims/b-free-fall.html",
 "sims/b-friction.html",
 "sims/b-galileo-incline.html",
 "sims/b-gas-temperature.html",
 "sims/b-gravity-weight.html",
 "sims/b-joule-equivalent.html",
 "sims/b-kepler.html",
 "sims/b-lenz-galvanometer.html",
 "sims/b-light-interference.html",
 "sims/b-magnetic-field.html",
 "sims/b-mass-energy.html",
 "sims/b-microphone.html",
 "sims/b-motion-graphs.html",
 "sims/b-motor-generator.html",
 "sims/b-nucleus-quark.html",
 "sims/b-pendulum.html",
 "sims/b-perrin.html",
 "sims/b-photoelectric.html",
 "sims/b-power-generation.html",
 "sims/b-rutherford.html",
 "sims/b-scale-prefix.html",
 "sims/b-si-units.html",
 "sims/b-snell-refraction.html",
 "sims/b-spectra.html",
 "sims/b-work-energy.html",
 "sims/comp-double-spring.html",
 "sims/comp-wilberforce.html",
 "sims/e1-blocks.html",
 "sims/e1-bowl.html",
 "sims/e1-dimensional-analysis.html",
 "sims/e1-force-composition.html",
 "sims/e1-horizontal-projectile.html",
 "sims/e1-incline-pulley.html",
 "sims/e1-newton-second-law.html",
 "sims/e1-oblique-projectile.html",
 "sims/e1-plane-motion.html",
 "sims/e1-plane-vectors.html",
 "sims/e1-relative-motion.html",
 "sims/e1-secant-tangent.html",
 "sims/e1-three-body.html",
 "sims/e1-ticker-tape.html",
 "sims/e1-type-a-uncertainty.html",
 "sims/e1-type-b-uncertainty.html",
 "sims/e1-uncertainty-propagation.html",
 "sims/e1-uniform-accel.html",
 "sims/e1-vt-area-chase.html",
 "sims/e2-orbit.html",
 "sims/e2-semicircle.html",
 "sims/e3-air-column.html",
 "sims/e3-beats.html",
 "sims/e3-ripple.html",
 "sims/e4-induction.html",
 "sims/e4-loop-field.html",
 "sims/e5-davisson.html",
 "sims/e5-neutron.html",
 "sims/j-balance.html",
 "sims/j-boiling-diffusion.html",
 "sims/j-chromatography.html",
 "sims/j-concentration.html",
 "sims/j-density.html",
 "sims/j-displacement-volume.html",
 "sims/j-gas-prep.html",
 "sims/j-period-frequency-speed.html",
 "sims/j-power-phase.html",
 "sims/j-ruler-reading.html",
 "sims/j-separation.html",
 "sims/j-sound-speed.html",
 "sims/j-wave-types.html"
];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith("physics-building-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  if(u.origin===location.origin){
    // 同網域：先用快取（離線可用），背景更新
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
      const net=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>hit);
      return hit||net;
    }));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    // 字型：有網路時存一份，離線時用存的
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r;}))));
  }
});
