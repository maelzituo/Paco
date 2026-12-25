# Redes com Paco

> Redes com Paco — app interativo e gamificado para aprender Redes de Computadores do zero ao profissional, com lições, laboratório virtual, revisão inteligente e o Paco, seu pacotinho de dados guia.

O **Redes com Paco** é uma plataforma de ensino interativa para aprender Redes de Computadores do absoluto zero. Com uma trilha gamificada estilo Duolingo, o aluno avança por 10 módulos — de fundamentos, OSI/TCP-IP e endereçamento IP até roteamento, wireless, segurança e troubleshooting — sempre com analogias do dia a dia, diagramas, quizzes com explicação, laboratório virtual para montar redes e testar ping, revisão inteligente com repetição espaçada e certificados. Tudo guiado pelo Paco, um pacotinho de dados verde com anteninhas de roteador, que comemora seus acertos e te ajuda quando você tropeça.

Esta é a **versão estática PWA**, feita para hospedar no GitHub Pages e manipular o código fora do Muse. É HTML, CSS e JavaScript puro, **sem build step e sem SDK/CDN**. A sincronização opcional via Firebase usa as APIs REST oficiais direto do navegador e só funciona depois de colar a configuração pública do projeto em `sync.js` (veja `FIREBASE.md`); sem isso, o app é 100% local.

Endereço previsto no GitHub Pages: <https://maelzituo.github.io/Paco/>

## O que tem no app

- **Início** com XP, nível, sequência de dias, gemas, missões diárias, progresso geral, card de revisão do dia e card de instalação do PWA.
- **Trilha sinuosa** estilo Duolingo com 10 módulos e 41 aulas, desbloqueio progressivo, nó atual destacado com “COMEÇAR”, aulas concluídas com check e coroa e bloqueadas com cadeado.
- **Aulas** no ciclo: analogia do dia a dia → teoria aprofundada → visualizar → exemplo real → aprofundando (pontos-chave) → erro comum e prática → resumo → quiz (4 questões por aula, 164 no total), diagrama didático SVG original em todas as 41 aulas e 8 cenas animadas, com correção imediata, explicação detalhada e o Paco reagindo.
- **Revisão inteligente** com repetição espaçada estilo SM-2: errou, volta hoje; acertou, volta em 1 dia, 3 dias e intervalos crescentes. +5 XP por acerto, segunda chance na sessão, estatísticas e agenda dos próximos 7 dias.
- **Laboratório virtual**: adicionar PC, switch e roteador, conectar, configurar IP, máscara, gateway e VLAN, testar ping com animação do pacote e diagnóstico de erros comuns.
- **Terminal IOS simulado** no laboratório: 9 missões com prompt realista (hostname, interface/IP, VLAN, rota estática, show/ping/traceroute/CDP, ACL, NAT/PAT com overload e port security), abreviações do IOS e erro que ensina.
- **Cenários de troubleshooting**: 7 casos com decisão passo a passo e feedback de método (inclui ramal SIP que só registra de IP autorizado, ACL que bloqueou demais e NAT que não traduz).
- **Mapa CCNA 200-301 v2.0** na trilha: cobertura conceitual estimada de 72%, sem lacunas (ACL e NAT/PAT viraram tópicos cobertos com aula + missão no terminal; segurança de camada 2 e syslog ganharam aulas próprias).
- **Treinador de subnetting** com exercícios gerados e correção.
- **Prática rápida e referência** no laboratório: 24 flashcards de recuperação ativa, cheat sheet de comandos (PC, IOS show/configuração, segurança/NAT) e glossário com 24 termos — tudo offline.
- **Tutor offline** com respostas por palavras-chave (DNS, DHCP, TCP, UDP, OSI, IP, subnetting, VLAN, Wi-Fi, firewall, ping e mais), sempre com analogia, exemplo prático e mini-desafio.
- **Certificados** ao concluir um módulo, com nome editável do aluno, data, carga horária estimada e código de validação gerado localmente, na sala de troféus.
- **Conta opcional e sincronização Firebase**: criar conta/entrar/sair/recuperar senha/excluir conta na aba Mais, com progresso offline-first entre aparelhos, merge sem perder aulas nem duplicar XP e fila offline. Sem conta — ou sem configuração Firebase — continua convidado local. Tema e aulas extras ficam por aparelho.
- **Busca de conteúdo** e **área administrativa local**: editar nome, adicionar/excluir aulas extras, ver estatísticas e **exportar/importar o progresso** em JSON (backup manual, com validação e cópia do progresso anterior antes de importar).
- **Modo noturno** com botão lua/sol, salvo no aparelho e respeitando a preferência do sistema na primeira visita.
- **PWA instalável**: funciona offline após a primeira visita, abre em tela cheia pelo ícone na tela inicial e avisa quando há uma nova versão, sem recarregar sozinho no meio de uma aula.

## Como rodar localmente

Opção 1, a mais simples: abra o arquivo `index.html` no navegador.

Opção 2, recomendada para testar o PWA e o service worker:

```bash
cd redes-com-paco-github
python3 -m http.server 8000
```

Depois abra <http://localhost:8000> no navegador.

> Service worker e instalação PWA só funcionam em `https://` ou `http://localhost`. Abrindo por `file://`, o app funciona, mas sem cache offline nem instalação.

## Testes automatizados

Sem dependências, usando o test runner nativo do Node (18+):

```bash
node --test "tests/*.test.js"
```

A suíte cobre conteúdo (10/26/78), desbloqueio, datas locais, sanitização/migração do progresso, export/import, tetos de XP, SM-2, subnetting, laboratório, tutor, escape de HTML, manifest/service worker, ausência de segredos e a sincronização Firebase com um Firebase falso em memória (merge, primeiro login, dois aparelhos/conflito, offline/fila, troca de conta, logout, exclusão, documento remoto adulterado e app sem configuração).

## Como publicar no GitHub Pages

1. Envie estes arquivos para a branch `main` do repositório público `maelzituo/Paco`:
   `index.html`, `styles.css`, `sync.js`, `app.js`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md`, `FIREBASE.md`, `firestore.rules`, `.nojekyll` e, se quiser manter os testes no repositório, `tests/paco.test.js`, `tests/sync.test.js` e `AUDITORIA.md`.
2. No GitHub, abra o repositório e vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch **`main`** e a pasta **`/ (root)`**, e salve.
5. Aguarde alguns minutos e abra <https://maelzituo.github.io/Paco/>.

Todos os caminhos do app são relativos (`./styles.css`, `./app.js`, `start_url: "."`, `scope: "."`), então ele funciona no subcaminho `/Paco/` do GitHub Pages e também em outros endereços.

### Instalar no celular

- **Android / Chrome:** abra o endereço, toque no card de instalação ou no menu ⋮ → **Instalar app**.
- **iPhone / Safari:** abra o endereço, toque em **Compartilhar** → **Adicionar à Tela de Início**.

## Estrutura dos arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura da página, cabeçalho, navegação e registro do tema inicial |
| `styles.css` | Identidade do Paco com acabamento EdTech profissional (refinamento visual de 15/12/2026): tipografia moderna, ícones SVG consistentes, cards e botões sóbrios, modo noturno, trilha sinuosa e responsivo |
| `sync.js` | Configuração pública do Firebase (placeholder até ativar), conta, merge, fila offline e sincronização REST |
| `app.js` | Conteúdo das aulas, estado, trilha, quiz, revisão SM-2, laboratório, tutor, certificados, busca, conta e admin |
| `manifest.webmanifest` | Nome, ícone, cores e modo standalone do PWA |
| `sw.js` | Service worker: cache dos arquivos do app para uso offline |
| `icon.svg` | Ícone do Paco usado no PWA e na aba do navegador |
| `README.md` | Este arquivo |
| `firestore.rules` | Regras de segurança do Firestore: só o dono acessa o próprio documento |
| `FIREBASE.md` | Ativação do Firebase Spark, checklist de teste, limites e pendências pré-loja |
| `tests/paco.test.js` | Testes automatizados do app (Node, sem dependências) |
| `tests/sync.test.js` | Testes da sincronização com Firebase falso, sem rede |
| `AUDITORIA.md` | Relatório da auditoria técnica de 2026-12-14 |
| `DIDATICA.md` | Estudo de didática (evidências e fontes), auditoria pedagógica e melhorias aplicadas |
| `.nojekyll` | Diz ao GitHub Pages para servir os arquivos como estão, sem processar com Jekyll |

## Como editar as aulas

As aulas ficam no começo do `app.js`, no array `MODULES`. Cada aula é criada com a função `L(...)`:

```js
L("m1l1", "O que é uma rede?", "🌐",
  "Analogia do dia a dia…",
  "Teoria simples…",
  ["💻 PC", "📦 Pacote (eu!)", "🛣️ Rede", "💻 Outro PC"],
  "Exemplo do mundo real…",
  "Resumo da aula…",
  [
    Q("Pergunta?", ["Opção A", "Opção B", "Opção C"], 1, "Explicação da resposta."),
    Q("Verdadeiro ou falso: …", ["Verdadeiro", "Falso"], 0, "Explicação.")
  ])
```

- O número no meio do `Q(...)` é o índice da resposta certa, começando em `0`.
- Mantenha os `id` das aulas únicos e estáveis: o progresso e a revisão salvos no navegador usam esses IDs.
- Ao adicionar uma aula nova, ela entra automaticamente na trilha, na busca e na revisão inteligente.
- Se mudar arquivos do app, **suba a versão do cache em `sw.js`** (a versão com cenas animadas usa `redes-com-paco-v13`, com URLs `?v=13`): é isso que faz o navegador detectar a nova versão e mostrar o aviso de atualização ao aluno.

## Limitações da versão estática

- **Progresso local por padrão:** sem conta ou sem configuração Firebase, XP, aulas concluídas, revisão, certificados e nome ficam no `localStorage` daquele navegador; limpar os dados apaga o progresso local — use **Exportar progresso** na aba Mais como backup manual. Com conta Firebase configurada, o progresso de estudo sincroniza entre aparelhos; tema e aulas extras continuam por aparelho. A configuração pública em `sync.js` não é segredo; nunca coloque chave de conta de serviço/Admin SDK no código.
- **Tutor offline:** as respostas são prontas, por palavras-chave, e nada sai do aparelho. Um tutor de IA de verdade exige backend ou proxy para guardar a chave da API com segurança. **Nunca coloque chave secreta de API neste código**: no GitHub Pages, todo o código é público e qualquer pessoa veria a chave.
- **Sem ranking online:** conta serve para sincronizar o próprio progresso. Nome sincroniza com a conta; aulas extras e estatísticas detalhadas continuam locais. XP adulterado pelo próprio dono não é validado no servidor — ranking público exigiria outra arquitetura.
- **Certificados locais:** o código de validação é gerado no aparelho, para registro pessoal; não é uma certificação oficial verificável por terceiros.

## Próximos passos

1. **Ativar o Firebase:** seguir `FIREBASE.md` para criar o projeto Spark, colar a configuração pública em `sync.js`, ativar e-mail/senha, autorizar `maelzituo.github.io`, criar o Firestore em produção e publicar `firestore.rules`. Depois, testar com duas contas/dois aparelhos antes de abrir para outras pessoas.
2. **App nativo com Capacitor:** embalar este mesmo código web em Android e iOS, sem reescrever o app, para publicar nas lojas.
3. **Contas das lojas:** Google Play custa US$ 25 uma única vez e a Apple Developer custa US$ 99/ano. Crie as contas só quando o build nativo estiver rodando no seu celular, e reconfira os valores e regras nas páginas oficiais antes de pagar.
4. **Teste fechado do Google Play:** contas pessoais novas, criadas depois de 13/11/2023, precisam de um teste fechado com pelo menos 12 testadores inscritos por 14 dias seguidos antes da publicação pública, além de verificação com um Android físico. Recrutar os 12 testadores é o gargalo: vale começar a lista antes mesmo do build ficar pronto.
5. **iOS:** build exige Mac com Xcode atualizado ou serviço de build na nuvem, com teste pelo TestFlight antes da revisão da Apple.

## Licença

Ainda sem licença definida. Todos os direitos reservados ao autor por enquanto.
