// Service worker do Hinário: guarda os arquivos no aparelho
// para o aplicativo funcionar sem internet.
//
// Como funciona: com internet, o aplicativo sempre busca a versão mais nova
// e guarda uma cópia. Sem internet, ele usa a cópia guardada.
const VERSAO = "hinario-v1";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./estilo.css",
  "./programa.js",
  "./hinos.js",
  "./capa.jpg",
  "./manifest.webmanifest",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./icone-maskable-512.png"
];

// Instalação: guarda todos os arquivos
self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(VERSAO).then(function (cache) {
      return cache.addAll(ARQUIVOS);
    })
  );
  self.skipWaiting();
});

// Ativação: apaga cópias de versões antigas
self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(
        nomes.filter(function (nome) {
          return nome !== VERSAO;
        }).map(function (nome) {
          return caches.delete(nome);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Quando a página pede um arquivo: tenta a internet; se não der, usa a cópia
self.addEventListener("fetch", function (evento) {
  const pedido = evento.request;
  const mesmoSite = new URL(pedido.url).origin === self.location.origin;

  if (pedido.method !== "GET" || !mesmoSite) {
    return;
  }

  evento.respondWith(
    fetch(pedido).then(function (resposta) {
      const copia = resposta.clone();
      caches.open(VERSAO).then(function (cache) {
        cache.put(pedido, copia);
      });
      return resposta;
    }).catch(function () {
      return caches.match(pedido).then(function (guardado) {
        return guardado || caches.match("./index.html");
      });
    })
  );
});
