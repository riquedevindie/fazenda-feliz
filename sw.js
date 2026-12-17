/* Gerado pelo build com versão e integridade de todos os arquivos. */
const VERSAO = "b9fea87107a156eddade";
const ARQUIVOS = [["assets/GLTFLoader-BSd9jUQA.js","sha256-5QXripVAsDpOB1UrOV1fK8TVdX4Uzc68iehharOvehY="],["assets/audio/noite-neon.mp3","sha256-7UTOFYfMCEB9mCbmuT1c8eX1iOWRfiKeawXadSMN/0k="],["assets/cidade-Cmyb5IIj.js","sha256-rmZuf5iwZJs3wt4D+MuB3QP6/hz+y3/DiqNnzxRNe94="],["assets/fazendeiro-BgByycwI.webp","sha256-DOgAIMGOJmg2IlZ5hizNvnHXpOxFi89Zt3SVsqMNF7U="],["assets/index-Chc9WO9S.js","sha256-8mo0xa62uS8yeviKrTS/FUa/LeIz/vhSy7bqg7tzu48="],["assets/main-WfLM-HPs.js","sha256-e+M0/7syNVhI6Ssj68GXr7LrjFxL4UM2VXT3LLqhxnA="],["assets/main-mCtnSZOr.css","sha256-C1I07l212a9O+5PoW62AgoupAkdhTkIaMjMrgieCKkk="],["assets/models/abobora_madura.glb","sha256-ftp/w4K93Z5RTNxg/aCDROJGOW/Py/TibDiUzCCq+Z4="],["assets/models/arvore_copa.glb","sha256-iNbSGiUZCll9U5ZiOujDARZlxmKWqNY+sDtUeVogSu8="],["assets/models/canteiro_terra.glb","sha256-3rMS8hTSykOp+d9GifBcJaqbAfcprUFMTg6NjAsFucE="],["assets/models/casa_fazendeiro.glb","sha256-wVWNa4GkO2vaBlGoCUTLRRaApzVCVp4lMh85tALOnWY="],["assets/models/celeiro_vermelho.glb","sha256-qnLCXJ9ncm6yRWcg9/rZoCnmnRPkWI0oErfG46euzIQ="],["assets/models/cenoura_madura.glb","sha256-k51kzPqgYbuCOI0v7pfCWTahp4pLrWjSv98cIhZhrlQ="],["assets/models/cerca_madeira_2m.glb","sha256-RgpFJMv/PU1XsdZJjC0MjXbtJZtGoGl2BvuIV/uump0="],["assets/models/galinha.glb","sha256-LNRjlBDcZ23Yb4uH3okr1AUaX5Pof/fnXA3guCvdLK4="],["assets/models/macieira.glb","sha256-4AMnk8A58VakS32GO+g6xolgLgeTs12kSCJ5GEBt4v0="],["assets/models/milho_maduro.glb","sha256-JdaHf+WJniyUk8YEc4EEm1/ddUOClc893a+57+Ba/tI="],["assets/models/poco_pedra.glb","sha256-lK2FyK871rXnXskIukrHn3+JC4pmHBWBZh5+emt6XHY="],["assets/three-core-DHFuoab7.js","sha256-zV3TbcbZlWdl/camS8cFxaJVRqkTxXPLhdT2HE403qc="],["assets/three-renderer-CflCX6Yo.js","sha256-Uf9pCMhEO9HrLtQl5Godb2Cj/ApEFFpJ8/r3b4+1BBw="],["icons/apple-touch.png","sha256-rMw9bfdASPGOZvMViYVr/yfl5nqQpkMwXnM8x+POh6M="],["icons/fazenda-192.png","sha256-gc3aEjs2rD95oXHkOqyFR3LHkJVwuTOrSC2U2MRIodg="],["icons/fazenda-512.png","sha256-KgJabozUbj9wf7JI5V/P69oH/fth3/3CyNY9XyThYlg="],["icons/fazenda-maskable.png","sha256-KgJabozUbj9wf7JI5V/P69oH/fth3/3CyNY9XyThYlg="],["icons/fazenda.svg","sha256-kj00F6IbPYIZz/rlbIeA5c+ogS1fiPOwdvNkgS9T110="],["index.html","sha256-ggtbkkLIRluQBnR0/GecrmwBTb/rJNF7Dl0pR2xjx3Q="],["manifest.webmanifest","sha256-exkwNu2II8NjNs14t9il02dja9WIBHu59zZnW9NK2w0="]];
const scope = new URL(self.registration.scope);
const prefix = 'fazenda-feliz-pwa:' + scope.pathname + ':';
const nome = prefix + VERSAO;
const index = new URL('index.html', scope).href;
const recursos = new Map(ARQUIVOS.map(([p, hash]) => [new URL(p, scope).href, hash]));

function avisar(mensagem) {
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients =>
    clients.filter(c => c.url.startsWith(scope.href)).forEach(c => c.postMessage(mensagem)));
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(nome);
  try {
    // Cache novo só entra em serviço quando TODOS os recursos integram a mesma build.
    const entradas = [...recursos.entries()];
    for (let i = 0; i < entradas.length; i += 4) {
      const lote = await Promise.allSettled(entradas.slice(i, i + 4).map(async ([url, integrity]) => {
        const resposta = await fetch(url, { cache: 'reload', integrity, redirect: 'error' });
        if (!resposta.ok) throw new Error('Recurso indisponível: ' + url);
        await cache.put(url, resposta);
      }));
      if (lote.some(item => item.status === 'rejected')) throw new Error('Download incompleto.');
      await avisar({ tipo: 'PWA_PROGRESSO', total: entradas.length, atual: Math.min(i + 4, entradas.length) });
    }
  } catch (err) {
    await caches.delete(nome);
    await avisar({ tipo: 'PWA_FALHOU' });
    throw err;
  }
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const chave of await caches.keys()) {
    if (chave.startsWith(prefix) && chave !== nome) await caches.delete(chave);
  }
  // No primeiro uso não tomar o controle de uma página que abriu antes do cache:
  // ela pode ter vindo da publicação anterior. Navegações novas já usam este worker.
  await avisar({ tipo: 'PWA_PRONTO' });
})()));

self.addEventListener('message', event => {
  const porta = event.ports[0];
  const cliente = event.source;
  if (!cliente?.url?.startsWith(scope.href) || !porta) return;
  event.waitUntil((async () => {
    try {
      if (event.data === 'STATUS') {
        const cache = await caches.open(nome);
        const chaves = new Set((await cache.keys()).map(r => r.url));
        porta.postMessage({ pronto: [...recursos.keys()].every(url => chaves.has(url)), versao: VERSAO });
      } else if (event.data === 'ATUALIZAR') {
        const abertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        if (abertas.some(c => c.id !== cliente.id && c.url.startsWith(scope.href))) {
          porta.postMessage({ ok: false, outrasAbas: true });
          return;
        }
        await self.skipWaiting();
        porta.postMessage({ ok: true });
      }
    } catch {
      porta.postMessage({ ok: false });
    }
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  url.search = '';
  const chave = request.mode === 'navigate' && [scope.pathname, new URL(index).pathname].includes(url.pathname) ? index : url.href;
  const integrity = recursos.get(chave);
  if (!integrity) return;
  event.respondWith((async () => {
    const cache = await caches.open(nome);
    let resposta = await cache.match(chave);
    if (!resposta) {
      // Se o navegador expulsou um arquivo, só repõe bytes da MESMA versão.
      try {
        resposta = await fetch(chave, { integrity, cache: 'reload', redirect: 'error' });
        if (!resposta.ok) throw new Error('Recurso indisponível');
        await cache.put(chave, resposta.clone());
      } catch { return new Response('Recurso não disponível offline.', {status: 503}); }
    }
    // Aceita leitura parcial de áudio/vídeo quando o navegador pedir Range.
    const range = request.headers.get('range');
    if (!range) return resposta;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    const bytes = await resposta.arrayBuffer();
    const tam = bytes.byteLength;
    if (!match || (!match[1] && !match[2])) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + tam } });
    const inicio = match[1] ? Number(match[1]) : Math.max(0, tam - Number(match[2]));
    const fim = match[1] && match[2] ? Math.min(tam - 1, Number(match[2])) : tam - 1;
    if (inicio > fim || inicio >= tam) return new Response(null, {status: 416, headers: { 'Content-Range': 'bytes */' + tam }});
    return new Response(bytes.slice(inicio, fim + 1), {status: 206, headers: {
      'Content-Type': resposta.headers.get('content-type') || 'application/octet-stream',
      'Content-Range': `bytes ${inicio}-${fim}/${tam}`, 'Content-Length': String(fim - inicio + 1), 'Accept-Ranges': 'bytes'
    }});
  })());
});
