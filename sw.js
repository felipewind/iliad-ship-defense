// O jogo antigo ficava guardado no aparelho e abriria sem passar pela página nova.
// Este arquivo toma o lugar do antigo e apaga o que estava guardado. Não interrompe
// uma partida em andamento: a próxima abertura já cai na página que leva ao endereço novo.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    (async () => {
      const escopo = self.registration.scope;
      for (const nome of await caches.keys()) if (nome.includes(escopo)) await caches.delete(nome);
      await self.registration.unregister();
    })(),
  );
});
