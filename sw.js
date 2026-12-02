/* Service Worker Â· Micro-Apps Docentes
   - Precacheo de todo el "shell" y las micro-apps para uso offline.
   - Estrategia: network-first para HTML y datos (el contenido cambia a
     menudo, asÃ­ las actualizaciones ganan con red); cache-first para el
     resto (CSS, fuentes, imÃ¡genes).
   - La activaciÃ³n de la versiÃ³n nueva la decide el usuario (aviso en la
     app) mediante el mensaje SKIP_WAITING: nunca se queda con una versiÃ³n
     antigua ni interrumpe sin avisar. */
const CACHE = 'mh-microapps-v27';

const PRECACHE = [
  './', './index.html', './theme.css', './fonts.css',
  './data/apps_data.js', './manifest.webmanifest',
  // Portales de Evaluacion Continua
  './pasaporte_macro.html',
  './data/calificaciones_cifradas.js',
  './pasaporte_psll.html',
  './data/calificaciones_cifradas_psll.js',
  // PrÃ¡ctica EPD de MacroeconomÃ­a (ejercicios ilimitados)
  './practica_macro/', './practica_macro/index.html', './practica_macro/estilo.css',
  './practica_macro/core.js', './practica_macro/epd1.js', './practica_macro/epd2.js',
  './practica_macro/epd3.js', './practica_macro/epd4.js', './practica_macro/epd5.js', './practica_macro/epd6.js', './practica_macro/epd7.js', './practica_macro/examen.js', './practica_macro/cuenta.js', './practica_macro/config.js', './practica_macro/app.js',
  // Simuladores y recursos
  './simulador_clu.html',
  './macro_simulador_sesion_01.html',
  './macro_simulador_sesion_02.html',
  './macro_simulador_sesion_03.html',
  './macro_simulador_sesion_04.html',
  './macro_simulador_sesion_05.html',
  './simulador_sesion_06.html',
  './simulador_sesion_07.html',
  './macro_simulador_sesion_07.html',
  './simulador_sesion_08.html',
  './macro_simulador_sesion_10.html',
  './macro_simulador_sesion_11.html',
  './firma-dinero.html',
  './macro_is_cordel_lite.html',
  './macro_is_desplazamiento_lite.html',
  './balanza_proteccion.html',
  './viaje_desempleado.html',
  './mitos_realidades.html',
  './colocacion_adecuada.html',
  './caso_1.html',
  // Marca / iconos / fuentes
  './assets/isotipo_mh.svg', './assets/logo_mh.svg',
  './assets/icon-192.png', './assets/icon-512.png',
  './assets/fonts/inter-var.woff2', './assets/fonts/outfit-var.woff2'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE).catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // solo mismo origen

  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  const isData = url.pathname.endsWith('.html') || url.pathname.endsWith('apps_data.js') || url.pathname.includes('calificaciones_cifradas') || url.pathname.includes('/practica_macro/');

  if (isDoc || isData) {
    // network-first
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
  } else {
    // cache-first
    e.respondWith(
      caches.match(req).then((cached) =>
        cached ||
        fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        }).catch(() => cached)
      )
    );
  }
});
