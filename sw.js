/* Service worker do Redes com Paco.
   Suba a versão do CACHE a cada publicação que mude arquivos do app,
   para o navegador detectar a nova versão e avisar o aluno. */
const CACHE = "redes-com-paco-v12";
/* O ?v=12 nos essenciais é proposital: a instalação do novo service
   worker passa pelo fetch do service worker anterior, que responde
   cache-first. Sem a query, o precache novo guardaria os arquivos
   velhos e a atualização nunca chegaria à tela. Com a query, o
   cache anterior não casa e a rede entrega os arquivos novos. */
const ESSENTIAL = [
  "./index.html?v=12",
  "./styles.css?v=12",
  "./sync.js?v=12",
  "./app.js?v=12"
];
const OPTIONAL = [
  "./",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      /* Essenciais: se um falhar, a instalação falha e o navegador
         tenta de novo na próxima visita, em vez de ficar offline
         quebrado em silêncio. */
      await cache.addAll(ESSENTIAL);
      /* Opcionais: um ícone faltando não pode travar o app. */
      await Promise.allSettled(OPTIONAL.map((asset) => cache.add(asset)));
      /* Sem skipWaiting aqui: a nova versão espera o aluno aceitar
         pelo aviso no app, sem interromper aula em andamento.
         Na primeira instalação não há versão anterior, então ela
         ativa normalmente. */
    })
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

const OFFLINE_HTML = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redes com Paco — offline</title></head>
<body style="font-family:system-ui,sans-serif;padding:2rem;text-align:center">
<h1>📦 Você está offline</h1>
<p>Abra o Redes com Paco uma vez com internet para ele guardar o app neste aparelho. Depois disso, ele funciona offline.</p>
</body></html>`;

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  /* Firebase Auth/Firestore são outra origem: nunca interceptar nem
     cachear login, tokens ou progresso da nuvem no service worker. */
  if (url.origin !== self.location.origin) return;

  /* Páginas: rede primeiro, cache como reserva (offline).
     Só grava resposta boa: um 404 nunca envenena o index em cache. */
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE).then((cache) => cache.put("./index.html", copy)).catch(() => {})
            );
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match("./index.html");
          return cached || new Response(OFFLINE_HTML, {
            headers: { "Content-Type": "text/html; charset=utf-8" }
          });
        })
    );
    return;
  }

  /* Arquivos do app: cache primeiro, atualizando em segundo plano. */
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {})
            );
          }
          return response;
        })
        .catch(() => cached || new Response("", { status: 504, statusText: "Offline" }));
      return cached || network;
    })
  );
});
