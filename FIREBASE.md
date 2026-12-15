# Firebase do Redes com Paco — ativação e operação

Este documento é o passo a passo para ligar a sincronização em nuvem.
**Estado atual:** projeto criado e configurado em 15/12/2026 na conta do
Ismael — "Redes com Paco" (`redes-com-paco-e7d82`), plano Spark sem
faturamento, Analytics desligado, app Web registrado, Authentication
somente e-mail/senha, domínio `maelzituo.github.io` autorizado,
Firestore em modo de produção em São Paulo (`southamerica-east1`) e
`firestore.rules` publicado. A configuração pública já está colada em
`sync.js`. Teste real com conta descartável em 15/12/2026: cadastro,
criação/leitura/atualização do documento, acesso a documento alheio
negado (403), exclusão do documento e da conta — tudo OK e limpo.
Falta publicar esta versão no GitHub Pages (com autorização) e testar
no app publicado com duas contas/dois aparelhos.

A rota escolhida foi **Firebase no plano Spark** (gratuito, sem cartão),
com login somente por **e-mail e senha**. Não há Google/Apple na v1,
para não disparar a exigência de Sign in with Apple no iOS.

## O que já está pronto no código

- `sync.js`: camada separada, em JavaScript puro, falando com Firebase
  Auth e Firestore pelas APIs REST oficiais. Não usa SDK nem CDN, então
  o app abre offline e não depende de rede para carregar.
- Conta opcional na aba **Mais**: criar conta, entrar, sair, recuperar
  senha, sincronizar agora e excluir conta.
- Offline-first: `localStorage` continua sendo a fonte imediata. Com
  conta, o progresso sincroniza com debounce (agrupando alterações),
  fila de pendência, retry com espera crescente e status visível.
- Um documento por usuário no Firestore: `users/{uid}`.
- Merge por campo a favor do progresso: aulas e certificados em união,
  maior `quizBest`, XP pelo maior valor (sem somar e sem duplicar),
  revisão SM-2 sem regredir, streak/missões/tetos coerentes por data.
- Primeiro login sobe o progresso local e junta com a nuvem se já
  houver progresso lá. Troca de conta neste aparelho pede decisão
  antes de misturar qualquer coisa.
- `firestore.rules`: cada pessoa só lê/apaga o próprio documento;
  listagem negada; campos, tipos, tamanho e revisão validados.
- Tema, aulas extras do admin local e `installDismissed` **não**
  sincronizam: ficam por aparelho, como decidido.

## Ativação: os cliques manuais inevitáveis

São cerca de 10 minutos no console do Firebase. Os nomes dos menus
podem variar um pouco conforme o idioma da conta Google; a ordem
importa mais que o nome exato.

### 1. Criar o projeto no plano Spark

1. Abra <https://console.firebase.google.com> e entre com a conta
   Google que será dona do projeto.
2. Clique em **Criar um projeto** (ou **Adicionar projeto**).
3. Nome sugerido: `Redes com Paco`. Anote o **ID do projeto** que o
   console gerar; ele não muda depois.
4. Se perguntar do Google Analytics, pode **desativar**: o Paco não
   usa Analytics e coletar menos é melhor para privacidade.
5. Confirme a criação e aguarde o projeto abrir.
6. Confira que o plano é **Spark**. Não ative faturamento/Blaze agora:
   se a cota gratuita acabar, a sincronização pausa até o reset, sem
   gerar cobrança.

### 2. Registrar o app Web e pegar a configuração pública

1. Na página inicial do projeto, clique no ícone **Web** (`</>`).
2. Apelido sugerido: `Redes com Paco Web`.
3. **Não** marque Firebase Hosting: o site continua no GitHub Pages.
4. Clique em **Registrar app**.
5. O console mostra um objeto `firebaseConfig`. Copie somente estes
   quatro valores: `apiKey`, `authDomain`, `projectId` e `appId`.
6. Abra `sync.js`, procure por `COLE_AQUI` no topo do arquivo e cole
   cada valor no lugar do placeholder correspondente. É o único lugar
   de configuração. Mantenha `continueUrl` como está:
   `https://maelzituo.github.io/Paco/`.

> **Essa configuração é pública.** A `apiKey` do Firebase Web identifica
> o projeto; ela não é senha e pode ir no código público do GitHub
> Pages. Quem protege os dados é o login de cada pessoa junto com
> `firestore.rules`.
>
> **Nunca** cole no código, no chat ou no repositório: senha da conta
> Google, chave de conta de serviço, arquivo JSON do Admin SDK,
> `private_key` ou qualquer segredo. Nada disso é necessário aqui.

### 3. Ativar login por e-mail e senha

1. No menu do projeto, abra **Authentication** (em alguns consoles:
   **Security → Authentication** ou **Build → Authentication**).
2. Clique em **Começar** / **Get started**, se aparecer.
3. Abra a aba **Sign-in method** (Método de login).
4. Clique em **E-mail/senha** (**Email/Password**), ative a primeira
   opção e clique em **Salvar**.
5. Deixe **Link de e-mail (login sem senha)** desativado: não usamos.
6. Não ative Google, Apple ou telefone nesta versão.

### 4. Autorizar o domínio do GitHub Pages

1. Ainda em **Authentication**, abra **Settings** (Configurações).
2. Em **Authorized domains** (Domínios autorizados), clique em
   **Add domain** / **Adicionar domínio**.
3. Adicione exatamente: `maelzituo.github.io`
4. `localhost` costuma já vir autorizado e serve para teste local.
   Não apague os domínios padrão do próprio Firebase.

Isso permite que os e-mails de confirmação e recuperação de senha
tragam a pessoa de volta para o app no GitHub Pages.

### 5. Criar o Firestore em modo de produção

1. No menu, abra **Firestore Database**.
2. Clique em **Criar banco de dados** / **Create database**.
3. Escolha **Iniciar no modo de produção** (**Start in production
   mode**). Não use modo de teste: ele abre leitura/escrita para
   qualquer pessoa por um período.
4. Localização: escolha **São Paulo** (`southamerica-east1`) se estiver
   disponível, para o progresso ficar perto dos usuários brasileiros.
   Atenção: a localização do Firestore **não muda depois** sem criar
   outro projeto/banco.
5. Confirme e aguarde a criação. Não precisa criar coleção nem
   documento manualmente: o app cria `users/{uid}` no primeiro login.

Observação de privacidade: mesmo com Firestore em São Paulo, o
Firebase Authentication é processado pela Google fora do Brasil
(documentação do Firebase indica data centers nos EUA para Auth).
Isso precisa constar na política de privacidade antes de abrir contas
para outras pessoas.

### 6. Colar as regras de segurança

1. Ainda em **Firestore Database**, abra a aba **Rules** (Regras).
2. Apague o conteúdo que estiver lá.
3. Cole o conteúdo inteiro do arquivo `firestore.rules` deste
   repositório.
4. Clique em **Publish** / **Publicar**.
5. Se o console apontar erro de sintaxe, não volte para regra aberta:
   confira se colou o arquivo inteiro, incluindo `rules_version = '2';`.

### 7. Conferência rápida da chave pública (recomendado)

1. Abra o Google Cloud Console do mesmo projeto, em
   **APIs & Services → Credentials**.
2. Abra a chave chamada algo como
   `Browser key (auto created by Firebase)`.
3. Em **API restrictions**, confirme que ela está restrita às APIs do
   Firebase. Em especial, ela **não** deve incluir
   `Generative Language API` nem outras APIs pagas fora do Firebase.
4. Não adicione restrição por referenciador HTTP ainda sem testar:
   origens do Capacitor nas lojas ainda não foram definidas e uma
   restrição errada pode quebrar login no app nativo.

### 8. Publicar o código atualizado

Depois de colar a configuração, a publicação no GitHub Pages precisa
incluir pelo menos: `index.html`, `styles.css`, `sync.js`, `app.js`,
`sw.js` (cache `redes-com-paco-v6`), `manifest.webmanifest`,
`icon.svg`, `README.md`, `FIREBASE.md`, `firestore.rules` e os testes.
Publicação só com autorização do Ismael; este documento não publica
nada sozinho.

## Checklist de teste depois de configurar

Use contas de teste descartáveis primeiro. Não teste exclusão na sua
conta principal.

- [ ] Abrir o app sem conta: estuda normalmente como convidado.
- [ ] Criar conta A no navegador 1 com progresso local: conta criada,
      e-mail de confirmação recebido, status “Sincronizado”.
- [ ] No Firestore, conferir que surgiu só `users/{uid-da-conta-A}`,
      com `schema`, `state_json`, `state_version`, `revision`,
      `updated_at` e `last_device_id`.
- [ ] Entrar com a conta A em outro navegador/aparelho: XP, aulas,
      revisão e certificados aparecem.
- [ ] Fazer uma aula em cada aparelho, um deles offline; voltar online
      e conferir que nenhuma aula sumiu e o XP não duplicou.
- [ ] Criar conta B em outro aparelho e conferir que B não vê o
      progresso de A.
- [ ] Neste aparelho, sair de A e entrar com B: o app pergunta antes de
      juntar, usar só a nuvem ou cancelar.
- [ ] “Esqueci minha senha” com e-mail cadastrado e com e-mail sem
      conta: a mensagem na tela é a mesma; o e-mail chega para quem
      tem conta (conferir spam).
- [ ] Sair da conta: progresso continua neste aparelho como convidado.
- [ ] Excluir uma conta de teste: documento some do Firestore, usuário
      some de Authentication → Users, e o progresso local só some se a
      caixinha de apagar deste aparelho foi marcada.
- [ ] Desligar a internet, estudar, fechar e reabrir o app: abre
      offline, mostra pendência e sincroniza ao voltar a rede.
- [ ] Conferir uso em Firebase → Firestore → Usage depois dos testes:
      leituras/escritas devem ser poucas por sincronização, sem loop.

## Como a sincronização se comporta

- **Documento:** `users/{uid}` guarda `state_json` (o mesmo formato do
  exportar progresso, sem aulas extras/tema), `state_version`,
  `revision`, `updated_at` do relógio do servidor e
  `last_device_id` aleatório, sem dado pessoal.
- **Escrita econômica:** salvar local é imediato; o envio espera alguns
  segundos de calma e agrupa alterações. Não há listener permanente.
  Cada ciclo faz uma leitura e, só se algo mudou, uma escrita.
- **Conflito:** a escrita leva pré-condição do `updateTime` lido e a
  regra exige `revision` subindo de um em um. Se outro aparelho gravou
  no meio, o app baixa de novo, junta os progressos e tenta outra vez.
- **Offline:** a pendência fica salva neste aparelho. Ao voltar a rede,
  abrir o app ou voltar para a aba, ele tenta de novo com espera
  crescente entre falhas.
- **Sessão:** o token de renovação fica no `localStorage` deste
  aparelho para a pessoa continuar conectada. Sair apaga os tokens.
  Como qualquer dado em `localStorage`, ele não é cofre: um XSS futuro
  poderia roubá-lo, por isso o app escapa HTML e não carrega script de
  terceiros.
- **Limite honesto do XP:** quem adultera o próprio progresso só engana
  a si mesmo. As regras limitam tamanho, campos e ritmo de revisão,
  mas não validam o significado de `state_json` (XP, aulas, datas).
  Ranking público ou prêmio real exigiriam validação no servidor.
- **E-mail confirmado:** o app envia confirmação ao criar conta, mas
  não bloqueia sincronização de quem ainda não confirmou. Endurecer
  isso é decisão pré-loja, junto com App Check e política de abuso.

## O que as regras não conseguem fazer sozinhas

- Não provam que XP/aulas dentro de `state_json` foram conquistados.
- Não limitam criação em massa de contas nem abuso do login; isso é
  papel de limites do Firebase Auth, App Check e monitoramento.
- Não apagam a conta de Authentication: a exclusão no app apaga primeiro
  o documento e depois o usuário logado, com senha reconfirmada.
- Não fazem backup: exportar progresso continua sendo o backup manual.
  No Spark não há backup automático do Firestore para restaurar.
- Não substituem política de privacidade, página web de exclusão de
  conta, formulário de segurança de dados das lojas nem revisão LGPD.

## Antes de abrir para outras pessoas / lojas

- [ ] Política de privacidade em pt-BR: dados coletados (e-mail,
      progresso, identificador aleatório do aparelho), finalidade,
      Firebase/Google como operador, região do Firestore, Auth fora do
      Brasil, retenção, exportação e exclusão, canal de contato.
- [ ] Página web pública de solicitação de exclusão de conta, além do
      botão dentro do app, conforme exigência do Google Play; e fluxo
      dentro do app conforme Apple 5.1.1(v). Reconfirmar diretrizes
      oficiais na época da submissão.
- [ ] Definir público/faixa etária e tratar menores/consentimento se o
      app for dirigido a crianças ou adolescentes.
- [ ] Personalizar modelos de e-mail do Authentication (nome do app,
      idioma, remetente) e testar spam/entrega.
- [ ] Avaliar App Check, confirmação de e-mail obrigatória e alertas
      de uso/cota. Se um dia sair do Spark para Blaze, configurar
      orçamento/alertas antes, porque cobrança por uso sem teto pode
      surpreender.
- [ ] Testar no Capacitor Android/iOS: retorno dos e-mails, sessão,
      offline, exclusão de conta e origens autorizadas.

## Problemas comuns

| Sintoma | Causa provável | O que conferir |
|---|---|---|
| Card diz “ainda não configurada” | Placeholder em `sync.js` ou publicação antiga em cache | Valores colados no topo de `sync.js`; cache v5; atualizar o app pelo aviso |
| “Login ainda não foi ativado” | E-mail/senha desligado no Firebase | Authentication → Sign-in method → Email/Password ativado |
| “Nuvem recusou o acesso” | Regras não publicadas ou diferentes de `firestore.rules` | Firestore → Rules contém o arquivo inteiro e foi publicado |
| E-mail de senha não chega | Spam, modelo/remetente ou domínio não autorizado | Spam; Authorized domains contém `maelzituo.github.io`; e-mail digitado |
| Sincronização pausou sem cobrança | Cota diária do Spark acabou | Firestore → Usage; aguardar reset; procurar loop de sincronização |
| Progresso de outra conta no aparelho | Troca de conta sem decisão | Escolher juntar/usar só nuvem/cancelar na aba Mais; nada mistura sozinho |

## Fontes oficiais consultadas na implementação

- Firebase Auth REST API: <https://firebase.google.com/docs/reference/rest/auth>
- Firestore REST, documento e pré-condições:
  <https://cloud.google.com/firestore/docs/reference/rest/v1/projects.databases.documents/patch>
- Regras do Firestore por campos:
  <https://firebase.google.com/docs/firestore/security/rules-fields>
- Chaves de API do Firebase:
  <https://firebase.google.com/docs/projects/api-keys>
- Domínios autorizados e ações por e-mail:
  <https://firebase.google.com/docs/auth/web/email-link-auth>

Preços, cotas, telas do console e políticas das lojas mudam.
Reconfirmar nas páginas oficiais antes de assinar plano pago ou
submeter às lojas.

## Personalização dos e-mails (pendente de liberação do Firebase)

Em 15/12/2026 tentamos personalizar Authentication → Modelos e o console
recusou salvar com "As atualizações do modelo de e-mail não estão
disponíveis para este projeto", revertendo aos padrões. Nada foi salvo.
Os e-mails padrão continuam funcionando (o app pede pt-BR via
X-Firebase-Locale e o remetente padrão já é "Redes com Paco").
Textos aprovados pelo Ismael para reaplicar quando liberar:

- Remetente: Redes com Paco 📦
- Redefinição de senha — assunto: "Redefina sua senha do Redes com Paco";
  corpo: "Oi! O Paco aqui 📦 Recebemos um pedido para redefinir a senha
  da sua conta no Redes com Paco. Toque no link abaixo para criar uma
  senha nova e voltar aos estudos: %LINK% Se não foi você que pediu,
  pode ignorar este e-mail — sua senha continua a mesma e seu progresso
  está guardado. Bons estudos! Equipe Redes com Paco"
- Verificação de e-mail — assunto: "Confirme seu e-mail no Redes com
  Paco" (corpo não é editável neste modelo).

Atualização 15/12/2026: conta gratuita do Brevo criada (organização
"Redes com Paco", 300 e-mails/dia, sem cartão), remetente validado e
SMTP personalizado ativado no Firebase (smtp-relay.brevo.com:587
STARTTLS). Mesmo com SMTP próprio, o console continua recusando salvar
os modelos personalizados ("atualizações de modelos de e-mail não
estão disponíveis para este projeto") e sugere contato com o suporte
do Firebase. Idioma do modelo ficou português (Brasil).
