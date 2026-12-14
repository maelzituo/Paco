# Auditoria técnica — Redes com Paco (2026-12-14)

Auditoria completa com correções implementadas localmente, a pedido de Ismael.
**Nada foi publicado**: as alterações aguardam autorização dele para subir ao
repositório `maelzituo/Paco` (branch `main`, head conhecido
`1782f6df489e7a72694d3370234183169f9408f4`).

Método: leitura integral de `index.html`, `styles.css`, `app.js`, `sw.js`,
`manifest.webmanifest`, conteúdo/questões, gamificação, revisão, laboratório,
subnetting, tutor e certificados; reprodução dos bugs com scripts Node;
correção em ciclos com testes automatizados (`tests/paco.test.js`, Node
nativo, sem dependências).

Linha de base (antes): `node --check` OK, manifest válido, 10 módulos /
26 aulas / 78 questões, servidor local HTTP 200 nos arquivos essenciais,
nenhuma suíte de testes existente.

## Resumo

- **P0 (crítico): nenhum encontrado.**
- **P1 (alto): 5 problemas, todos corrigidos.**
- **P2 (médio): corrigidos** (farm de XP, SM-2 inflável, conclusão sem nota
  mínima, multi-aba, quota/export, parsing de IP, distratores, tutor,
  cache 404, precache, foco/aria, contraste já contado no P1, responsivo
  pequeno, alvos de toque, toast, loading/erro, instalação).
- **P3 (baixo): corrigidos os aplicáveis**; restam pendências documentadas
  abaixo (ícones PNG por decisão do dono, screenshots do manifest,
  sincronização em nuvem como decisão arquitetural).

Todas as funcionalidades foram preservadas: trilha, aulas em 8 passos,
quiz, revisão SM-2, laboratório, treinador de subnetting, tutor offline,
certificados locais, busca, admin local, modo noturno e identidade visual.
IDs de aulas/questões e a chave `redes-com-paco:v1` foram mantidos
(progresso e revisão existentes continuam compatíveis).

## P1 — corrigidos

1. **Estado inválido travava o app / JSON corrompido era apagado.**
   `loadState` só fazia spread raso: `{"completed":null}`,
   `{"certificates":{}}`, `{"review":{"m1l1:0":null}}` etc. lançavam
   exceção no boot (tela branca permanente) e JSON corrompido era
   sobrescrito pelo `save()` inicial. Correção: `sanitizeState()` valida e
   limita cada campo (números, objetos, arrays, IDs reais, datas),
   `version: 2` interna com migração segura, e o JSON corrompido é
   guardado em `redes-com-paco:v1:backup` antes de qualquer sobrescrita.
2. **Datas em UTC: o dia virava às 21h em Brasília.** `todayKey` usava
   `toISOString()`; estudar 08h e 22h do mesmo dia local subia o streak
   duas vezes e a revisão pulava um dia. Correção: datas locais
   `YYYY-MM-DD` (`todayKey`/`parseDayKey`/`addDays` consistentes).
3. **Laboratório aceitava ping impossível (+10 XP).** Destino
   desconectado, IPs `abc`/`xyz`, IP duplicado, rede/broadcast como host,
   máscara do destino inválida, VLAN em branco/9999, gateway sendo
   switch/PC ou o próprio IP — tudo "funcionava". Correção: validação ao
   salvar (IP/máscara/gateway/VLAN/nome único/conexão existente), caminho
   real no grafo de conexões (BFS), checagem dos dois extremos,
   duplicidade, rede/broadcast, máscaras assimétricas e gateway
   obrigatoriamente roteador alcançável para destino remoto.
4. **Segunda chance da revisão era ilimitada e premiava erro.** Errar N
   vezes punia o SM-2 N vezes e o acerto com resposta revelada pagava
   +5 XP e reagendava. Correção: uma única rodada extra de reforço, sem
   XP e sem reagendar; o agendamento vale pela primeira resposta.
5. **PWA/UX: atualização silenciosa com versões mistas, sem histórico,
   contraste insuficiente e foco perdido.** Correções: aviso de nova
   versão com botão Atualizar (sem recarregar sozinho; confirma se
   estiver em aula/revisão), cache `redes-com-paco-v4`, roteamento por
   hash (`#/learn`, `#/lesson/<id>` — botão voltar funciona), cores de
   texto/botões/unidades escurecidas no mesmo matiz para contraste
   ≥ 5,09:1 (antes 2,09–3,30:1), `aria-pressed`/`aria-current`/live
   regions, foco restaurado após redesenhos e `h1` em todas as abas.

## P2 — corrigidos

- **Farm de XP:** ping +10 e subnetting +5 ilimitados (inclusive cliques
  repetidos durante a animação). Agora tetos diários por fonte
  (lab 10, subnetting 25, revisão 50), botão de ping desabilitado com
  estado "Enviando…" durante o teste.
- **SM-2 inflável** refazendo o quiz da aula no mesmo dia (intervalo até
  157 dias em minutos): reagendar só quando a questão está devida ou é
  nova; erro sempre volta hoje. Teto de intervalo de 365 dias (antes
  quebrava o formato da data e lançava `RangeError` no 19º acerto).
- **Aula concluída com 0/3** dava +30 XP, desbloqueio e certificado.
  Agora concluir pela primeira vez exige ≥ 2/3 (com botão Refazer quiz);
  certificado novo exige `quizBest ≥ 2` em todas as aulas do módulo.
  `quizBest` passou a ser exibido na trilha.
- **Multi-aba:** `save()` gravava o estado inteiro sem ouvir `storage`;
  a última aba apagava o progresso da outra. Agora a aba recarrega o
  estado sanitizado ao receber evento de outra aba, sem interromper a
  tela atual.
- **Quota/export:** `save()` engolia erro de armazenamento; não havia
  backup. Agora avisa via toast, limita tamanhos (nome, aulas extras) e
  a aba Mais tem **Exportar/Importar progresso** em JSON validado, com
  confirmação e cópia do progresso anterior em
  `redes-com-paco:v1:backup` antes de importar.
- **Parsing de IP/máscara** aceitava lixo (`999.1.1.1`, `0xC0...`,
  máscara de 3 octetos virando /32). Agora `parseIPv4` estrito,
  `subnetInfo` valida prefixo 0–32 e retorna `null` em erro;
  `first/last` não invertem mais em /31 e /32.
- **Distratores do treinador** eram máscaras/redes inválidas em ~67% dos
  casos (eliminação trivial). Agora são plausíveis (prefixos vizinhos,
  blocos vizinhos), e o treinador cobre /8–/30.
- **Tutor:** sem normalização de acentos (`mascara`, `nao abre` caíam no
  fallback), falsos positivos por substring (`tipo`/`equipe` → tema IP),
  temas do currículo sem resposta. Agora normaliza acentos, usa fronteira
  de palavra para chaves curtas, pontua o melhor tema, ganhou sinônimos e
  temas novos (ARP, portas/HTTPS/SSH, OSPF/BGP, cabo/fibra, latência,
  internet caiu), mantém contexto para perguntas de continuação e se
  declara tutor offline por regras/palavras-chave (não IA generativa).
- **Service worker:** navegação 404 podia envenenar o cache offline;
  precache com `allSettled` mascarava asset essencial faltando. Agora só
  grava navegação `ok`, essenciais (`index.html`/`styles.css`/`app.js`)
  são obrigatórios no precache, opcionais tolerados, fallback offline
  com mensagem amigável e `waitUntil` nas gravações.
- **UX:** nó bloqueado sem feedback (agora clica e mostra o toast),
  toast bloqueando toque e anúncio incerto (região live sempre no DOM,
  `pointer-events:none`, duração maior p/ mensagens longas), aperto
  horizontal em 320–360px (topbar/nav/trilha), alvos de toque < 44px,
  tela branca sem loading/erro (placeholder + aviso com Recarregar),
  card de instalação em contexto implausível e sem caminho de volta
  (botão na aba Mais; some ao instalar), rolagem suave ignorando
  `prefers-reduced-motion`, falta de `color-scheme`, retorno à trilha
  sem rolar até o nó atual, busca sem normalização de acentos.
- **Missões:** XP exibido não era da missão e ping falho completava a
  missão do lab. Rótulo agora é "vale N XP na atividade" e a flag do lab
  só marca em ping bem-sucedido; missão de aula só na primeira conclusão.
- **Questões previsíveis:** opções nunca embaralhadas, resposta certa
  55% no índice 1 e 59% a opção mais longa. Opções agora são
  embaralhadas na exibição (quiz e revisão), mantendo o índice interno.

## P3 — corrigidos

- XSS via estado adulterado (`xp`/`streak`/`hours` sem escape): resolvido
  na raiz pela sanitização + escape consistente já existente.
- Certificado: renomear o aluno reescrevia certificados emitidos sem
  recalcular o código. Agora certificados emitidos não são reescritos e o
  código é rotulado **local de conferência** (é hash determinístico
  local, não validação externa — ver riscos residuais).
- Contadores: `hearts()` contava IDs falsos/`false`; streak velho era
  exibido sem decair. Agora contam só aulas reais concluídas e o streak
  exibido decai após um dia sem estudar.
- `ensureReviewSeed` mutava estado sem salvar e era chamado dentro de
  `renderCounters`; agora semeia explicitamente e persiste.
- Manifest: ganhou `id` e `categories: ["education"]`, orientação `any`
  (tablet em paisagem). Safe areas, `overflow-wrap`, hover no desktop,
  CSS de impressão do certificado e `type="button"` em todos os botões.
- Conteúdo (só erros factuais comprováveis): "hosts úteis = total menos
  dois, sempre" ganhou as exceções /31 e /32; "ipconfig/ip a mostra
  gateway e DNS" corrigido para `ipconfig /all` e `ip a` + `ip route`.
  Nenhuma outra alteração pedagógica.

## Arquivos modificados

- `app.js` — estado/sanitização/migração, datas locais, XP com tetos,
  quiz/revisão, subnetting, laboratório, tutor, busca, admin
  (export/import), certificados, roteamento por hash, atualização PWA,
  exportações mínimas para testes.
- `index.html` — contadores acessíveis, nav com `aria-current`, loading,
  aviso se o `app.js` não carregar, toast como região live permanente.
- `styles.css` — contraste AA, foco, alvos de toque, responsivo pequeno,
  toast/banner de atualização, `sr-only`, safe areas, impressão.
- `sw.js` — cache `redes-com-paco-v4`, precache essencial/opcional,
  atualização aguardando aceite do aluno, fallback offline.
- `manifest.webmanifest` — `id`, `categories`, orientação `any`.
- `README.md` — testes, backup, aviso de atualização, instrução de subir
  a versão do cache a cada publicação.
- `tests/paco.test.js` — **novo**: suíte automatizada (22 testes).
- `AUDITORIA.md` — este relatório.

Não tocados: conteúdo das aulas (exceto os dois fatos acima), `icon.svg`,
PNGs locais e `.github/workflows/generate-icons.yml` local (não
publicados, por decisão do dono).

## Testes executados (resultados reais)

```bash
node --check app.js && node --check sw.js        # OK
python3 -m json.tool manifest.webmanifest        # JSON válido
TZ=America/Sao_Paulo node --test "tests/*.test.js"
# ℹ tests 22 · pass 22 · fail 0
```

A suíte cobre: conteúdo 10/26/78 e IDs únicos, desbloqueio, datas locais,
sanitização/migração, export/import, tetos de XP, streak, SM-2 (incl.
teto 365), parsing IPv4, subnetting e limites /0–/32, máscaras, ping do
lab (válido, sem caminho, inválido, duplicado, VLAN, broadcast, remoto),
validação do lab, tutor (acentos/sinônimos/falso positivo), escape,
manifest/SW/assets relativos e ausência de segredos/dependências externas.

Smoke test de boot com DOM simulado (script em `/tmp`, fora do projeto):

- boot limpo: pronto, home renderiza;
- JSON corrompido: não trava e guarda backup do original;
- tipos errados que antes travavam: não trava;
- deep link de aula bloqueada: volta sem travar;
- progresso válido preservado e migrado para `version: 2`.

Servidor local: HTTP 200 em `/`, `index.html`, `styles.css`, `app.js`,
`sw.js`, `manifest.webmanifest`, `icon.svg` e `tests/paco.test.js`.

Contraste calculado (WCAG): botões/unidades/badge entre 5,19:1 e 7,10:1;
texto secundário 5,45:1 sobre branco e 5,09:1 sobre o fundo secundário.

**Não testado:** aparelho/navegador real (prompt de instalação, SW entre
deploys reais do GitHub Pages, renderização final em 320px, iOS/Android).
Instalabilidade é análise de critérios, não promessa de aparelho.

## Pendências e riscos residuais

1. **Ícones PNG (decisão do dono: deixar para depois).** O manifest
   publicado segue só com `icon.svg` (`sizes: "any"`) e o
   `apple-touch-icon` aponta para SVG, que o iOS ignora para a tela
   inicial. Parte dos navegadores Android/Chrome pode não oferecer o
   prompt de instalação sem PNG 192/512/maskable. Os PNGs e arquivos
   prontos estão em `~/workspace/redes-com-paco-icons-pending/` — atenção:
   o `sw.js` de lá está com cache `v2`, atrás do atual `v4`; ao publicar
   os PNGs, usar cache novo (ex.: `v5`) e incluir os três PNGs nos
   assets, sem reaproveitar aquele arquivo como está.
2. **Sincronização em nuvem não implementada** (decisão arquitetural):
   exige backend com autenticação e regras de autorização (ex.: Supabase/
   Firebase com login e RLS), além de decisão sobre contas e privacidade.
   Recomendação: só depois do caminho das lojas; até lá, export/import
   JSON é o backup manual.
3. **`localStorage` não é cofre:** progresso, XP e certificados são
   editáveis pelo próprio usuário no navegador; o código do certificado é
   conferência local, não certificação verificável por terceiros. Nenhuma
   credencial/chave existe no frontend (verificado por busca + teste).
4. **Laboratório não persiste** a topologia entre recarregamentos (estado
   em memória, comportamento anterior preservado) e modela um IP por
   roteador (sem interfaces múltiplas/rotas estáticas). Persistir e
   modelar interfaces é melhoria futura, não correção.
5. **Manifest sem screenshots** (melhoram a tela de instalação no
   Android) — gerar a partir de capturas reais do app publicado.
6. Cache do SW guarda GETs same-origin sem expiração/limite; hoje são 6
   arquivos pequenos, revisar se entrarem imagens grandes.

## Instruções para publicação (com autorização do Ismael)

Subir para a branch `main` de `maelzituo/Paco`, nesta ordem lógica (um
commit só também funciona):

- `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`,
  `README.md`, `AUDITORIA.md` e `tests/paco.test.js`.

Não subir agora (decisão anterior do dono): `icon-192.png`,
`icon-512.png`, `icon-maskable-512.png` e
`.github/workflows/generate-icons.yml`.

Depois de publicar: aguardar o GitHub Pages, abrir
<https://maelzituo.github.io/Paco/>, confirmar o aviso de nova versão em
um aparelho que já tinha o app, testar uma aula, uma revisão, um ping no
laboratório e o funcionamento offline. Em publicações futuras, subir a
versão do cache em `sw.js` sempre que arquivos do app mudarem.
