# Didática do Redes com Paco — estudo, auditoria e melhorias

Documento de 2026-12-15. Pedido do Ismael: estudar as melhores didáticas e
aplicar no app. Este relatório resume as evidências encontradas (com fontes),
audita o app contra elas, registra o que foi aplicado nesta rodada (cache v9,
**local, sem publicar**) e o que ficou de fora, com o porquê.

## 1. O que a evidência diz

### 1.1 As duas técnicas com utilidade alta: testar-se e espaçar

A revisão mais citada de técnicas de estudo avaliou 10 técnicas e só duas
receberam utilidade **alta**: *practice testing* (testar-se) e *distributed
practice* (prática distribuída no tempo). Intercalação, interrogação
elaborativa e autoexplicação ficaram em utilidade moderada; reler, sublinhar
e resumir, em baixa. [1]

**Retrieval practice (efeito do teste).** Testar-se retém mais do que
reestudar pelo mesmo tempo: meta-análise laboratorial com g = 0,50 (159
tamanhos de efeito, 61 estudos) e meta-análise em sala de aula com g = 0,499
(222 estudos, 48.478 estudantes). Moderadores importantes: **com feedback**
o efeito sobe (g ≈ 0,73) e **sem feedback** cai (g ≈ 0,39); sem feedback e
com acerto baixo no treino, o benefício praticamente some (g ≈ 0,03).
Produzir a resposta (recall) tende a render mais que só reconhecer entre
alternativas. [2][3]

**Prática espaçada.** Espaçar sessões supera concentrar: meta-análise com
839 avaliações em 317 experimentos. O intervalo ótimo cresce com o prazo até
o uso/teste final — para retenção de meses, intervalos de dias a semanas são
os apropriados, não só “amanhã”. [4][5]

### 1.2 Intercalação: misturar depois de apresentar

Misturar categorias/tipos de problema supera estudar em blocos, em média
g = 0,42 (59 estudos), mas depende do material: funciona melhor com
categorias **semelhantes e confundíveis** e material mais complexo; para
palavras novas e texto expositivo, o bloco pode ser melhor. Regra prática:
**bloco na estreia, mistura na consolidação** — apresentar TCP e UDP
separados, depois intercalar perguntas que obriguem a discriminar. [6]

### 1.3 Dificuldades desejáveis — com condição

Espaçar, intercalar, testar e variar condições desaceleram o desempenho
durante a prática, mas melhoram retenção e transferência. A condição é
estrita: se o aluno não tem base para responder com sucesso, a dificuldade
vira **indesejável**. Para iniciante absoluto, apoio primeiro (analogia,
exemplo resolvido, dica) e retirada gradual do apoio. [7]

### 1.4 Feedback: especificidade importa mais que elogio

Meta-análise de 435 estudos: efeito médio do feedback d = 0,48, mas o
conteúdo muda tudo — sinal simples/elogio d ≈ 0,24; resposta certa
d ≈ 0,46; **feedback de alta informação** (o que errou, por quê e o que
fazer a seguir) d ≈ 0,99. Em ambiente computadorizado: feedback elaborado
0,49 > mostrar a resposta 0,32 > só certo/errado 0,05. Para iniciante em
conceito novo e complexo, feedback **imediato** após a tentativa; o
“adiamento” útil já é feito pelo espaçamento. [8][9][10]

### 1.5 Multimídia (Mayer) e carga cognitiva

Pessoas aprendem mais de palavras + gráficos do que só de palavras
(princípio multimídia). Princípios com efeitos consistentes nas revisões de
Mayer: **coerência** (tirar material estranho ao objetivo, d ≈ 0,70–0,86),
**sinalização** (destacar o essencial, d ≈ 0,46–0,70), **contiguidade
espacial/temporal** (palavra perto do gráfico e ao mesmo tempo),
**segmentação** (lição em partes no ritmo do aluno, d ≈ 0,67–0,70) e
**personalização** (linguagem conversacional, d ≈ 0,79). [11]

A teoria da carga cognitiva lembra que a memória de trabalho é pequena:
**exemplos resolvidos** (worked examples) ajudam o iniciante a não gastar
tudo procurando o caminho — meta-análise em matemática com g = 0,48 a favor
de estudar exemplos resolvidos sobre resolver sem apoio. Mas há o
**efeito de reversão por expertise**: o apoio que ajuda o iniciante pode
atrapalhar quem já domina; por isso o apoio deve **desvanecer** (fading):
exemplo completo → exemplo parcial → problema sozinho. [12][13]

### 1.6 Autoexplicação e elaboração

Pedir que o aluno explique com as próprias palavras tem efeito médio
g = 0,55 (meta-análise, 64 estudos, ~5.900 participantes). Prompts
conceituais (“explique o conceito”) rendem mais que prompts metacognitivos
genéricos, e escolher a explicação numa lista (múltipla escolha) é o formato
mais fraco — gerar a explicação é o que funciona. [14]

### 1.7 Metacognição e calibração de confiança

Alunos são mal calibrados: confundem familiaridade com domínio e
superestimam o quanto vão lembrar. Feedback sobre os próprios julgamentos
de confiança melhora a calibração e o desempenho — saber o que não sabe é o
que orienta a próxima revisão. Julgamentos feitos com atraso (na revisão,
dias depois) são mais honestos que os feitos logo após a aula. [15]

### 1.8 Domínio (mastery) sem trava frustrante

Programas de mastery (avançar após demonstrar domínio, com correção)
elevaram notas em ~0,5 desvio-padrão numa meta-análise de 108 avaliações,
mas revisões críticas encontram efeitos bem menores em testes padronizados.
O ingrediente ativo não é a trava, é o ciclo **testar → corrigir o erro
específico → retestar**. Porta de domínio suave + fila de pendências na
revisão funciona melhor para adulto iniciante que trava rígida. [16][17]

### 1.9 O que Duolingo, Anki e Brilliant ensinam (e onde tropeçam)

- **Duolingo:** repetição espaçada modelada de verdade (half-life
  regression, Settles & Meeder, 2016, ajustada em 12,9 milhões de registros)
  e mastery gamificado com desbloqueio. Ressalva: o famoso “+12% de
  engajamento” compara duas configurações do próprio modelo; contra o
  sistema anterior, os ganhos foram pequenos e as sessões de prática
  caíram. Gamificação sustenta hábito, mas não substitui explicação. [18]
- **Anki:** recuperação + espaçamento (SM-2 na origem, hoje também FSRS).
  Revisões sistemáticas em educação médica associam uso regular a melhor
  desempenho em provas padronizadas, mas a evidência é majoritariamente
  observacional, com viés de autosseleção — quem usa Anki já tende a
  estudar mais. O algoritmo agenda; quem aprende é a recuperação ativa. [19]
- **Brilliant:** aprendizagem ativa por problemas visuais interativos, com
  feedback imediato — alinhado a retrieval + multimídia. O risco do formato
  é virar reconhecimento guiado (tocar até acertar) sem produção nem
  espaçamento de longo prazo; sem revisão espaçada, o ganho evapora.

## 2. Auditoria didática do Paco (antes desta rodada)

### Já estava forte

- **Espinha dorsal certa:** quiz com explicação em toda questão + revisão
  espaçada SM-2 com segunda chance sem XP — as duas técnicas de utilidade
  alta, com feedback.
- **Segmentação e personalização (Mayer):** aula em 8 passos curtos no
  ritmo do aluno, analogia conversacional do Paco, diagrama/animação no
  passo Visualizar.
- **Profundidade calibrada:** teoria em 2 parágrafos, 4 pontos-chave, erro
  comum e prática por aula — sem parede de texto nem sucinto demais.
- **Domínio suave:** concluir exige ≥2/3, certificado exige quizBest ≥ 2,
  erros entram na revisão do dia; desbloqueio sequencial sem trava rígida.
- **Prática procedimental:** laboratório com ping validado e treinador de
  subnetting com tetos de XP anti-farm.

### Lacunas reais encontradas

1. **Recuperação só no fim:** os 7 primeiros passos eram exposição; a
   primeira tentativa de lembrar só vinha no quiz final.
2. **Reconhecimento puro:** todas as questões são múltipla escolha com as
   opções visíveis de cara — o aluno reconhece, não produz.
3. **Revisão em bloco previsível:** a fila vinha ordenada por lapsos/data,
   agrupando questões da mesma aula; nada de intercalação entre temas.
4. **Sem autoexplicação:** o Resumo era entregue pronto para reler — justo a
   técnica de baixa utilidade.
5. **Confiança não calibrada:** o app nunca perguntava “você tem certeza?”;
   erro com certeza (o mais importante de corrigir) passava igual aos outros.
6. **Feedback genérico no erro:** mostrava a explicação, mas não confrontava
   “você escolheu X; o certo é Y porque…”.
7. **Subnetting sem exemplo resolvido:** o treinador jogava o iniciante
   direto no problema, sem worked example nem solução passo a passo.
8. **Domínio invisível por módulo:** XP e aulas concluídas não dizem o que
   já consolidou; faltava termômetro por unidade.

## 3. O que foi aplicado (v9, local)

1. **Checkpoint “Pause e lembre”** após a Teoria de cada uma das 26 aulas:
   uma pergunta curta de recuperação com feedback imediato, sem XP, sem
   bloquear e fora do quiz/revisão — treino, não prova. (Retrieval
   distribuído dentro da aula.)
2. **Resumo com recuperação primeiro:** antes de ver o resumo, o aluno é
   convidado a **explicar com suas palavras** numa caixa de texto; ao
   revelar, confere o resumo e marca quais dos 4 pontos-chave lembrou.
   (Autoexplicação + recall, em vez de reler.)
3. **Revisão “pense antes das opções”:** a questão aparece sem alternativas;
   o aluno recupera de memória e só então toca em “Já pensei — mostrar
   opções”. (Produção antes de reconhecimento; dificuldade desejável.)
4. **Intercalação na revisão:** a fila mistura aulas/módulos
   (`interleaveReviewQueue`), evitando duas questões da mesma aula em
   sequência quando há alternativa, mantendo a prioridade por lapsos dentro
   de cada aula. A tela explica o porquê da mistura.
5. **Confiança e calibração:** antes de corrigir na revisão, o aluno pode
   declarar “Chutei / acho que sei” ou “Tenho certeza”. O app registra
   (campo `calibration`, sanitizado e sincronizado com merge por maior
   contador), devolve feedback específico (“você tinha certeza e errou:
   esse é o erro que mais ensina”) e mostra o resumo de calibração na tela
   de Revisão a partir de 5 respostas.
6. **Feedback que confronta a escolha:** no quiz e na revisão, o erro agora
   diz “Você escolheu X. O certo é Y: …” seguido da explicação existente.
7. **Exemplo resolvido no subnetting:** cartão expansível com um /26
   resolvido passo a passo antes do exercício e, após responder, a solução
   do exercício atual em 3 passos (bits → bloco → rede/broadcast/hosts).
   (Worked example + fading: apoio disponível, não obrigatório.)
8. **Domínio por unidade na trilha:** cada módulo mostra “Domínio: N% ·
   rótulo (aulas · questões consolidadas)” com barra — metade aulas
   concluídas, metade questões com intervalo ≥ 14 dias na revisão.
   Termômetro, não trava.

Compatibilidade: nenhum ID, conteúdo, regra de XP ou schema foi quebrado.
O único campo novo de estado é `calibration`, com padrão zerado para
estados antigos, sanitização de contadores incoerentes e merge na nuvem
sem somar (maior valor por campo, como o XP).

## 4. O que ficou de fora — e por quê

- **Formatos novos de questão** (completar, ordenar etapas, prever o
  próximo salto): a evidência favorece produção, mas exige autoria e UI
  novas para 26 aulas; fica como próximo passo natural, começando por
  ordenar o encapsulamento/handshake e completar portas/protocolos.
- **Feedback específico por alternativa errada** (por que cada distrator
  está errado): seria o ideal (feedback de alta informação), mas são ~150
  textos novos; o confronto escolha×certo + explicação atual cobre parte do
  ganho sem risco de conteúdo apressado.
- **Cenas animadas nas outras aulas** (DNS, TCP, roteamento): multimídia
  ajuda, mas cada cena é roteiro próprio; a estrutura `PACO_SCENES` já
  suporta.
- **FSRS no lugar do SM-2:** ganho provável pequeno para o volume atual de
  questões; SM-2 simples e testado vence troca de algoritmo sem dados.
- **Trava de domínio rígida:** evidência mista e risco de abandono do
  adulto iniciante; mantida a porta suave (≥2/3) + revisão.
- **Ranking/ligas sociais:** gamificação social não é evidência de
  aprendizagem e exigiria servidor/validação anti-fraude.

## 5. Testes e verificação

- `TZ=America/Sao_Paulo node --test "tests/*.test.js"`: **53/53**
  (48 anteriores + 5 novos: checkpoint nas 26 aulas, intercalação,
  calibração, domínio do módulo e merge da calibração).
- `node --check` em `app.js`, `sync.js` e `sw.js`: OK.
- Verificação visual headless (Chromium) desktop 1280px e mobile 390px:
  checkpoint com feedback, caixa de autoexplicação e checklist de 4 itens,
  revisão com opções ocultas até revelar, confiança e feedback, exemplo
  resolvido de subnetting e domínio na trilha; **overflow horizontal 0**
  nos dois tamanhos. Um defeito foi achado e corrigido no caminho: o botão
  “Corrigir” aparecia antes de revelar as opções (`.btn` sobrescrevia o
  atributo `hidden`).
- Cache **v9** com URLs `?v=9` coerentes (index, service worker e testes).
- Prévia de arquivo único regenerada para teste antes de publicar.

## Fontes

1. Dunlosky, J. et al. (2013). *Improving Students' Learning With Effective
   Learning Techniques*. https://pubmed.ncbi.nlm.nih.gov/26173288/?ref=aliabdaal.ghost.io
2. Rowland, C. A. (2014). *The effect of testing versus restudy on
   retention: a meta-analytic review of the testing effect*.
   https://pubmed.ncbi.nlm.nih.gov/25150680
3. Yang, C. et al. (2021). *Testing (quizzing) boosts classroom learning: A
   systematic and meta-analytic review*. https://pubmed.ncbi.nlm.nih.gov/33683913
4. Cepeda, N. J. et al. (2006). *Distributed Practice in Verbal Recall
   Tasks: A Review and Quantitative Synthesis*.
   http://eb-pub-jschol4-prd.escholarship.org/content/qt3rr6q10c/qt3rr6q10c.pdf
5. Cepeda, N. J. et al. (2008). *Spacing Effects in Learning: A Temporal
   Ridgeline of Optimal Retention*.
   https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2008.02209.x/
6. Brunmair, M. & Richter, T. (2019). *Similarity matters: A meta-analysis
   of interleaved learning and its moderators*.
   https://pubmed.ncbi.nlm.nih.gov/31556629/
7. Bjork, E. L. & Bjork, R. A. (2011). *Making things hard on yourself, but
   in a good way: Creating desirable difficulties to enhance learning*.
   https://psycnet.apa.org/record/2011-19926-008
8. Wisniewski, B., Zierer, K. & Hattie, J. (2020). *The Power of Feedback
   Revisited: A Meta-Analysis of Educational Feedback Research*.
   https://pubmed.ncbi.nlm.nih.gov/32038429/
9. Van der Kleij, F. M. et al. (2015). *Effects of feedback in a
   computer-based learning environment on students' learning outcomes: A
   meta-analysis*. https://psycnet.apa.org/record/2015-51990-001
10. Shute, V. J. (2008). *Focus on Formative Feedback*.
    https://myweb.fsu.edu/vshute/pdf/shute%202008_b.pdf
11. Mayer, R. E. (2017). *Using multimedia for e-learning*. Journal of
    Computer Assisted Learning. https://onlinelibrary.wiley.com/doi/abs/10.1111/jcal.12197
12. Barbieri, C. A. et al. (2023), meta-análise de exemplos resolvidos em
    matemática (g = 0,48), conforme síntese em
    https://edufabtech.com/blog/cognitive-load-theory-worked-examples-instructional-design
13. Tetzlaff, L. et al. (2025), meta-análise do efeito de reversão por
    expertise (60 experimentos), conforme síntese em
    https://thelearningcurve.net/library/expertise-reversal-effect/
14. Bisra, K. et al. (2018). *Inducing Self-Explanation: a Meta-Analysis*.
    Educational Psychology Review. https://gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf
15. Callender, A. A., Franco-Watkins, A. M. & Roberts, A. S. (2016).
    *Improving metacognition in the classroom through instruction, training,
    and feedback*. https://knilt.arcc.albany.edu/images/a/ae/Improving_metacognition_in_the_classroom_through_instruction,_training,_and_feedback.pdf
16. Kulik, C.-L. C., Kulik, J. A. & Bangert-Drowns, R. L. (1990).
    *Effectiveness of mastery learning programs: A meta-analysis*.
    https://psycnet.apa.org/record/1991-05851-001
17. Slavin, R. E. (1987). *Mastery Learning Reconsidered*.
    https://Gwern.net/doc/psychology/1987-slavin.pdf
18. Settles, B. & Meeder, B. (2016). *A Trainable Spaced Repetition Model
    for Language Learning*. ACL. https://research.duolingo.com/papers/settles.acl16.pdf
19. *Anki Use and Academic Performance in Medical Education: A Systematic
    Review of Evidence and Learning Theory* (2026).
    https://pmc.ncbi.nlm.nih.gov/articles/PMC13197492/

## 6. Evidências complementares (segunda rodada de fontes)

- **Meta-meta-análise multimídia** (Noetel et al., 2022; 29 revisões, 1.189
  estudos, 78.177 participantes): 11 princípios com efeitos positivos;
  maiores benefícios para contiguidade temporal/espacial e sinalização, com
  evidência robusta também para segmentação, coerência, personalização e
  agentes pedagógicos. Diagrama deve carregar a relação, não enfeitar.
  https://psycnet.apa.org/record/2022-59299-003
- **Meta-análise do corpus de Mayer** (Cromley & Chen, 2025; 92 artigos,
  181 estudos, g geral = 0,37): texto + diagramas com efeitos grandes e
  consistentes; animação/jogos/simulações menos consistentes. Investir em
  diagrama sinalizado e autoexplicação antes de animação chamativa.
  https://experts.illinois.edu/en/publications/a-meta-analysis-of-richard-mayers-multimedia-learning-research-se/
- **Carga cognitiva** (Sweller, van Merriënboer & Paas, 2019): memória de
  trabalho limitada; isolar elementos de alta interatividade (máscara,
  gateway) antes de integrar, evitar atenção dividida e redundância.
  https://docslib.org/download/10831908/cognitive-architecture-and-instructional-design-20-years-later
- **Fading + autoexplicação** (Atkinson, Renkl & Merrill, 2003): remover
  gradualmente passos resolvidos e pedir o princípio de cada passo produziu
  efeitos médios a grandes em transferência, sem tempo extra.
  https://eric.ed.gov/?id=EJ678596
- **Metacompreensão é só moderada** (Prinz, Golke & Wittwer, 2020; 94
  estudos, r = 0,24): “entendeu?” não decide revisão; desempenho em
  recuperação e erro com alta confiança, sim.
  https://www.researchgate.net/publication/343941125_How_accurately_can_learners_discriminate_their_comprehension_of_texts_A_comprehensive_meta-analysis_on_relative_metacomprehension_accuracy_and_influencing_factors
- **Calibrar calibração** (Gutierrez de Blume, 2022; 56 efeitos, 7.667
  participantes): instrução em estratégias reduz erro de monitoramento,
  com efeitos maiores para julgamentos de confiança antes/depois da resposta.
  https://psycnet.apa.org/record/2021-86600-001
- **Gamificação** (Sailer & Homner, 2020): efeitos pequenos — cognitivo
  g = 0,49, motivacional g = 0,36, comportamental g = 0,25; só o cognitivo
  se manteve nos estudos mais rigorosos. Recompensa deve amarrar em
  recuperação/revisão, não em presença. https://psycnet.apa.org/record/2019-48906-001
- **Duolingo** (Jiang et al., 2024): ganhos em leitura/escuta entre quem
  concluiu o curso básico; literatura dominada por engajamento, amostras de
  concluintes e pesquisadores ligados à empresa — copiar loop curto e
  feedback imediato, não a sensação de domínio por reconhecimento.
  https://www.scribd.com/document/949892766/Jiang-Etal-2024Duolingo-English-ReadingListening-CALICO
- **Brilliant:** evidência independente escassa (registro ERIC de estudo
  quase-experimental sem resultados no resumo); copiar manipulação do
  modelo com feedback explicativo, cuidando para não virar tentativa-e-erro
  sem exemplo resolvido prévio. https://eric.ed.gov/?id=EJ1473924
- **Anki:** base forte é a prática distribuída (Cepeda et al., 2006; 839
  avaliações, 317 experimentos, https://pubmed.ncbi.nlm.nih.gov/16719566/);
  evidência específica do Anki é observacional e mista fora de provas de
  fato. Teto diário de revisão e itens de cenário evitam “dívida de revisão”.


## Enriquecimento F2 (2026-12-25) — imagens e conteúdo bom

Rodada pedida pelo Ismael ("enriqueça o conteúdo do paco com imagens e todo
tipo de conteúdo bom"), construída localmente para prévia, sem publicar.
Auditoria antes: 36 aulas, 126 questões, 12 diagramas, 5 cenas, 6 missões
IOS, 4 cenários, CCNA 69% (domínio 4.0 em 57%, o mais fraco).

O que entrou, e por quê (didática):

- **Diagrama em toda aula (12 → 41).** Princípio multimídia de Mayer:
  palavra + gráfico aprendem mais que palavra só. Os 29 diagramas novos são
  SVG original gerado por três moldes (fluxo, comparação, pilha) com
  legenda e texto alternativo, legíveis no celular e no modo noturno, sem
  imagem externa — custo zero e offline de verdade.
- **5 aulas novas no padrão completo** fechando parciais do domínio 4.0 e
  vizinhos: ACLs (m8l4), NAT/PAT na configuração (m6l7), segurança na
  camada 2 (m8l5), ping que mente/IP fixo (m9l5) e syslog (m10l5). A m9l5
  e o cenário ts5 transformam um caso real de trabalho — softphone SIP que
  só registra de IP autorizado, ping "host inacessível" respondido pela
  própria máquina — em conteúdo anonimizado com IPs fictícios: exemplo
  resolvido da vida real, que é o que fixa.
- **4ª questão nas 18 aulas que tinham 3** (126 → 164 questões), todas de
  cenário aplicado com feedback que confronta o erro — practice testing
  com feedback, a técnica de utilidade alta.
- **Prática procedimental:** 3 missões IOS novas (ACL, PAT com overload,
  port security; 6 → 9) e 3 cenários de troubleshooting (4 → 7), porque
  conceito sem mão na massa era exatamente o que marcava tópico como
  "parcial" no mapa CCNA.
- **3 cenas animadas novas** (ACL filtrando, NAT traduzindo, tag 802.1Q no
  trunk; 5 → 8), com o mesmo reduced-motion das anteriores.
- **Flashcards (24), cheat sheet e glossário (24)** no laboratório:
  recuperação ativa curta e referência rápida offline, sem XP para não
  virar farm.
- **Mapa CCNA recalculado com o mesmo critério:** 69% → 72% (domínio 4.0:
  57% → 71%; ACL e NAT/PAT viraram "coberto" por terem aula + prática).
  Segurança L2 e syslog seguem parciais honestos: têm aula, falta prática
  de comandos dos dois.

Progresso preservado: IDs antigos intactos, questões novas no fim de cada
quiz, aulas novas anexadas ao fim dos módulos (aula concluída continua
desbloqueada). Cache preparado em v13. Testes: 66/66.
