"use strict";
/* Redes com Paco — versão estática para GitHub Pages.
   Edite as aulas no array MODULES abaixo. Sem build, sem dependências. */

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Datas sempre no fuso local do aluno (YYYY-MM-DD): o "dia" da revisão,
   do streak e das missões vira à meia-noite local, não às 21h de Brasília. */
const todayKey = (d=new Date()) => {
  const p=(n)=>String(n).padStart(2,"0");
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
};
const parseDayKey = (key) => {
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key||""));
  if(!m) return null;
  const d=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]),12,0,0,0);
  return todayKey(d)===key ? d : null;
};
const addDays = (days, fromKey=todayKey()) => {
  const d=parseDayKey(fromKey) || new Date();
  d.setDate(d.getDate()+days);
  return todayKey(d);
};
const normalizeText = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const shuffled = (arr) => {
  const out=[...arr];
  for(let i=out.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [out[i],out[j]]=[out[j],out[i]]; }
  return out;
};
const prefersReducedMotion = () => typeof window!=="undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollBehavior = () => prefersReducedMotion() ? "auto" : "smooth";

function pacoSVG(mood="happy"){
  const mouth = mood==="sad" ? "M205 365q51-38 102 0" : mood==="think" ? "M218 358h76" : "M205 350q51 42 102 0";
  const eyes = mood==="celebrate"
    ? '<path d="M178 282q27-28 54 0M280 282q27-28 54 0" fill="none" stroke="#1f2937" stroke-width="16" stroke-linecap="round"/>'
    : '<circle cx="205" cy="282" r="28" fill="#1f2937"/><circle cx="307" cy="282" r="28" fill="#1f2937"/><circle cx="215" cy="272" r="9" fill="#fff"/><circle cx="317" cy="272" r="9" fill="#fff"/>';
  return `<svg viewBox="0 0 512 512" role="img" aria-label="Paco, o pacotinho de dados">
    <g stroke="#14532d" stroke-width="18" stroke-linecap="round"><path d="M196 150 L150 78"/><path d="M316 150 L362 78"/></g>
    <circle cx="146" cy="70" r="28" fill="#ffc800" stroke="#14532d" stroke-width="14"/>
    <circle cx="366" cy="70" r="28" fill="#1cb0f6" stroke="#14532d" stroke-width="14"/>
    <rect x="112" y="138" width="288" height="268" rx="72" fill="#58cc02" stroke="#14532d" stroke-width="18"/>
    <rect x="142" y="168" width="228" height="208" rx="52" fill="#fff"/>
    ${eyes}
    <path d="${mouth}" fill="none" stroke="#1f2937" stroke-width="18" stroke-linecap="round"/>
    <circle cx="170" cy="332" r="20" fill="#ffb3c1" opacity=".85"/><circle cx="342" cy="332" r="20" fill="#ffb3c1" opacity=".85"/>
    <rect x="196" y="150" width="120" height="26" rx="13" fill="#ff9600"/>
  </svg>`;
}
function paintPacos(root=document){ $$("[data-paco]",root).forEach(el=>{ el.innerHTML=pacoSVG(el.dataset.paco||"happy"); }); }

/* Ícones da interface: SVG inline, um só estilo (stroke 2, cantos
   arredondados), sem dependência externa. Emojis ficam só no
   conteúdo pedagógico e nas falas do Paco. */
const ICON_PATHS={
  flame:'<path d="M12 3c1 3-2 4.5-2 7a2 2 0 0 0 4 0c0-1-.5-2-.5-2s3.5 2 3.5 6a5 5 0 0 1-10 0c0-5 4-7 5-11z"/>',
  gem:'<path d="M6 3h12l3 5-9 13L3 8l3-5z"/><path d="M3 8h18"/><path d="M12 21 8.5 8 12 3l3.5 5L12 21z"/>',
  heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7z"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
  review:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  wrench:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>',
  sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  calc:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 19h7"/>',
  cloud:'<path d="M7 18h10a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.2 11 3.8 3.8 0 0 0 7 18z"/>',
  trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
  sliders:'<path d="M4 7h9M19 7h1M4 12h3M13 12h7M4 17h11M21 17h-2"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="17" r="2.2"/>',
  lock:'<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  crown:'<path d="M4 18h16"/><path d="M4 18 2.8 9 8 13l4-6.5L16 13l5.2-4L20 18"/>',
  activity:'<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
  check:'<path d="M4.5 12.5 10 18 19.5 6.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  camera:'<path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>'
};
const icon=(name)=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]||""}</svg>`;

/* ---------- Conteúdo: 10 módulos, 30 aulas, 90 questões ---------- */
const Q=(q,options,answer,explain)=>({q,options,answer,explain});
const L=(id,title,icon,analogy,theory,visual,example,summary,quiz)=>({id,title,icon,analogy,theory,visual,example,summary,quiz});

const MODULES=[
{id:"m1",title:"Fundamentos de Redes",color:"#58cc02",desc:"O que são redes e como os aparelhos conversam",lessons:[
 L("m1l1","O que é uma rede?","🌐","Imagine uma cidade: casas sozinhas não conversam. Com ruas e correios, cartas vão de uma casa a outra. Numa rede, os computadores são as casas e os dados são as cartas — eu, o Paco, sou um pacotinho viajando pelas ruas.",
 "Uma rede de computadores conecta dispositivos para compartilhar dados e recursos. Cada mensagem é dividida em pacotes, que viajam até o destino e são remontados lá. Sem rede, cada aparelho só sabe o que está nele; com rede, eles cooperam.",
 ["💻 PC","📦 Pacote (eu!)","🛣️ Rede","💻 Outro PC"],
 "Quando você manda uma foto no WhatsApp, ela vira vários pacotes que atravessam sua casa, a operadora e os servidores até chegar no celular do amigo.",
 "Rede = dispositivos conectados trocando pacotes. Pacotes são pedacinhos da mensagem com endereço de destino.",
 [Q("O que viaja pela rede quando você envia uma foto?",["Um cabo inteiro","Pacotes de dados","A tela do celular"],1,"A foto é dividida em pacotes, que são remontados no destino."),
  Q("Verdadeiro ou falso: sem rede, um computador ainda pode usar seus próprios arquivos.",["Verdadeiro","Falso"],0,"Verdadeiro. A rede serve para compartilhar e comunicar; o uso local continua.")]),
 L("m1l2","LAN, WAN, MAN e PAN","🏠","Pense em distâncias: seu quarto (PAN), sua casa (LAN), sua cidade (MAN) e o país inteiro (WAN). Quanto maior a área, mais infraestrutura para me levar.",
 "PAN é a rede pessoal (Bluetooth, relógio). LAN é a rede local (casa, escritório). MAN cobre uma cidade. WAN liga cidades e países — a internet é a maior WAN, formada por muitas redes conectadas.",
 ["⌚ PAN","🏠 LAN","🏙️ MAN","🌎 WAN / Internet"],
 "Seu Wi-Fi de casa é uma LAN. Ao acessar um site em outro país, seu pacote sai da LAN e atravessa WANs de várias operadoras.",
 "PAN < LAN < MAN < WAN em alcance. A internet conecta redes do mundo todo.",
 [Q("O Wi-Fi da sua casa forma principalmente uma…",["PAN","LAN","WAN"],1,"É uma rede local: LAN."),
  Q("A internet é melhor descrita como…",["Uma única rede gigante de um dono só","Muitas redes conectadas","Um cabo submarino só"],1,"Internet = inter + redes: várias redes cooperando.")]),
 L("m1l3","Internet e intranet","🏢","A internet é a rua pública da cidade. A intranet é o corredor interno de uma empresa: só quem trabalha lá entra, com crachá.",
 "Internet é pública e global. Intranet é uma rede privada de uma organização, usando as mesmas tecnologias (navegador, servidores), mas com acesso restrito. Extranet libera parte dela para parceiros autorizados.",
 ["🌐 Internet","🔐 Firewall","🏢 Intranet"],
 "O portal de RH da empresa, que só abre com login da firma, é intranet. O site público da mesma empresa está na internet.",
 "Mesma tecnologia, públicos diferentes: internet aberta, intranet fechada.",
 [Q("Uma intranet é…",["A internet lenta","Rede privada de uma organização","Um tipo de cabo"],1,"É a rede interna, com acesso controlado."),
  Q("Verdadeiro ou falso: intranet pode usar navegador e páginas como a internet.",["Verdadeiro","Falso"],0,"Verdadeiro. Muda o acesso, não a tecnologia básica.")]),
 L("m1l4","Topologias e cliente-servidor","⭐","Numa roda de conversa, todos falam com todos (malha). Com um professor no centro, todos falam com ele (estrela) — é assim que o switch organiza sua casa.",
 "Topologia é o desenho das conexões: estrela (um centro, comum hoje), barramento (um cabo compartilhado, antiga), anel e malha (vários caminhos, mais resistente). No modelo cliente-servidor, o cliente pede e o servidor responde; em peer-to-peer, todos pedem e servem.",
 ["💻 Cliente","⭐ Switch","🖥️ Servidor"],
 "Ao abrir um site, seu navegador é o cliente e o computador que guarda o site é o servidor.",
 "Estrela domina nas LANs. Cliente pede, servidor entrega.",
 [Q("Na topologia em estrela, os dispositivos se ligam a…",["Um dispositivo central","Todos os outros sempre","Nenhum cabo"],0,"O centro costuma ser um switch."),
  Q("Quem faz o pedido no modelo cliente-servidor?",["O servidor","O cliente","O cabo"],1,"O cliente pede; o servidor responde.")])
]},
{id:"m2",title:"Modelo OSI e TCP/IP",color:"#1cb0f6",desc:"As camadas que organizam a conversa",lessons:[
 L("m2l1","As 7 camadas do OSI","🎂","Um bolo de 7 camadas: cada camada tem um sabor e um trabalho. Se o recheio der problema, você sabe em que camada mexer sem desmontar o bolo todo.",
 "De baixo para cima: 1 Física (sinais e cabos), 2 Enlace (quadros, MAC, switch), 3 Rede (IP, roteador), 4 Transporte (TCP/UDP, portas), 5 Sessão, 6 Apresentação (formato/criptografia) e 7 Aplicação (HTTP, DNS). Cada camada presta serviço à de cima.",
 ["7 Aplicação","6 Apresentação","5 Sessão","4 Transporte","3 Rede","2 Enlace","1 Física"],
 "Um problema de cabo solto é camada 1; IP errado é camada 3; site fora do ar pode ser camada 7. Diagnosticar por camada economiza tempo.",
 "OSI organiza a rede em 7 responsabilidades, do sinal elétrico ao aplicativo.",
 [Q("Endereço IP mora em qual camada OSI?",["Física","Rede","Aplicação"],1,"Camada 3, a de Rede."),
  Q("Switch comum trabalha principalmente na camada…",["Enlace","Sessão","Apresentação"],0,"Camada 2, usando endereços MAC.")]),
 L("m2l2","TCP/IP na prática","🧭","O OSI é o mapa de estudos; o TCP/IP é a estrada real por onde eu viajo todo dia na internet.",
 "O modelo TCP/IP tem 4 camadas: Acesso à rede, Internet (IP), Transporte (TCP/UDP) e Aplicação (HTTP, DNS, DHCP). Ele é o modelo usado na internet de verdade; o OSI é mais usado para ensinar e diagnosticar.",
 ["Aplicação","Transporte","Internet","Acesso à rede"],
 "Ao abrir um site: HTTP (aplicação) usa TCP (transporte), que usa IP (internet), que usa Wi-Fi/Ethernet (acesso).",
 "TCP/IP: 4 camadas práticas. OSI: 7 camadas de referência.",
 [Q("Quantas camadas tem o modelo TCP/IP clássico?",["4","7","2"],0,"Acesso, Internet, Transporte e Aplicação."),
  Q("HTTP fica na camada de…",["Internet","Aplicação","Acesso à rede"],1,"HTTP é protocolo de aplicação.")]),
 L("m2l3","Encapsulamento","✉️","É como colocar uma carta num envelope, o envelope numa caixa e a caixa num caminhão. Cada camada coloca seu rótulo em volta de mim.",
 "Ao descer pelas camadas, cada uma adiciona um cabeçalho: dados viram segmento (transporte), pacote (rede), quadro (enlace) e bits (física). No destino, o processo inverso remove os cabeçalhos até a mensagem original.",
 ["Dados","Segmento","Pacote","Quadro","Bits"],
 "O cabeçalho IP diz de onde vim e para onde vou; o do TCP diz a porta e a ordem; o do quadro diz o MAC do próximo salto.",
 "Encapsular é embrulhar com cabeçalhos; desencapsular é desembrulhar no destino.",
 [Q("Na camada de rede, a unidade de dados chama-se…",["Quadro","Pacote","Bit"],1,"Pacote IP."),
  Q("Verdadeiro ou falso: cada camada adiciona seu próprio cabeçalho.",["Verdadeiro","Falso"],0,"Verdadeiro. É o coração do encapsulamento.")])
]},
{id:"m3",title:"Endereçamento IP",color:"#ff9600",desc:"Endereços, máscaras e sub-redes",lessons:[
 L("m3l1","IPv4, IPv6, público e privado","🏠","IP é o endereço da casa. Endereço privado é o número do apartamento dentro do prédio; o público é o endereço do prédio na rua, único na cidade.",
 "IPv4 tem 32 bits (ex.: 192.168.1.10) e endereços limitados. IPv6 tem 128 bits e resolve a escassez. Faixas privadas IPv4: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 — usadas dentro de casa/empresa, sem rotear na internet.",
 ["192.168.1.10","🏠 Rede privada","🌐 IP público"],
 "Seu celular em casa pode ser 192.168.1.23, mas os sites veem o IP público do seu roteador.",
 "Privado = interno e reutilizável. Público = único na internet. IPv6 é o futuro com espaço de sobra.",
 [Q("Qual é um endereço privado?",["8.8.8.8","192.168.0.15","200.160.2.3"],1,"192.168.0.0/16 é faixa privada."),
  Q("IPv6 foi criado principalmente porque…",["IPv4 era rápido demais","Os endereços IPv4 estavam acabando","Cabos ficaram curtos"],1,"Escassez de endereços IPv4.")]),
 L("m3l2","Máscara, gateway e CIDR","🚪","A máscara diz onde termina a rua e começa o número da casa. O gateway é a portaria do prédio: para sair, eu passo por ele.",
 "A máscara separa a parte de rede da parte de host. Em CIDR, /24 significa 24 bits de rede (máscara 255.255.255.0). O gateway padrão é o roteador usado para falar com outras redes; sem ele, só converso dentro da minha rede.",
 ["💻 192.168.1.10/24","🚪 Gateway .1","🌐 Internet"],
 "PC 192.168.1.10/24 com gateway 192.168.1.1: para falar com 192.168.1.20 vai direto; para um site, entrega ao gateway.",
 "Máscara define a rede local. Gateway é a saída para outras redes.",
 [Q("/24 corresponde a qual máscara?",["255.255.0.0","255.255.255.0","255.0.0.0"],1,"24 bits ligados: 255.255.255.0."),
  Q("Sem gateway configurado, o PC…",["Não liga","Só fala na rede local","Vira servidor"],1,"Ele não sabe para onde mandar pacotes de fora.")]),
 L("m3l3","Subnetting sem medo","🍕","Dividir uma pizza grande em fatias menores: cada sub-rede é uma fatia com seu próprio endereço, e sobra menos desperdício.",
 "Subnetting divide uma rede em sub-redes menores pegando bits de host. Em /24 há 256 endereços e 254 hosts úteis. Em /26, 64 endereços e 62 hosts por sub-rede. Endereço de rede é o primeiro; broadcast, o último; hosts ficam no meio.",
 ["192.168.1.0/26","192.168.1.64/26","192.168.1.128/26","192.168.1.192/26"],
 "Uma empresa separa vendas, suporte e servidores em sub-redes diferentes para organizar e proteger cada setor.",
 "Mais bits de rede = mais sub-redes, menos hosts em cada uma. Treine no treinador de subnetting da aba Mais.",
 [Q("Quantos hosts úteis tem uma rede /24?",["256","254","250"],1,"256 menos rede e broadcast = 254."),
  Q("O último endereço de uma sub-rede é o…",["Gateway","Broadcast","DNS"],1,"Broadcast fala com todos da sub-rede.")])
]},
{id:"m4",title:"Protocolos de Rede",color:"#ce82ff",desc:"TCP, UDP, DNS, DHCP e amigos",lessons:[
 L("m4l1","TCP x UDP","📬","TCP é carta registrada com aviso de recebimento: confere tudo e reenvia o que sumir. UDP é gritar do outro lado da rua: rápido, mas sem garantia.",
 "TCP é orientado a conexão, confiável, ordena e retransmite — ideal para web, e-mail e arquivos. UDP é simples e rápido, sem garantia — ideal para vídeo ao vivo, jogos e chamadas, onde atrasar é pior que perder um pacotinho.",
 ["TCP ✅ confiável","UDP ⚡ rápido"],
 "Baixar um arquivo usa TCP para vir perfeito. Uma chamada de vídeo usa UDP para não travar esperando retransmissão.",
 "TCP = confiabilidade. UDP = velocidade e baixa latência.",
 [Q("Para baixar um arquivo sem erros, melhor usar…",["UDP","TCP","ICMP"],1,"TCP garante entrega e ordem."),
  Q("Verdadeiro ou falso: UDP retransmite pacotes perdidos automaticamente.",["Verdadeiro","Falso"],1,"Falso. UDP não garante entrega.")]),
 L("m4l2","DNS e DHCP","📒","DNS é a agenda de contatos: você fala o nome, ele acha o número. DHCP é a recepção do hotel: ao chegar, ele te entrega um quarto (IP) sem você pedir no balcão.",
 "DNS traduz nomes como exemplo.com em endereços IP. DHCP entrega automaticamente IP, máscara, gateway e DNS ao dispositivo que entra na rede. Sem DNS, sites pelo nome param; sem DHCP, cada aparelho precisaria de IP manual.",
 ["exemplo.com","📒 DNS","93.184.215.14"],
 "Se o Wi-Fi conecta mas nenhum site abre pelo nome, desconfie do DNS. Se o aparelho pega um IP estranho 169.254.x.x, desconfie do DHCP.",
 "DNS = nomes viram IP. DHCP = configuração automática ao entrar na rede.",
 [Q("Qual protocolo entrega IP automaticamente?",["DNS","DHCP","FTP"],1,"DHCP configura o cliente."),
  Q("O DNS traduz…",["IP em cabo","Nome em endereço IP","Wi-Fi em senha"],1,"Nome amigável vira endereço.")]),
 L("m4l3","HTTP, HTTPS, SSH, ICMP e ARP","🔐","HTTPS é conversar dentro de uma cabine com vidro fosco: ninguém de fora entende. HTTP é gritar no meio da praça.",
 "HTTP transfere páginas na porta 80; HTTPS (443) adiciona criptografia TLS. SSH (22) acessa outro computador com segurança. FTP/SFTP transferem arquivos. ICMP carrega mensagens de controle, como o ping. ARP descobre o MAC de um IP dentro da rede local.",
 ["HTTP 80","HTTPS 443 🔐","SSH 22","Ping = ICMP"],
 "O cadeado no navegador indica HTTPS: seus dados viajam criptografados entre você e o site.",
 "Portas famosas: HTTP 80, HTTPS 443, SSH 22, DNS 53. Ping usa ICMP. ARP liga IP ao MAC local.",
 [Q("Qual porta usa o HTTPS?",["80","443","22"],1,"HTTPS usa 443."),
  Q("O comando ping usa qual protocolo?",["ARP","ICMP","DHCP"],1,"Ping envia ICMP Echo Request.")]),
 L("m4l4","Registros DNS: a agenda detalhada","📇","A agenda de contatos não guarda só números: tem o endereço da casa, o apelido, o endereço para cartas e até quem é o dono da agenda. No DNS, cada tipo de registro é uma dessas anotações, e confundir um com outro é mandar a carta para o lugar errado.",
 "Registros DNS são as anotações da zona: A aponta um nome para um IPv4, AAAA para um IPv6, CNAME cria um apelido para outro nome, MX indica os servidores de e-mail do domínio, NS diz quais servidores são autoritativos pela zona e PTR faz o caminho inverso, do IP para o nome.",
 ["A → IPv4","AAAA → IPv6","CNAME → apelido","MX → e-mail","NS → quem manda na zona","PTR → IP vira nome"],
 "O site abre, mas o e-mail da empresa parou de chegar: o registro A está certo e o MX está errado. Cada sintoma aponta para um registro diferente.",
 "A/AAAA = endereço, CNAME = apelido, MX = correio, NS = autoridade da zona, PTR = consulta reversa. Diagnosticar é casar o sintoma com o registro certo.",
 [Q("Qual registro aponta um nome para um endereço IPv6?",["A","AAAA","MX"],1,"AAAA é o registro de endereço IPv6; A é o de IPv4."),
  Q("O site da empresa abre, mas ninguém recebe e-mail no domínio. Qual registro investigar primeiro?",["PTR","MX","NS"],1,"MX indica os servidores de e-mail do domínio; site ok com e-mail quebrado aponta para ele.")])
]},
{id:"m5",title:"Equipamentos de Rede",color:"#ff4b4b",desc:"Roteadores, switches e companhia",lessons:[
 L("m5l1","Roteador, switch, hub e modem","🚦","O switch é o carteiro do prédio: entrega cada carta no apartamento certo. O roteador é a portaria que liga o prédio à rua. O hub antigo gritava a carta para todo mundo ouvir.",
 "Switch conecta dispositivos da LAN e entrega quadros pelo MAC. Roteador conecta redes diferentes e escolhe caminhos pelo IP. Modem traduz o sinal da operadora. Hub repete tudo para todas as portas — obsoleto e inseguro. Access Point oferece Wi-Fi ligado à rede cabeada.",
 ["💻","⭐ Switch","🚦 Roteador","🌐 Internet"],
 "Em casa, a caixinha da operadora costuma juntar modem, roteador, switch e access point num aparelho só.",
 "Switch = dentro da rede. Roteador = entre redes. Modem = conversa com a operadora.",
 [Q("Quem conecta sua rede de casa à internet?",["Hub","Roteador","Patch panel"],1,"O roteador faz a ponte entre redes."),
  Q("Verdadeiro ou falso: o hub envia os dados para todas as portas.",["Verdadeiro","Falso"],0,"Verdadeiro. Por isso caiu em desuso.")]),
 L("m5l2","Firewall, AP e cabeamento","🧱","Firewall é o segurança da portaria com uma lista: quem pode entrar, quem não pode. O cabeamento é a fiação bem feita que ninguém vê, mas tudo depende dela.",
 "Firewall filtra tráfego por regras (origem, destino, porta, aplicação). Access Points devem ser posicionados e configurados com canais que não briguem. Cabeamento estruturado usa patch panels, cabos de par trançado (Cat5e/Cat6) e fibra óptica para distâncias e velocidades maiores.",
 ["🌐 Internet","🧱 Firewall","🏠 LAN"],
 "Um firewall pode liberar a porta 443 para o servidor web e bloquear todo o resto vindo da internet.",
 "Firewall controla o que passa. Bom cabeamento evita problema que nenhum software conserta.",
 [Q("A função principal do firewall é…",["Acelerar o Wi-Fi","Filtrar tráfego por regras","Guardar arquivos"],1,"Ele permite ou bloqueia conforme regras."),
  Q("Fibra óptica é especialmente boa para…",["Distâncias longas e alta velocidade","Só redes pequenas","Substituir senhas"],0,"Fibra leva luz longe e rápido.")])
]},
{id:"m6",title:"Roteamento e Switching",color:"#00b8a9",desc:"VLANs, NAT e caminhos",lessons:[
 L("m6l1","VLANs: redes dentro da rede","🏢","Um prédio, vários condomínios separados: mesmo endereço físico, mas moradores de um não entram no outro sem passar pela portaria.",
 "VLAN separa logicamente uma rede física em várias redes. Portas access pertencem a uma VLAN; portas trunk carregam várias VLANs entre switches, marcando quadros com 802.1Q. Para VLANs conversarem entre si, é preciso um roteador ou switch camada 3.",
 ["VLAN 10 Vendas","VLAN 20 Suporte","Trunk 802.1Q"],
 "Vendas e financeiro no mesmo switch, mas isolados: cada um na sua VLAN, como se fossem switches separados.",
 "VLAN = separação lógica. Access = uma VLAN. Trunk = várias VLANs marcadas.",
 [Q("Uma porta trunk serve para…",["Carregar várias VLANs","Desligar o switch","Dar IP ao PC"],0,"Trunk transporta VLANs com marcação 802.1Q."),
  Q("Verdadeiro ou falso: PCs em VLANs diferentes conversam sem roteamento.",["Verdadeiro","Falso"],1,"Falso. Precisam de roteamento entre VLANs.")]),
 L("m6l2","Roteamento estático e dinâmico","🗺️","Rota estática é o caminho que você decorou. Rota dinâmica é o GPS recalculando quando uma rua fecha.",
 "A tabela de roteamento guarda destinos e próximos saltos. Rotas estáticas são configuradas manualmente — simples e previsíveis. Protocolos dinâmicos como OSPF trocam informações e recalculam caminhos quando a rede muda. BGP é o protocolo que liga grandes redes na internet.",
 ["Rede A","🗺️ Tabela de rotas","Rede B"],
 "Se um link cai, o OSPF encontra outro caminho sozinho; numa rota estática, alguém precisa ajustar na mão.",
 "Estático = manual. Dinâmico = automático e adaptável. OSPF dentro da empresa, BGP entre redes grandes.",
 [Q("OSPF é um protocolo de…",["Roteamento dinâmico","E-mail","Wi-Fi"],0,"OSPF calcula rotas dentro de uma organização."),
  Q("A tabela de roteamento guarda…",["Senhas","Destinos e próximos saltos","Fotos"],1,"É o mapa que o roteador consulta.")]),
 L("m6l3","NAT e PAT","🏢","NAT é a portaria trocando o ramal interno pelo número oficial do prédio quando você liga para fora. PAT faz isso para todo mundo usando ramais diferentes.",
 "NAT traduz endereços privados em públicos. PAT (NAT com portas) permite muitos dispositivos internos compartilharem um único IP público, diferenciando conexões pela porta. É o que acontece no roteador da sua casa.",
 ["192.168.1.10","🔁 NAT/PAT","IP público único"],
 "Celular, notebook e TV em casa saem para a internet parecendo um único endereço: o do roteador.",
 "NAT/PAT economiza IPs públicos e esconde a rede interna.",
 [Q("Graças ao PAT, vários aparelhos internos podem…",["Ter o mesmo MAC","Compartilhar um IP público","Ignorar o gateway"],1,"Diferenciados pelas portas."),
  Q("Verdadeiro ou falso: NAT ajuda a economizar endereços IPv4 públicos.",["Verdadeiro","Falso"],0,"Verdadeiro. É um dos motivos do seu sucesso.")]),
 L("m6l4","OSPFv3: o OSPF no mundo IPv6","🛣️","É a mesma empresa de GPS que você já conhece do OSPF, agora com uma frota nova que só anda nas estradas IPv6. O jeito de calcular o caminho continua igual; mudam as placas, os endereços e o modo de ligar o serviço em cada rua.",
 "OSPFv3 é a versão do OSPF para IPv6: protocolo link-state, área única no CCNA, vizinhos formam adjacências com Hello, redes broadcast elegem DR e BDR, e o custo decide o caminho. Ele roda sobre IPv6, usa endereços link-local como próximo salto e é ativado interface a interface.",
 ["R1 fe80::1","Hello 👋","DR/BDR","🗺️ LSDB igual","R2 fe80::2"],
 "Numa rede IPv6 de escritório, dois roteadores trocam Hellos pelo link-local, sincronizam o mapa da rede e cada um calcula sua rota mais barata até cada destino.",
 "OSPFv3 = OSPF para IPv6: adjacência, DR/BDR em broadcast, Router ID de 32 bits, próximo salto link-local e ativação por interface.",
 [Q("Qual endereço o OSPFv3 usa como próximo salto na tabela de rotas?",["O IPv4 do vizinho","O endereço link-local fe80:: do vizinho","O endereço MAC do switch"],1,"O OSPFv3 conversa e aponta o próximo salto usando endereços link-local IPv6."),
  Q("Como o OSPFv3 é ativado numa interface Cisco?",["Com o comando network dentro do processo, igual ao OSPFv2","Direto na interface: ipv6 ospf 1 area 0","Ele liga sozinho ao detectar IPv6"],1,"Diferente do OSPFv2, o v3 é habilitado interface a interface, sem comando network.")])
]},
{id:"m7",title:"Redes Wireless",color:"#f59e0b",desc:"Wi-Fi sem mistério",lessons:[
 L("m7l1","Frequências e padrões Wi-Fi","📻","2.4 GHz é uma voz grave que atravessa paredes, mas conversa devagar. 5 e 6 GHz são vozes agudas: rápidas, mas cansam ao atravessar obstáculos.",
 "2.4 GHz alcança mais longe e atravessa paredes, com menos velocidade e mais interferência. 5 GHz é mais rápida e menos congestionada. 6 GHz (Wi-Fi 6E/7) traz ainda mais canais limpos. Padrões IEEE 802.11 evoluíram: n (Wi-Fi 4), ac (5), ax (6/6E) e be (7).",
 ["2.4 GHz longe","5 GHz rápido","6 GHz novíssimo"],
 "Longe do roteador, o celular pode preferir 2.4 GHz; perto dele, 5 GHz entrega muito mais velocidade.",
 "Alcance x velocidade: escolha a banda conforme a distância e o uso.",
 [Q("Qual banda costuma atravessar paredes melhor?",["2.4 GHz","5 GHz","6 GHz"],0,"Frequências menores penetram melhor."),
  Q("Wi-Fi 6 corresponde ao padrão…",["802.11ac","802.11ax","802.11g"],1,"802.11ax é o Wi-Fi 6.")]),
 L("m7l2","Segurança e canais do Wi-Fi","🔑","Senha do Wi-Fi é a chave da sua casa. WPA2 é uma fechadura boa; WPA3 é a fechadura moderna, mais difícil de arrombar.",
 "Use WPA3 quando possível, ou WPA2-AES com senha forte; evite WEP e WPA antigo. Canais sobrepostos causam interferência: em 2.4 GHz prefira 1, 6 ou 11. Posicione o AP no centro, alto e longe de micro-ondas e paredes grossas.",
 ["Canal 1","Canal 6","Canal 11"],
 "Se o Wi-Fi do vizinho usa o canal 6 e o seu também, vocês brigam pelo ar. Trocar para 1 ou 11 pode resolver a lentidão.",
 "WPA3 > WPA2 > nunca WEP. Canal livre e boa posição valem mais que potência máxima.",
 [Q("Qual é a opção mais segura hoje?",["WEP","WPA3","Rede aberta"],1,"WPA3 é o padrão atual recomendado."),
  Q("Em 2.4 GHz, canais que não se sobrepõem são…",["1, 6 e 11","2, 3 e 4","Todos"],0,"1, 6 e 11 são os clássicos sem sobreposição.")])
]},
{id:"m8",title:"Segurança de Redes",color:"#7c3aed",desc:"Proteger sem paranoia",lessons:[
 L("m8l1","Firewall, VPN e criptografia","🛡️","VPN é um túnel secreto dentro da rua pública: eu viajo por dentro dele e ninguém de fora vê para onde vou nem o que carrego.",
 "Firewall filtra tráfego. VPN cria um túnel criptografado entre você e outra rede, útil em Wi-Fi público e trabalho remoto. Criptografia embaralha os dados para só quem tem a chave ler; HTTPS, SSH e WPA3 usam criptografia todos os dias.",
 ["💻 Você","🔐 Túnel VPN","🏢 Empresa"],
 "Trabalhando de um café, a VPN da empresa protege seu acesso aos sistemas internos como se você estivesse no escritório.",
 "Firewall filtra, VPN protege o caminho, criptografia protege o conteúdo.",
 [Q("Uma VPN serve principalmente para…",["Aumentar o brilho da tela","Criar um túnel seguro de comunicação","Trocar o cabo"],1,"Túnel criptografado sobre rede pública."),
  Q("Verdadeiro ou falso: HTTPS usa criptografia.",["Verdadeiro","Falso"],0,"Verdadeiro, via TLS.")]),
 L("m8l2","Segmentação e boas práticas","🧩","Não coloque todos os ovos na mesma cesta: se um canto da rede cair, os outros continuam de pé e protegidos.",
 "Segmente a rede (VLANs, DMZ para servidores públicos), aplique menor privilégio, senhas fortes com MFA, atualizações em dia, backups testados e monitoramento de logs. Controle de acesso decide quem pode falar com o quê.",
 ["Internet","DMZ","Rede interna"],
 "O servidor do site fica na DMZ: se ele for atacado, o invasor não cai direto na rede interna da empresa.",
 "Segmentar, atualizar, MFA e backup: o básico bem feito evita a maioria dos desastres.",
 [Q("Para que serve uma DMZ?",["Guardar senhas","Isolar servidores públicos da rede interna","Acelerar jogos"],1,"Zona intermediária de exposição controlada."),
  Q("MFA significa…",["Senha única para tudo","Autenticação com mais de um fator","Wi-Fi aberto"],1,"Algo que você sabe + algo que você tem, por exemplo.")]),
 L("m8l3","AAA: TACACS+ e RADIUS","🛂","Imagine a portaria central de um prédio com muitos andares: ela confere quem você é, decide em quais salas pode entrar e anota tudo num livro de registros. AAA é essa portaria para roteadores e switches, e TACACS+ e RADIUS são os dois idiomas que ela fala.",
 "AAA reúne autenticação (quem é você), autorização (o que você pode fazer) e contabilidade (o registro do que foi feito). Em vez de senhas locais espalhadas em cada equipamento, o roteador vira cliente de um servidor central TACACS+ ou RADIUS, com usuário local como reserva.",
 ["👤 Quem é?","🛂 Servidor AAA","✅ O que pode?","📒 Registro"],
 "Um técnico novo entra na empresa: criam uma conta só no servidor central e ele passa a acessar todos os roteadores com as permissões certas, sem tocar em cada aparelho.",
 "AAA = autenticação, autorização e contabilidade centralizadas. TACACS+ protege tudo e separa as funções; RADIUS é o padrão aberto do acesso à rede.",
 [Q("Qual protocolo AAA cifra o pacote inteiro e separa autenticação, autorização e contabilidade?",["RADIUS","TACACS+","SNMP"],1,"TACACS+ usa TCP 49, cifra o corpo todo e trata cada função separadamente."),
  Q("Para controlar quem entra no Wi-Fi corporativo via 802.1X, o clássico é…",["TACACS+","RADIUS","DHCP"],1,"RADIUS é o padrão aberto para acesso à rede: Wi-Fi 802.1X, VPN e login de usuários.")])
]},
{id:"m9",title:"Administração e Troubleshooting",color:"#0891b2",desc:"Diagnosticar como um profissional",lessons:[
 L("m9l1","Ping, ipconfig e traceroute","🩺","Ping é bater na porta e ouvir o eco. Traceroute é seguir minhas pegadas e ver em qual esquina eu me perdi.",
 "ping testa alcance e latência via ICMP. ipconfig /all (Windows) mostra IP, máscara, gateway e DNS; no Linux, ip a mostra endereços e ip route, o gateway. tracert/traceroute lista os saltos até o destino. nslookup consulta o DNS. Comece sempre pelo simples: cabo/Wi-Fi, IP, gateway, DNS.",
 ["ping ✅","gateway ✅","DNS ❓"],
 "Se ping no gateway funciona, mas ping num site pelo nome falha, o problema provavelmente é DNS, não a conexão.",
 "Ping = alcança? ipconfig = minha configuração. traceroute = onde para? nslookup = DNS responde?",
 [Q("Qual comando mostra seu IP no Windows?",["ipconfig","ping","tracert"],0,"ipconfig exibe a configuração IP."),
  Q("Para ver os saltos até um destino, use…",["nslookup","traceroute","ipconfig"],1,"traceroute/tracert lista os saltos.")]),
 L("m9l2","Método de diagnóstico","🔍","Detetive bom não chuta: ele segue pistas, uma de cada vez, do mais simples ao mais complexo.",
 "Use as camadas como roteiro: 1 físico (cabo, sinal), 2 enlace (Wi-Fi conectado, switch), 3 rede (IP/gateway), 4 transporte (porta/serviço), 7 aplicação (site, login). Teste uma hipótese por vez, anote o que mudou e confirme a correção com o usuário.",
 ["1 Física","2 Enlace","3 Rede","7 Aplicação"],
 "Internet caiu: outros aparelhos funcionam? O Wi-Fi conecta? Pega IP? Ping no gateway? Ping pelo nome? Cada resposta corta metade do problema.",
 "Dividir para conquistar: isole a camada antes de sair trocando configurações.",
 [Q("Primeiro passo sensato ao diagnosticar é…",["Formatar o PC","Verificar o básico: conexão e IP","Trocar o roteador"],1,"Comece pelo simples e provável."),
  Q("Verdadeiro ou falso: testar uma hipótese por vez ajuda a achar a causa.",["Verdadeiro","Falso"],0,"Verdadeiro. Mudar tudo junto esconde a causa.")])
]},
{id:"m10",title:"Redes Avançadas",color:"#db2777",desc:"Cloud, BGP e o futuro",lessons:[
 L("m10l1","Cloud, data centers e alta disponibilidade","☁️","Data center é uma cidade de computadores com geradores, ar-condicionado e estradas duplicadas: se uma rua fecha, outra assume sem ninguém perceber.",
 "Cloud networking conecta redes virtuais sob demanda. Data centers concentram servidores com redundância de energia, refrigeração e links. Alta disponibilidade usa equipamentos duplicados e balanceamento de carga para distribuir pedidos e sobreviver a falhas.",
 ["Usuários","⚖️ Balanceador","🖥️🖥️ Servidores"],
 "Um site grande distribui visitas entre vários servidores; se um cai, os outros seguram o serviço no ar.",
 "Redundância + balanceamento = serviço que continua mesmo com falhas.",
 [Q("Balanceamento de carga serve para…",["Distribuir pedidos entre servidores","Desligar servidores","Criar senhas"],0,"Espalha a carga e aumenta a disponibilidade."),
  Q("Alta disponibilidade depende muito de…",["Um único equipamento","Redundância","Cabos coloridos"],1,"Sem peça única de falha.")]),
 L("m10l2","SDN, BGP e IPv6 avançado","🧠","SDN é tirar o cérebro de cada cruzamento e colocar um centro de controle inteligente cuidando do trânsito da cidade inteira.",
 "SDN separa o plano de controle do plano de dados, programando a rede por software. BGP é o protocolo que troca rotas entre sistemas autônomos na internet. IPv6 avançado inclui autoconfiguração SLAAC, endereços link-local fe80::/10 e a dispensa do NAT como regra.",
 ["🧠 Controlador SDN","🌐 BGP","IPv6 fe80::"],
 "Quando um provedor anuncia suas rotas via BGP, o mundo aprende por onde entregar pacotes para aquela rede.",
 "SDN programa a rede. BGP liga as redes do mundo. IPv6 é o endereçamento do futuro, já presente.",
 [Q("BGP é usado principalmente…",["Dentro de casa","Entre grandes redes na internet","No Bluetooth"],1,"BGP liga sistemas autônomos."),
  Q("Endereços IPv6 link-local começam com…",["192.168","fe80","10.0"],1,"fe80::/10 é link-local.")]),
 L("m10l3","IA nas operações de rede","🤖","Pense num copiloto muito rápido que lê mil registros por segundo e sugere rotas, mas que às vezes inventa um atalho que não existe. IA em operações de rede é esse copiloto: poderoso para vigiar e sugerir, e é você, piloto, quem confere o mapa antes de virar o volante.",
 "IA generativa e agentes de IA ajudam a resumir logs, correlacionar alarmes, sugerir causas prováveis e preparar comandos e relatórios. O valor está em velocidade e padrão; o risco está em respostas inventadas, dados sensíveis vazados no prompt e automação sem supervisão. O profissional usa, verifica e decide.",
 ["📡 Telemetria","🤖 IA sugere","🔍 Você verifica","✅ Mudança segura"],
 "Às 3h da manhã, um agente percebe erros crescendo numa interface, cruza com o histórico, sugere trocar o cabo e abre o chamado já com as evidências — o técnico confirma antes de qualquer mudança.",
 "IA acelera observação e hipótese; verificação com comandos reais, proteção de dados e aprovação humana continuam sendo o trabalho do profissional.",
 [Q("A IA sugeriu um comando para corrigir a rede. Qual o passo certo antes de executar?",["Executar direto, ela raramente erra","Conferir a sugestão com comandos de verificação e o estado real da rede","Desligar o monitoramento"],1,"Sugestão de IA é hipótese: valide com show/ping e entenda o efeito antes de mudar a rede."),
  Q("O que nunca deve ir num prompt para uma IA externa?",["A pergunta sobre um conceito","Senhas, chaves e configurações sensíveis da empresa","O formato de resposta desejado"],1,"Classifique os dados antes: segredo e dado sensível não saem da empresa num prompt.")])
]}
];


/* ---------- Aprofundamento das aulas ----------
   Para cada aula: teoria expandida (2 parágrafos), 4 pontos-chave (deep),
   erro comum (mistake), prática (practice) e 1 questão extra aplicada (extra),
   que entra como índice 2 do quiz, sem mudar as questões nem os IDs existentes. */
const DEEPENING={
m1l1:{theory:"Uma rede é, no fundo, um acordo entre dispositivos para trocar mensagens de forma organizada. Sem rede, cada computador seria uma ilha: você teria de copiar arquivos num pen drive e levar fisicamente até outra máquina, como um mensageiro antigo. Com a rede, o celular, o notebook, a impressora e o servidor conversam por cabos ou pelo ar, seguindo regras comuns chamadas protocolos. Essas regras definem como endereçar cada aparelho, como iniciar e encerrar uma conversa e o que fazer quando algo dá errado no caminho.\n\nO truque central é que quase nada viaja inteiro. Uma foto ou um vídeo é fatiado em pedaços chamados pacotes, cada um com endereço de destino e número de ordem. Os pacotes podem seguir rotas diferentes e chegar fora de ordem, mas o aparelho de destino remonta tudo na sequência certa, como quem monta um quebra-cabeça numerado. É por isso que a rede continua funcionando mesmo se um caminho falha: os pacotes simplesmente desviam por outra rota disponível.",deep:[["Rede é acordo","Dispositivos só conversam porque seguem protocolos, as regras comuns de comunicação."],["Pacotes","Mensagens grandes são fatiadas em pacotes com endereço e número de ordem."],["Remontagem","O destino reorganiza os pacotes e reconstrói a mensagem original completa."],["Resiliência","Se um caminho cai, os pacotes podem desviar por rotas alternativas."]],mistake:"Achar que o arquivo viaja inteiro de uma vez. Na prática, ele é fatiado em pacotes que podem chegar fora de ordem e por caminhos diferentes.",practice:"Abra um vídeo no celular e depois desligue o Wi-Fi no meio: observe como ele pausa e retoma. Isso mostra os pacotes chegando em fluxo contínuo, não tudo de uma vez.",extra:Q("Você envia uma foto grande para um amigo e um dos caminhos da rede cai no meio do envio. O que tende a acontecer?",["A foto inteira se perde e precisa ser reenviada do zero","A foto chega cortada pela metade, sem o restante","Os pacotes restantes desviam por outra rota e a foto é remontada completa"],2,"Como a foto viaja em pacotes independentes e numerados, os que faltam podem seguir por outro caminho e o destino remonta tudo na ordem certa.")},
m1l2:{theory:"Redes têm tamanhos diferentes, e o nome muda conforme a distância que elas cobrem. A PAN é a rede pessoal, de poucos metros: seu fone Bluetooth conversando com o celular é o exemplo clássico. A LAN cobre um espaço local, como sua casa, um escritório ou uma escola, ligando aparelhos que estão perto uns dos outros. Já a MAN abrange uma cidade inteira, conectando prédios de uma prefeitura ou campi de uma universidade espalhados pelo município.\n\nA WAN é a rede de longa distância, que liga cidades, países e continentes, e a internet é a maior WAN que existe, formada por milhões de redes menores interligadas. Saber classificar ajuda a escolher tecnologia e a diagnosticar problemas: um fone que desconecta é assunto de PAN, o Wi-Fi que não alcança o quarto é LAN, e um site fora do ar do outro lado do mundo envolve a WAN. Cada escala tem equipamentos, custos e responsáveis bem diferentes.",deep:[["PAN","Rede pessoal, poucos metros, como Bluetooth entre fone e celular."],["LAN","Rede local de casa, escritório ou escola, com aparelhos próximos."],["MAN","Rede metropolitana que cobre uma cidade ou vários campi."],["WAN","Rede de longa distância; a internet é a maior delas."]],mistake:"Chamar qualquer rede de Wi-Fi de internet. O Wi-Fi da sua casa é a LAN; a internet é a WAN que a sua LAN acessa através do provedor.",practice:"Liste três redes que você usa hoje e classifique cada uma: o fone Bluetooth, o Wi-Fi de casa e o acesso a um site estrangeiro. Confira se são PAN, LAN e WAN.",extra:Q("Uma universidade liga três campi espalhados pela mesma cidade com fibra própria. Que tipo de rede é essa?",["MAN, porque cobre a área de uma cidade","PAN, porque é de uma única instituição","LAN, porque os campi são da mesma rede"],0,"A distância é o critério: vários pontos dentro de uma cidade formam uma MAN, mesmo sendo da mesma instituição.")},
m1l3:{theory:"A internet é uma rede pública e global: qualquer pessoa pode se conectar, e nela circulam sites, e-mails e serviços abertos ao mundo todo. Já a intranet é a rede privada de uma organização, acessível só para quem trabalha nela, onde ficam documentos internos, sistemas de RH e avisos que não devem sair dali. As duas usam as mesmas tecnologias, como navegadores e endereços web; o que muda é quem tem permissão para entrar e o que está exposto.\n\nExiste ainda a extranet, um meio-termo controlado: a empresa abre uma parte da sua rede para parceiros específicos, como fornecedores que consultam pedidos ou clientes que acompanham entregas, sempre com login e limites bem definidos. Entender essa diferença é essencial para segurança: publicar na internet algo que deveria ficar na intranet pode vazar dados sensíveis, enquanto trancar na intranet algo que clientes precisam acessar só gera frustração e retrabalho.",deep:[["Internet","Rede pública global, aberta a qualquer pessoa conectada."],["Intranet","Rede privada da organização, só para o público interno."],["Extranet","Acesso controlado de parceiros a parte da rede interna."],["Mesma tecnologia","O que muda é a permissão de acesso, não as ferramentas."]],mistake:"Achar que intranet é um programa diferente. Ela usa as mesmas tecnologias da internet; a diferença é o acesso restrito ao público interno.",practice:"Pense num sistema que você usa no trabalho ou na escola com login interno: ele provavelmente vive numa intranet. Anote quem pode acessá-lo e quem fica de fora.",extra:Q("Uma loja permite que seus fornecedores entrem com login para ver pedidos e prazos, mas nada além disso. Isso é um exemplo de quê?",["Internet pública","Extranet","PAN"],1,"É acesso externo controlado e limitado a parceiros específicos: a definição clássica de extranet.")},
m1l4:{theory:"Topologia é o desenho de como os dispositivos se ligam entre si. Na topologia em estrela, todos se conectam a um ponto central, como um switch, e é o modelo das redes atuais: se um cabo quebra, só aquele aparelho cai. No barramento, todos dividiam o mesmo cabo, e uma falha derrubava a rede inteira. No anel, os dados circulavam de aparelho em aparelho. Já na malha, cada nó se liga a vários outros, criando caminhos alternativos, muito usada onde a rede não pode parar.\n\nAlém do desenho, importa quem faz o quê. No modelo cliente-servidor, o cliente pede e o servidor responde: seu navegador pede uma página, o servidor entrega. Isso centraliza dados e facilita controlar acesso, mas exige um servidor disponível. No modelo P2P, todos são clientes e servidores ao mesmo tempo, trocando arquivos diretamente entre si, como em torrents. Cada modelo tem vantagens: centralização e controle de um lado, distribuição e resiliência do outro.",deep:[["Estrela","Todos ligados a um ponto central; é o padrão atual."],["Barramento e anel","Modelos antigos, frágeis a falhas de cabo ou nó."],["Malha","Vários caminhos entre nós, alta resiliência a falhas."],["Cliente-servidor x P2P","Um pede e outro responde, ou todos trocam entre si."]],mistake:"Confundir topologia com modelo de comunicação. Topologia é o desenho das ligações; cliente-servidor e P2P descrevem os papéis de quem pede e quem responde.",practice:"Desenhe a rede da sua casa no papel: roteador no centro e aparelhos ao redor. Você acabou de desenhar uma estrela. Marque o que acontece se o roteador desligar.",extra:Q("Numa rede em estrela, o cabo de um único computador é cortado. O que acontece com os demais?",["A rede inteira para até o cabo ser trocado","Todos perdem acesso ao servidor central","Os outros continuam funcionando normalmente"],2,"Na estrela cada aparelho tem seu próprio cabo até o centro, então a falha afeta só aquele computador.")},
m2l1:{theory:"O modelo OSI divide a comunicação em sete camadas, da física, que lida com cabos, sinais e bits, até a aplicação, onde vivem o navegador, o e-mail e os aplicativos que você usa. No meio ficam enlace, rede, transporte, sessão e apresentação, cada uma com uma responsabilidade bem definida. A ideia é separar o problema em partes: cada camada presta um serviço para a camada acima e usa o serviço da camada abaixo, sem precisar saber como ela funciona por dentro.\n\nNa prática, o OSI é uma ferramenta de diagnóstico e de linguagem comum entre profissionais. Quando algo falha, você pergunta em que camada está o problema: o cabo está conectado, camada física; o aparelho tem endereço IP, camada de rede; o site responde, camadas superiores. Essa forma de pensar evita sair trocando peças no escuro. Mesmo que a internet real use outro modelo, dominar o OSI ajuda a entender qualquer tecnologia nova que aparecer.",deep:[["Sete camadas","Da física, com bits e cabos, até a aplicação, com os apps."],["Serviço entre camadas","Cada camada serve à de cima e usa a de baixo."],["Diagnóstico","Localizar a camada do problema acelera a solução."],["Linguagem comum","Profissionais usam o OSI para se entender rapidamente."]],mistake:"Decorar as camadas sem saber para que servem. O valor do OSI está em diagnosticar: identificar em que camada a falha mora antes de mexer em qualquer coisa.",practice:"Da próxima vez que a internet cair, teste em ordem: o cabo ou Wi-Fi conecta? O aparelho pegou IP? Um site abre? Você está subindo as camadas do OSI.",extra:Q("O cabo de rede está desconectado e nada funciona. Em qual camada do OSI está o problema?",["Camada física","Camada de rede","Camada de aplicação"],0,"Cabo, sinal e bits são responsabilidade da camada física, a primeira do modelo OSI.")},
m2l2:{theory:"Se o OSI é o mapa de referência com sete camadas, o TCP/IP é o modelo que a internet realmente usa, com quatro camadas: acesso à rede, internet, transporte e aplicação. Ele nasceu de experimentos práticos nos anos setenta e foi desenhado para sobreviver a falhas, roteando pacotes por caminhos alternativos. As camadas superiores do OSI foram agrupadas na camada de aplicação, e as inferiores, na de acesso à rede, porque na prática essas divisões finas nem sempre faziam sentido.\n\nEntender os dois modelos juntos é o ideal: o OSI ajuda a estudar e diagnosticar com precisão, enquanto o TCP/IP mostra como as coisas funcionam de verdade nos equipamentos e sistemas. Quando você configura um endereço IP, está na camada de internet; quando escolhe entre TCP e UDP, está no transporte; quando usa HTTP ou DNS, está na aplicação. Quase tudo que você fará como profissional de redes vive dentro dessas quatro camadas.",deep:[["Quatro camadas","Acesso à rede, internet, transporte e aplicação."],["Modelo real","É o TCP/IP que roda na internet de verdade."],["OSI é referência","Serve para estudar e diagnosticar com precisão."],["Origem prática","Nasceu para rotear pacotes mesmo com falhas."]],mistake:"Achar que OSI e TCP/IP competem e só um importa. O OSI é a referência de estudo e diagnóstico; o TCP/IP é o que está rodando nos equipamentos.",practice:"Ao usar o navegador, identifique as camadas: Wi-Fi no acesso, IP na internet, TCP no transporte e HTTP na aplicação. Quatro camadas trabalhando juntas.",extra:Q("Você está escolhendo entre TCP e UDP para um aplicativo. Em qual camada do TCP/IP você está mexendo?",["Camada de internet","Camada de transporte","Camada de acesso à rede"],1,"TCP e UDP são os protocolos da camada de transporte, responsáveis pela entrega entre aplicativos.")},
m2l3:{theory:"Encapsulamento é o processo de embalar os dados camada por camada antes de enviá-los. Imagine uma carta colocada num envelope, que vai dentro de uma caixa, que entra num caminhão: cada embalagem adiciona informações para a etapa seguinte. Na rede, os dados do aplicativo ganham um cabeçalho de transporte e viram um segmento; depois ganham o cabeçalho de rede, com os endereços IP, e viram um pacote; por fim ganham o cabeçalho de enlace, com os endereços MAC, e viram um quadro, transmitido como bits.\n\nNo destino acontece o caminho inverso, o desencapsulamento: cada camada lê o seu cabeçalho, retira-o e entrega o conteúdo para a camada acima, até o aplicativo receber os dados originais. Esse desenho permite que cada camada cuide só da sua parte: o enlace entrega ao vizinho certo, a rede entrega ao destino final e o transporte entrega ao aplicativo correto. Quando você captura tráfego numa ferramenta de análise, é exatamente essa pilha de cabeçalhos que você enxerga.",deep:[["Embalagem em camadas","Cada camada adiciona seu cabeçalho aos dados."],["Nomes mudam","Dados, segmento, pacote, quadro e bits."],["Cabeçalhos guiam","IP aponta o destino final, MAC o próximo salto."],["Desencapsulamento","No destino, cada camada remove seu cabeçalho."]],mistake:"Achar que pacote, quadro e segmento são sinônimos. Cada nome indica em que camada os dados estão e qual cabeçalho foi adicionado por último.",practice:"Pense num pedido de e-commerce: produto na caixa, etiqueta da transportadora, rota do caminhão. Relacione cada etapa a um cabeçalho do encapsulamento.",extra:Q("Um pacote IP acabou de receber o cabeçalho com endereços MAC para atravessar o enlace local. Como ele passa a se chamar?",["Segmento","Dados","Quadro"],2,"Ao ganhar o cabeçalho de enlace, com os MACs, o pacote vira um quadro, pronto para virar bits no meio físico.")},
m3l1:{theory:"Todo dispositivo numa rede IP precisa de um endereço, e existem duas versões em uso. O IPv4, o mais antigo, tem 32 bits e é escrito como quatro números separados por pontos, como 192.168.0.10, o que gera cerca de 4,3 bilhões de endereços, poucos para o mundo atual. O IPv6 tem 128 bits, escrito em hexadecimal com dois-pontos, e oferece uma quantidade astronomicamente maior de endereços, suficiente para cada aparelho do planeta ter o seu.\n\nAlém da versão, importa se o endereço é público ou privado. Endereços públicos são únicos na internet e permitem que o aparelho seja alcançado de fora. Endereços privados, como os das faixas 10.x, 172.16.x a 172.31.x e 192.168.x, só valem dentro da rede local e se repetem em milhões de casas. É por isso que seu celular pode ter o mesmo 192.168.0.10 que o do vizinho sem conflito: quem aparece na internet é o roteador, com um endereço público.",deep:[["IPv4","32 bits, quatro números, cerca de 4,3 bilhões de endereços."],["IPv6","128 bits em hexadecimal, endereços praticamente infinitos."],["Público","Único na internet, alcançável de fora da rede."],["Privado","Só vale na rede local e se repete em outras casas."]],mistake:"Achar que o 192.168.x do seu celular é o endereço dele na internet. Esse é privado; quem aparece publicamente é o roteador da sua casa.",practice:"Veja o IP do seu celular nas configurações de Wi-Fi e compare com o IP público mostrado num site de consulta. Note como são bem diferentes.",extra:Q("Seu notebook mostra o endereço 192.168.1.15 e o do vizinho também. Por que isso não gera conflito na internet?",["Porque é um endereço privado, válido só dentro de cada rede local","Porque o IPv4 permite endereços repetidos na internet","Porque os dois notebooks estão na mesma rede"],0,"Endereços privados só existem dentro da rede local; na internet, cada casa aparece pelo endereço público do seu roteador.")},
m3l2:{theory:"Um endereço IP sozinho não diz onde a rede termina e onde começa o aparelho. Quem faz essa separação é a máscara de rede: ela marca quais bits identificam a rede e quais identificam o host dentro dela. Na notação CIDR, escrevemos isso de forma curta, como 192.168.1.10/24, indicando que os primeiros 24 bits são da rede e os 8 restantes são do host. Com a máscara, o aparelho sabe se o destino está na mesma rede local ou fora dela.\n\nSe o destino estiver fora, entra o gateway, que é a porta de saída da rede, normalmente o roteador. O aparelho entrega o pacote ao gateway, e ele se encarrega de encaminhar para outras redes até o destino final, como o carteiro que leva sua carta para fora do bairro. Máscara errada faz o aparelho enxergar vizinhos como estranhos, e gateway errado ou ausente deixa a rede local funcionando, mas sem acesso à internet.",deep:[["Máscara separa","Define quais bits são da rede e quais do host."],["CIDR","Notação curta como /24 para indicar a máscara."],["Gateway","Porta de saída da rede, geralmente o roteador."],["Destino local ou não","A máscara decide se entrega direto ou via gateway."]],mistake:"Configurar IP certo mas gateway errado e achar que a rede caiu. A rede local continua funcionando; só a saída para a internet é que quebra.",practice:"Confira nas configurações do seu aparelho o IP, a máscara ou prefixo e o gateway. Identifique qual endereço é o do roteador da sua casa.",extra:Q("Um computador acessa a impressora da rede local, mas nenhum site abre. Qual configuração é a suspeita mais provável?",["A máscara está separando rede e host","O gateway está errado ou ausente","O endereço IP é privado"],1,"Se a rede local funciona e só a saída falha, o problema clássico é o gateway, a porta de saída para outras redes.")},
m3l3:{theory:"Subnetting é dividir uma rede grande em redes menores, chamadas sub-redes, para organizar, economizar endereços e separar grupos, como departamentos de uma empresa ou andares de um prédio. A ideia é emprestar bits da parte do host para criar mais redes: quanto mais bits emprestados, mais sub-redes você ganha, mas menos endereços sobram para aparelhos em cada uma. É um equilíbrio entre quantidade de redes e tamanho de cada uma.\n\nUm cálculo concreto ajuda: com um /24, sobram 8 bits para hosts, ou seja, 256 endereços. Dois deles são reservados, o endereço de rede, que identifica a sub-rede, e o de broadcast, usado para falar com todos de uma vez. Restam 254 endereços úteis para aparelhos. Se você dividir esse /24 em dois /25, cada metade terá 128 endereços e 126 úteis. Dominar essa conta é a base para projetar redes sem desperdício nem falta de endereços.",deep:[["Dividir para organizar","Sub-redes separam grupos e economizam endereços."],["Bits emprestados","Mais redes significa menos hosts em cada uma."],["Dois reservados","Rede e broadcast não vão para aparelhos."],["Hosts úteis","Total de endereços menos dois (rede e broadcast); exceções: /31 ponto a ponto e /32 de um só endereço."]],mistake:"Contar todos os endereços como utilizáveis. O primeiro, de rede, e o último, de broadcast, são reservados e não podem ser dados a um aparelho.",practice:"Calcule: uma sub-rede /26 tem 6 bits de host, logo 64 endereços e 62 úteis. Agora faça o mesmo para um /27 e confira se chegou a 30 úteis.",extra:Q("Uma empresa precisa de uma sub-rede para 100 computadores. Qual prefixo atende com o menor desperdício?",["Um /24, com 254 endereços úteis","Um /26, com 62 endereços úteis","Um /25, com 126 endereços úteis"],2,"O /25 oferece 126 endereços úteis, o bastante para 100 máquinas sem sobrar tanto quanto um /24; o /26 ficaria pequeno.")},
m4l1:{theory:"Imagine enviar um livro importante pelo correio. No TCP, cada página vai numerada, o destinatário confirma o recebimento e, se alguma página sumir no caminho, você reenvia só aquela página. Por isso o TCP é chamado de confiável: ele garante entrega, ordem correta e detecta erros, mesmo que isso custe um pouco de tempo e tráfego extra com confirmações e retransmissões.\n\nJá o UDP é como gritar recados numa praça movimentada: você fala rápido, sem confirmar quem ouviu e sem repetir. Parece ruim, mas para vídeo ao vivo, chamadas de voz e jogos online, um dado atrasado vale menos que um dado perdido, então velocidade importa mais que perfeição. A escolha depende do que a aplicação tolera: arquivos, sites e e-mail usam TCP; streaming ao vivo e DNS costumam preferir UDP.",deep:[["TCP: entrega garantida","Numera os segmentos, espera confirmação (ACK) e retransmite o que se perdeu, entregando tudo na ordem."],["UDP: rápido e leve","Sem conexão nem confirmações, só envia datagramas; se um se perde, a aplicação decide o que fazer."],["O custo da confiabilidade","Confirmações e retransmissões geram atraso; em redes ruins, o TCP pode ficar lento esperando dados."],["Quem usa o quê","Web, e-mail e transferência de arquivos usam TCP; voz, vídeo ao vivo e jogos usam muito UDP."]],mistake:"Achar que UDP é sempre pior por ser não confiável; em tempo real, retransmitir um frame antigo só piora o atraso.",practice:"No Wireshark, capture uma navegação web e uma chamada de vídeo: compare quantos pacotes TCP mostram ACK e retransmissão com o fluxo UDP contínuo.",extra:Q("Numa chamada de vídeo ao vivo, um pacote de áudio se perde. Qual comportamento faz mais sentido?",["Esperar a retransmissão antes de tocar qualquer som seguinte","Seguir tocando o áudio novo e ignorar o pacote perdido","Encerrar a chamada e reconectar do zero"],1,"Em tempo real, o dado atrasado não serve mais; o UDP permite seguir em frente sem travar a conversa.")},
m4l2:{theory:"Quando você digita um nome de site, seu computador não sabe para onde ir, porque a rede só entende números IP. O DNS funciona como uma agenda telefônica gigante e distribuída: ele traduz o nome amigável para o endereço IP do servidor. Sem DNS, você teria que decorar números para cada site, e qualquer mudança de servidor quebraria tudo.\n\nO DHCP resolve o outro lado do problema: ao entrar na rede, seu dispositivo pede automaticamente um endereço IP, máscara, gateway e servidor DNS, sem configuração manual. É como a recepção de um hotel entregando a chave e o mapa na chegada. Se o DHCP falhar, o sistema inventa um endereço 169.254.x.x, que só fala localmente e é um sinal clássico de problema para investigar. Entender esses dois serviços ajuda a diagnosticar boa parte das falhas comuns de conectividade no dia a dia.",deep:[["DNS traduz nomes","Consulta servidores em hierarquia e guarda respostas em cache para acelerar as próximas visitas."],["DHCP entrega o pacote completo","Além do IP, entrega máscara, gateway padrão e DNS, tudo com prazo de validade chamado lease."],["169.254 é alerta","Esse endereço automático indica que nenhum servidor DHCP respondeu à solicitação."],["Ordem da conversa DHCP","Descobrir, oferecer, solicitar e confirmar: o famoso processo DORA em quatro mensagens."]],mistake:"Culpar a internet quando só o DNS caiu: se o IP responde no ping mas o nome não abre, o problema é tradução de nomes.",practice:"No terminal, rode ipconfig ou ip addr e confira IP, gateway e DNS recebidos; depois use nslookup para ver qual IP um nome resolve.",extra:Q("Um notebook mostra IP 169.254.10.5 e não navega. Qual é a causa mais provável?",["O DNS traduziu o nome errado","O gateway bloqueou o site","Nenhum servidor DHCP respondeu e ele se autoconfigurou"],2,"Endereço 169.254.x.x é autoconfiguração após falha de DHCP; sem IP válido, gateway e DNS, não há navegação normal.")},
m4l3:{theory:"Cada serviço de rede escuta numa porta, como apartamentos numerados num prédio. O HTTP usa a porta 80 e troca páginas em texto aberto, visível para quem interceptar. O HTTPS usa a 443 e envolve a conversa com TLS, que criptografa o conteúdo e confirma a identidade do site com um certificado, como um envelope lacrado e assinado.\n\nO SSH, na porta 22, permite controlar outro computador à distância com segurança, substituindo acessos antigos sem criptografia. Já ICMP e ARP são protocolos de apoio: o ICMP carrega mensagens de diagnóstico, como o ping que testa alcance, e o ARP descobre, dentro da rede local, qual endereço MAC corresponde a um IP, para a entrega final do quadro. Juntos, esses protocolos mostram como serviços, segurança e diagnóstico convivem na mesma rede sem se confundirem.",deep:[["Portas identificam serviços","80 HTTP, 443 HTTPS e 22 SSH são as portas padrão mais cobradas e usadas no dia a dia."],["TLS protege e autentica","Criptografa os dados e usa certificado para provar que o servidor é quem diz ser."],["Ping usa ICMP","Echo request e echo reply medem alcance e tempo de resposta, sem usar porta TCP ou UDP."],["ARP resolve localmente","Pergunta em broadcast quem tem certo IP e aprende o MAC, guardando num cache temporário."]],mistake:"Achar que ping sem resposta prova que o host está desligado; muitos firewalls bloqueiam ICMP mesmo com o serviço funcionando.",practice:"Teste no terminal: ping num gateway, depois arp -a para ver a tabela IP e MAC, e compare acessar um site por HTTP e HTTPS.",extra:Q("Você acessa o banco pelo navegador e vê o cadeado na barra de endereço. O que isso indica?",["Conexão HTTPS com TLS na porta 443, criptografada e autenticada","Conexão HTTP comum, mas com senha forte","Acesso remoto via SSH na porta 22"],0,"O cadeado indica HTTPS: HTTP protegido por TLS, normalmente na porta 443, com criptografia e certificado do servidor.")},
m5l1:{theory:"Dentro de uma rede local, o switch é o organizador inteligente: ele aprende em qual porta está cada endereço MAC e entrega cada quadro só para o destinatário certo, como um carteiro que conhece cada casa da rua. Isso evita desperdício e permite várias conversas simultâneas sem colisão.\n\nO roteador cuida das fronteiras: ele lê endereços IP e decide por qual caminho um pacote segue para outra rede, incluindo a internet. O modem traduz o sinal da operadora, seja fibra, cabo ou DSL, para o formato da sua rede. O hub, antecessor burro do switch, repetia tudo para todos e caiu em desuso; o access point, por fim, oferece o Wi-Fi ligando dispositivos sem fio à rede cabeada. Saber separar esses papéis evita trocar o equipamento errado quando um problema aparece na rede doméstica ou da empresa.",deep:[["Switch trabalha com MAC","Aprende endereços por porta e encaminha quadros apenas ao destino, dentro da LAN."],["Roteador trabalha com IP","Conecta redes diferentes e escolhe o melhor caminho usando sua tabela de rotas."],["Modem fala com a operadora","Converte o sinal da rua para Ethernet; muitas vezes vem combinado com roteador e Wi-Fi."],["Hub é peça de museu","Repetia tudo para todas as portas, gerando colisões e insegurança; foi substituído pelo switch."]],mistake:"Chamar tudo de roteador: modem, switch e access point têm funções distintas, mesmo quando vêm numa caixa só.",practice:"Desenhe sua rede de casa marcando onde termina a operadora, onde fica o roteamento e quais portas do switch ligam cada aparelho.",extra:Q("Dois computadores na mesma rede local trocam arquivos sem passar pela internet. Qual equipamento encaminha esses quadros pelo MAC?",["O modem da operadora","O switch da rede local","O servidor DNS"],1,"Na mesma LAN, o switch usa a tabela de MACs para entregar quadros diretamente entre as portas certas.")},
m5l2:{theory:"O firewall é o porteiro com uma lista de regras: ele examina origem, destino, portas e, nos modelos modernos, até o conteúdo da conversa, decidindo o que entra, o que sai e o que é bloqueado. Sem ele, qualquer serviço exposto vira porta aberta para varreduras e ataques automatizados que rondam a internet o tempo todo.\n\nNa parte física, qualidade importa: cabos Cat5e aguentam gigabit em distâncias típicas, Cat6 oferece mais margem e frequência, e a fibra óptica leva dados longe e rápido usando luz, imune a interferência elétrica. O access point precisa de canais Wi-Fi bem escolhidos para não brigar com vizinhos, e o patch panel organiza a chegada dos cabos, facilitando manutenção e identificação de cada ponto. Segurança lógica e infraestrutura física bem feita se complementam para a rede funcionar de forma estável.",deep:[["Firewall filtra por regras","Permite ou bloqueia tráfego por IP, porta e protocolo; a ordem das regras importa."],["Cat5e, Cat6 e fibra","Cat5e e Cat6 são cobre para até 100 metros; fibra vence em distância, velocidade e imunidade."],["Canal Wi-Fi sem briga","Nos 2,4 GHz, prefira canais 1, 6 ou 11 para reduzir sobreposição com redes vizinhas."],["Patch panel organiza","Centraliza os cabos do prédio com etiquetas, ligando cada ponto ao switch com patch cords."]],mistake:"Deixar o Wi-Fi no canal automático lotado e culpar a operadora pela lentidão que é só interferência local.",practice:"Use um analisador de Wi-Fi no celular, veja os canais dos vizinhos e ajuste seu AP para o canal menos disputado.",extra:Q("Um galpão precisa ligar dois prédios a 400 metros, com muito ruído elétrico no caminho. Qual meio é o mais indicado?",["Cabo Cat5e comum","Cabo Cat6 blindado emendado","Fibra óptica"],2,"Fibra óptica alcança longas distâncias e não sofre interferência eletromagnética, ideal para esse cenário.")},
m6l1:{theory:"Uma VLAN cria redes separadas dentro da mesma infraestrutura física, como dividir um salão grande em salas com paredes invisíveis. Computadores em VLANs diferentes não se enxergam diretamente, mesmo ligados ao mesmo switch, o que melhora segurança e organização: visitantes, funcionários e câmeras podem coexistir sem misturar tráfego.\n\nPara isso funcionar, portas de acesso pertencem a uma única VLAN, onde ligam os dispositivos finais. Já as portas trunk carregam várias VLANs entre switches, marcando cada quadro com uma etiqueta do padrão 802.1Q para não confundir as redes. Quando duas VLANs precisam conversar, um roteador ou switch de camada 3 faz esse roteamento de forma controlada, com regras sobre quem pode acessar o quê. Assim, uma única rede física atende vários grupos com isolamento, economia de equipamentos e administração bem mais organizada.",deep:[["Separação lógica, não física","Mesmo switch, redes isoladas: broadcast de uma VLAN não vaza para outra."],["Porta access","Pertence a uma só VLAN e liga computadores, impressoras e outros dispositivos finais."],["Porta trunk com 802.1Q","Transporta várias VLANs entre switches, etiquetando cada quadro com seu número."],["Entre VLANs, roteamento","A comunicação entre VLANs exige camada 3, onde dá para aplicar filtros de segurança."]],mistake:"Ligar um cabo entre duas portas de VLANs diferentes achando que resolve; isso mistura redes e quebra o isolamento.",practice:"Num simulador como o Packet Tracer, crie VLAN 10 e 20 num switch, ligue PCs e teste o ping dentro e entre as VLANs.",extra:Q("O Wi-Fi de visitantes e a rede de funcionários usam os mesmos switches, mas visitantes não acessam servidores internos. Qual recurso permite isso?",["VLANs separadas com roteamento controlado entre elas","Um hub ligando todos os pontos","Trocar todos os cabos por fibra"],0,"VLANs isolam logicamente os grupos no mesmo hardware, e a camada 3 controla qualquer comunicação entre elas.")},
m6l2:{theory:"Todo roteador guarda uma tabela de rotas, um mapa que diz: para alcançar determinada rede, envie o pacote por esta interface, para este próximo salto. Quando chegam vários caminhos possíveis, ele prefere a rota mais específica e, em empate, a de menor custo. Sem esse mapa, o pacote simplesmente não sabe para onde ir.\n\nNo roteamento estático, o administrador escreve cada rota manualmente: simples e previsível em redes pequenas, mas trabalhoso e frágil quando algo muda. No dinâmico, protocolos como o OSPF trocam informações entre roteadores da mesma organização e recalculam caminhos sozinhos. Já o BGP é o protocolo gigante que conecta as grandes redes da internet, decidindo rotas entre operadoras e empresas no mundo inteiro. A escolha entre estático e dinâmico depende do tamanho da rede e da rapidez de reação desejada.",deep:[["Tabela de rotas é o mapa","Cada linha liga uma rede de destino ao próximo salto e à interface de saída."],["Estático: manual e simples","Ideal para redes pequenas e rotas padrão, mas não reage sozinho a falhas."],["OSPF: dinâmico interno","Roteadores vizinhos trocam o estado dos enlaces e calculam o caminho de menor custo."],["BGP: a internet inteira","Protocolo entre sistemas autônomos que sustenta o roteamento global entre operadoras."]],mistake:"Esquecer a rota de volta: o pacote chega ao destino, mas sem caminho de retorno a resposta nunca retorna.",practice:"No seu computador, rode route print ou ip route e identifique a rota padrão, que aponta para o gateway.",extra:Q("Uma empresa com dezenas de roteadores quer que os caminhos se ajustem sozinhos quando um enlace cai. Qual abordagem atende melhor?",["Rotas estáticas digitadas em cada roteador","Protocolo dinâmico como o OSPF","Desligar a tabela de rotas"],1,"O OSPF detecta falhas e recalcula rotas automaticamente, sem depender de ajustes manuais em cada equipamento.")},
m6l3:{theory:"Endereços IP privados, como os 192.168.x.x da sua casa, não podem circular na internet. O NAT resolve isso traduzindo o endereço privado para um endereço público ao sair, e desfazendo a tradução quando a resposta volta, como uma portaria que anota quem pediu cada encomenda para entregar ao apartamento certo.\n\nO PAT, forma mais comum de NAT, vai além: ele também troca a porta de origem, permitindo que dezenas de dispositivos compartilhem um único IP público ao mesmo tempo, cada conversa identificada por uma porta diferente. É por isso que sua casa inteira navega com um só endereço da operadora. O efeito colateral é que conexões vindas de fora não acham o caminho até um aparelho interno sem regras de redirecionamento de porta. Entender essa tradução explica por que navegar é fácil, mas hospedar serviços em casa exige configuração extra no roteador.",deep:[["Privado vira público","O roteador traduz o IP interno na saída e mantém uma tabela das traduções ativas."],["PAT usa portas","Ao trocar também a porta de origem, muitos dispositivos dividem um só IP público."],["Economia de endereços","O NAT adiou o esgotamento do IPv4 ao esconder redes inteiras atrás de poucos IPs."],["Entrada precisa de regra","Serviços internos só recebem conexões externas com redirecionamento de porta configurado."]],mistake:"Esperar acessar uma câmera interna de fora só pelo IP público, sem configurar redirecionamento de porta no roteador.",practice:"Compare o IP do seu computador com o IP mostrado num site de consulta de IP público e observe a tradução acontecendo.",extra:Q("Vinte celulares e computadores em casa navegam usando um único IP público da operadora. Qual mecanismo torna isso possível?",["DNS traduzindo nomes","ARP descobrindo MACs","PAT, traduzindo IP e porta de cada conversa"],2,"O PAT diferencia cada conversa pela porta traduzida, permitindo muitos dispositivos atrás de um único IP público.")},
m7l1:{theory:"Pense no Wi-Fi como estradas de rádio invisíveis. A faixa de 2.4 GHz é uma estrada antiga e estreita: atravessa paredes com mais facilidade e alcança longe, mas fica congestionada com vizinhos, micro-ondas, Bluetooth e câmeras. Já 5 GHz é uma avenida mais larga e rápida, com mais canais livres, porém o sinal enfraquece mais rápido ao passar por concreto e móveis. A faixa de 6 GHz, usada pelo Wi-Fi 6E e 7, é a avenida novíssima: quase vazia e muito rápida, mas só aparelhos recentes conseguem entrar nela.\n\nOs padrões 802.11 são as gerações dessa estrada. O n popularizou os 300 Mbps teóricos, o ac focou em 5 GHz com canais mais largos, o ax, chamado Wi-Fi 6, melhorou a eficiência com muitos aparelhos ao mesmo tempo usando OFDMA, e o be, Wi-Fi 7, juntou faixas e canais de até 320 MHz. Na prática, velocidade real depende de distância, interferência, largura do canal e do aparelho mais fraco da conversa.",deep:[["2.4 GHz alcança","Melhor para longe e através de paredes, mas sofre muita interferência e entrega menos velocidade."],["5 e 6 GHz voam","Mais canais e largura, ideais perto do roteador para vídeo, jogos e downloads grandes."],["OFDMA organiza","No Wi-Fi 6, o roteador divide o canal e atende vários aparelhos no mesmo instante, sem fila única."],["Teórico não é real","A caixa anuncia o teto do laboratório; no uso real, espere metade ou menos por causa do meio compartilhado."]],mistake:"Achar que Wi-Fi 7 deixa qualquer aparelho rápido: se o celular é antigo, ele negocia no padrão dele e continua limitado.",practice:"No celular, conecte em 2.4 e depois em 5 GHz no mesmo cômodo longe e compare velocidade e ping; anote onde cada faixa vence.",extra:Q("Sua TV 4K fica a 3 metros do roteador, sem paredes, e trava no 2.4 GHz congestionado. Qual a melhor troca?",["Manter 2.4 GHz porque alcança mais longe","Trocar para cabo de 10 metros enrolado no chão","Conectar em 5 ou 6 GHz, mais rápido e com canais livres"],2,"Perto do roteador, 5/6 GHz entrega muito mais largura e menos interferência; alcance extra do 2.4 não é necessário.")},
m7l2:{theory:"Segurança no Wi-Fi é a fechadura da sua rede. O WEP é uma fechadura de brinquedo, quebrável em minutos, e o WPA antigo também já caiu. O padrão mínimo hoje é WPA2 com AES, e o ideal é WPA3, que protege melhor mesmo com senhas mais fracas e dificulta ataques de dicionário offline. Senha longa e única continua essencial, porque criptografia forte com senha 12345678 é porta de aço com chave embaixo do tapete. Desative também o WPS por PIN, que virou atalho conhecido para invasores.\n\nCanal é a faixa exata onde seu rádio conversa. Em 2.4 GHz os canais se sobrepõem, e só 1, 6 e 11 não brigam entre si; usar o canal 3, por exemplo, interfere em dois vizinhos ao mesmo tempo. Em 5 GHz há muitos canais livres, então a briga é menor. Posição também conta: roteador alto, central e longe de metal, espelhos e aquários espalha melhor o sinal do que escondido atrás da TV no canto da casa.",deep:[["WPA3 é o alvo","Use WPA3, ou WPA2-AES se algum aparelho antigo não suportar; nunca WEP ou rede aberta."],["Canais 1, 6, 11","Em 2.4 GHz, escolha um desses três conforme o menos usado pelos vizinhos ao redor."],["Desligue o WPS","O PIN do WPS pode ser adivinhado por força bruta e abrir a rede sem sua senha."],["Posição manda","Alto, central e livre de obstáculos rende mais que aumentar potência no canto."]],mistake:"Esconder o nome da rede (SSID oculto) achando que isso protege: ele continua detectável e não substitui WPA3 com senha forte.",practice:"Use um analisador de Wi-Fi no celular, veja os canais dos vizinhos e ajuste seu 2.4 GHz para 1, 6 ou 11, o mais livre.",extra:Q("Você achou um roteador antigo configurado em WEP com senha curta. Qual a atitude correta?",["Trocar para WPA3 ou WPA2-AES com senha longa e desligar WPS","Manter WEP, pois senha curta é mais fácil de lembrar","Só esconder o SSID e deixar o resto como está"],0,"WEP é quebrável em minutos; WPA3/WPA2-AES com senha longa é o mínimo seguro, e o WPS por PIN deve ficar desligado.")},
m8l1:{theory:"Firewall é o porteiro da rede: ele lê origem, destino, porta e estado da conexão, e decide quem entra, quem sai e quem fica do lado de fora. Um firewall com estado lembra das conversas que você iniciou e só aceita respostas relacionadas, bloqueando acessos inesperados vindos da internet. Regras boas seguem a ideia de negar por padrão e liberar só o necessário, porque cada porta aberta é uma janela a mais para vigiar.\n\nVPN é um túnel criptografado sobre uma rede não confiável: seus pacotes viajam dentro de outros pacotes, ilegíveis para quem espiona o caminho, como uma carta lacrada dentro de um envelope reforçado. Criptografia é a base disso tudo e também do HTTPS, SSH e WPA3: ela transforma dados legíveis em embaralhados que só quem tem a chave certa desfaz. Sem criptografia, qualquer um no caminho pode ler senhas e conteúdo; com ela, vê apenas tráfego cifrado.",deep:[["Negar por padrão","Firewall bom bloqueia tudo e libera só serviços necessários, um a um, com destino claro."],["Estado importa","Ele reconhece respostas de conexões iniciadas por você e barra o resto vindo de fora."],["VPN é túnel","Encapsula e cifra seu tráfego, protegendo em Wi-Fi público e ligando filiais com segurança."],["Cifrar sempre","HTTPS, SSH e WPA3 protegem conteúdo e senha contra leitura no caminho."]],mistake:"Achar que VPN deixa você invisível e imune: ela protege o caminho, mas não impede vírus, phishing nem rastreamento por login.",practice:"Em um Wi-Fi público, acesse só sites HTTPS e, se tiver VPN confiável, ligue-a antes de abrir e-mail ou banco.",extra:Q("No aeroporto, você precisa acessar o sistema da empresa pelo Wi-Fi aberto. Qual combinação protege melhor?",["Entrar direto, pois o Wi-Fi do aeroporto é oficial","Usar a VPN da empresa e manter HTTPS nos sites","Desligar o firewall para conectar mais rápido"],1,"A VPN cifra o caminho na rede aberta e o HTTPS protege cada site; firewall desligado só aumenta a exposição.")},
m8l2:{theory:"Segmentação é dividir a rede em compartimentos, como portas corta-fogo em um navio: se um trecho pega fogo, o resto não afunda junto. VLANs separam departamentos, convidados e câmeras em redes lógicas distintas mesmo usando os mesmos switches, e a DMZ é a zona intermediária onde ficam servidores públicos, isolados da rede interna. Assim, um servidor web invadido não vira ponte direta para o banco de dados e os computadores dos funcionários.\n\nBoas práticas completam o desenho: menor privilégio significa cada pessoa e sistema só acessa o que precisa para trabalhar; MFA adiciona uma segunda prova além da senha; atualizações fecham falhas conhecidas; backup testado permite voltar atrás após ransomware; e logs registram o que aconteceu para investigar depois. Segurança profissional não é um produto único, é camadas trabalhando juntas, porque qualquer camada sozinha um dia falha.",deep:[["VLAN separa","Convidados, câmeras e funcionários em redes lógicas distintas, sem enxergar uns aos outros."],["DMZ isola","Servidores públicos ficam numa zona intermediária, longe da rede interna sensível."],["Menor privilégio","Cada conta só alcança o necessário; menos acesso, menor estrago se vazar."],["Backup e logs","Backup testado restaura após ataque; logs contam a história para corrigir a falha."]],mistake:"Deixar câmeras, visitas e servidores na mesma rede plana: um aparelho fraco invadido vira trampolim para tudo.",practice:"Desenhe sua casa ou empresa em 3 zonas (interna, convidados, aparelhos) e liste quem pode falar com quem.",extra:Q("Uma câmera barata da recepção foi invadida e tentou acessar o servidor financeiro. O que teria contido isso?",["Senha do Wi-Fi mais curta para facilitar","Desligar os logs para economizar espaço","Câmeras em VLAN separada, sem rota para a rede interna"],2,"Segmentação impede que um aparelho fraco invadido alcance sistemas críticos; ele fica preso no compartimento dele.")},
m9l1:{theory:"Ping é o sonar da rede: ele envia pedidos ICMP Echo e espera as respostas, medindo se o destino responde, quanto tempo leva e se há perda de pacotes. Pingar o roteador, depois um IP público e depois um nome como um site separa problemas locais, de internet e de DNS em minutos. Já o ipconfig /all no Windows mostra IP, máscara, gateway e DNS; no Linux, ip a mostra os endereços e ip route mostra o gateway, revelando de cara se você pegou um endereço válido ou um 169.254 de emergência, sinal de DHCP falhando.\n\nTraceroute mostra o caminho salto a salto, revelando em qual roteador o pacote para ou demora, usando pacotes com TTL crescente que expiram em cada etapa. Nslookup pergunta direto ao DNS e confirma se nomes viram IPs. A ordem esperta é de dentro para fora: cabo e Wi-Fi, seu IP, gateway, internet por IP, e só então DNS por nome. Essa sequência evita culpar a operadora quando o problema era só o cabo solto.",deep:[["Ping mede vida","Resposta, tempo e perda mostram alcance e qualidade; sem resposta já é uma pista."],["169.254 é alerta","Endereço começando assim indica falha de DHCP: você ficou sem IP válido da rede."],["Traceroute mapeia","Cada salto é um roteador; onde para ou atrasa, ali mora a suspeita principal."],["Nome versus IP","Se ping por IP funciona e por nome falha, o culpado provável é o DNS."]],mistake:"Pingar só um site e concluir que a internet caiu: pode ser DNS, o site, ou seu Wi-Fi; teste por etapas.",practice:"Rode ipconfig, ping no gateway, ping em 8.8.8.8 e nslookup em um site; anote em qual etapa algo falhar.",extra:Q("O ping para 8.8.8.8 funciona, mas nenhum site abre pelo nome. Qual o suspeito principal?",["DNS, pois IP responde e nome não resolve","Cabo desconectado, pois nada funcionaria","Placa de rede queimada, sem nenhum tráfego"],0,"Se o IP público responde, há internet; a falha está em traduzir nomes, trabalho do DNS.")},
m9l2:{theory:"Diagnosticar rede é trabalho de detetive com roteiro, e as camadas do modelo OSI ou TCP/IP são esse roteiro. Comece de baixo: há link, cabo, sinal Wi-Fi? Depois IP, máscara e gateway estão certos? Em seguida transporte e aplicação: a porta responde, o serviço está no ar, o DNS resolve? Subir camada por camada impede pular para a conclusão errada, como reinstalar o navegador quando o problema era o cabo desconectado atrás do móvel.\n\nMétodo vale tanto quanto conhecimento: defina o sintoma exato, pergunte o que mudou, teste uma hipótese por vez e anote cada resultado. Trocar três coisas ao mesmo tempo pode até resolver, mas você nunca saberá o que era, e o problema volta sem aviso. Ao final, confirme com o usuário que voltou a funcionar no uso real, documente causa e solução, e só então encerre. Profissional não é quem chuta certo, é quem prova onde estava a falha.",deep:[["Camadas como mapa","Físico, IP, transporte e aplicação, nessa ordem, sem pular etapas do roteiro."],["Uma hipótese por vez","Mude uma coisa, teste, anote; assim a causa aparece sem confusão."],["O que mudou?","Atualização, cabo novo, roteador trocado: mudanças recentes são suspeitas número um."],["Confirmar e registrar","Teste no uso real com o usuário e documente causa e correção para o futuro."]],mistake:"Sair trocando cabo, DNS e roteador ao mesmo tempo: pode voltar, mas ninguém aprende a causa e ela retorna.",practice:"Na próxima falha, escreva sintoma, hipótese, teste e resultado em 4 linhas antes de mexer na segunda coisa.",extra:Q("Um usuário diz que a internet caiu após trocar o roteador. Qual o primeiro passo do método?",["Reinstalar o sistema operacional do computador","Verificar link, IP e gateway, camada por camada","Trocar todos os cabos e o DNS de uma vez"],1,"Começar pelas camadas baixas e pela mudança recente isola a causa sem trocar tudo no escuro.")},
m10l1:{theory:"Nuvem é, no fundo, o computador de outra pessoa organizado em escala gigante: data centers com milhares de servidores, energia redundante, refrigeração e links de várias operadoras. Nela, redes também são virtuais: você cria VPCs, sub-redes, rotas e firewalls por software em minutos, sem passar cabo nenhum. Isso permite montar em uma tarde uma estrutura que antes levava meses de compra e instalação, e desmontar quando não precisa mais, pagando pelo uso.\n\nAlta disponibilidade é projetar para falhar sem cair: servidores duplicados em zonas diferentes, balanceadores distribuindo pedidos entre máquinas saudáveis e bancos de dados replicados. Se um servidor morre, o balanceador para de mandar tráfego para ele e o usuário nem percebe. Redundância custa mais, então o profissional equilibra risco e orçamento: sistema crítico ganha cópias em regiões distintas, enquanto um site simples pode viver bem com bem menos.",deep:[["Rede virtual","VPC, sub-redes e rotas criadas por software, sem hardware físico para instalar."],["Balanceador distribui","Ele reparte pedidos entre servidores saudáveis e desvia dos que caíram."],["Zonas separadas","Cópias em prédios ou regiões distintas sobrevivem a falha local, energia ou link."],["Redundância tem preço","Quanto mais cópias e distância, maior o custo; dimensione pelo risco real."]],mistake:"Achar que nuvem nunca cai ou que backup é automático: sem redundância e backup configurados, um erro apaga tudo igual.",practice:"Desenhe um site com 2 servidores atrás de um balanceador e marque o que acontece se um deles desligar.",extra:Q("Um servidor da loja virtual caiu no pico de vendas, mas o site continuou no ar. O que explica isso?",["O DNS guardou o site inteiro em cache","A internet ficou mais rápida naquele dia","Balanceador desviou o tráfego para servidores saudáveis redundantes"],2,"Alta disponibilidade com redundância e balanceamento mantém o serviço mesmo com uma máquina fora.")},
m10l2:{theory:"SDN separa o cérebro da rede dos músculos: no modelo tradicional cada switch decide sozinho; com SDN, um controlador central enxerga tudo e programa os equipamentos, que só executam o encaminhamento. É o plano de controle, que decide o caminho, separado do plano de dados, que move os pacotes. Isso facilita automação, políticas consistentes e mudanças rápidas em redes grandes, como orquestrar uma orquestra com um maestro em vez de cada músico improvisando.\n\nNa internet global, quem conversa entre redes é o BGP: ele troca rotas entre sistemas autônomos, que são redes sob uma mesma administração, como operadoras e grandes empresas, escolhendo caminhos por políticas, não só por distância. No IPv6 avançado, o SLAAC deixa o aparelho montar o próprio endereço a partir do anúncio do roteador, sem servidor DHCP, e o fe80::/10 é o endereço link-local, válido só no trecho local, usado para vizinhos e para o próprio gateway se anunciar.",deep:[["Controle versus dados","SDN centraliza decisões no controlador e deixa switches só encaminhando pacotes."],["BGP entre AS","Sistemas autônomos trocam rotas por BGP, seguindo políticas de cada operadora."],["SLAAC autoconfigura","O aparelho cria seu IPv6 ouvindo o anúncio do roteador, sem DHCP obrigatório."],["fe80 é local","Endereço link-local fe80::/10 só vale no enlace e não é roteado para fora."]],mistake:"Confundir BGP com protocolo interno: dentro da empresa mandam OSPF e similares; BGP é entre redes diferentes, na internet.",practice:"Rode um traceroute para um site distante e imagine cada bloco de saltos como um sistema autônomo diferente.",extra:Q("Seu computador pegou um endereço fe80:: e um IPv6 global via SLAAC. Para que serve o fe80::?",["Comunicação só no enlace local, como falar com o gateway","Acesso direto a qualquer site do mundo","Substituir o endereço MAC da placa de rede"],0,"O fe80::/10 é link-local: vale apenas no trecho local e não atravessa roteadores.")},
m4l4:{theory:"Quando você digita um nome, o DNS não responde com um único tipo de informação: a zona do domínio é uma coleção de registros, cada um com uma função. O registro A aponta o nome para um endereço IPv4 e o AAAA faz o mesmo para IPv6, então um site pode ter os dois e o cliente escolhe. O CNAME cria um apelido: www.exemplo.com pode apontar para exemplo.com, e quem resolve segue o apelido até o registro de endereço final. Já o MX não serve para sites: ele indica quais servidores recebem o e-mail daquele domínio, com um número de prioridade em que o menor valor é tentado primeiro.\n\nOs registros NS dizem quais servidores são autoritativos pela zona, ou seja, quem tem a palavra final sobre aqueles nomes, e o PTR faz a consulta reversa, transformando um IP de volta em nome, muito usado em registros de log e na reputação de servidores de e-mail. Diagnosticar DNS é casar sintoma e registro: site abre por IP mas não pelo nome sugere A/AAAA; e-mail que não chega sugere MX; apelido que não resolve sugere CNAME apontando para nome inexistente; respostas diferentes em lugares diferentes sugerem NS ou propagação com TTL ainda válido em cache.",deep:[["A e AAAA","Endereço IPv4 e IPv6 do nome; um domínio pode ter os dois ao mesmo tempo."],["CNAME é apelido","Aponta para outro nome, nunca direto para IP, e o resolvedor segue a cadeia."],["MX é o correio","Indica os servidores de e-mail com prioridade; menor número é tentado primeiro."],["NS e PTR","NS declara quem manda na zona; PTR responde o nome a partir do IP, a consulta reversa."]],mistake:"Apontar um CNAME direto para um endereço IP ou criar CNAME na raiz do domínio junto com outros registros: CNAME aponta para nome e não convive com outros registros no mesmo nome.",practice:"Use nslookup ou dig para consultar um domínio conhecido: peça os registros A, AAAA, MX e NS e anote o que cada resposta significa.",extra:Q("Usuários acessam www.loja.exemplo normalmente, mas loja.exemplo, sem o www, não abre. A zona tem um CNAME de www para loja.exemplo e nenhum registro de endereço na raiz. Qual o problema?",["Falta um registro A ou AAAA para loja.exemplo, o destino do apelido","O MX está com prioridade alta demais","O PTR está apontando para o nome errado"],0,"CNAME é só apelido: sem um A/AAAA no nome de destino, a cadeia termina sem endereço e nada abre.")},
m6l4:{theory:"O OSPFv3 mantém a alma do OSPFv2: cada roteador descreve seus enlaces, inunda essas descrições pela área e todos montam o mesmo mapa, a LSDB, calculando o caminho de menor custo com o algoritmo de Dijkstra. No recorte do CCNA é área única, a área 0, com adjacências entre vizinhos que trocam pacotes Hello e, em redes broadcast como Ethernet, eleição de DR e BDR para organizar a troca de informações sem virar uma bagunça de conversas cruzadas. O Router ID continua sendo um número de 32 bits no formato de IPv4, mesmo sem IPv4 na rede, porque ele é só um identificador do roteador.\n\nAs diferenças práticas importam: o OSPFv3 roda sobre IPv6, conversa usando endereços link-local fe80:: e é nesses endereços que ele aponta o próximo salto na tabela de rotas. Ele também é ativado direto na interface, com ipv6 ospf 1 area 0, sem o comando network do OSPFv2, o que permite até vários processos na mesma interface. Na tabela de rotas, rotas OSPF têm distância administrativa 110 e métrica de custo baseada na banda; ler protocolo, prefixo, distância, métrica e próximo salto é exatamente interpretar para onde o pacote vai e por quê.",deep:[["Mesmo cérebro","Link-state, LSDB igual para todos e custo decidindo o caminho, como no OSPFv2."],["Link-local manda","Hellos e próximo salto usam fe80::, o endereço válido só no enlace."],["Ativação por interface","ipv6 ospf 1 area 0 na interface; não existe comando network no OSPFv3."],["DR e BDR","Em redes broadcast, um roteador designado organiza a inundação das informações."]],mistake:"Procurar o comando network no OSPFv3 ou estranhar o próximo salto fe80:: na tabela: no v3 a ativação é por interface e o link-local é o esperado.",practice:"Num laboratório ou simulador, ligue dois roteadores IPv6, ative o OSPFv3 nas interfaces e confira show ipv6 ospf neighbor e show ipv6 route.",extra:Q("Dois roteadores IPv6 estão ligados por Ethernet, com OSPFv3 na área 0, mas a adjacência não sobe. Qual causa é plausível?",["Os dois têm o mesmo Router ID configurado","A rota padrão está ausente nos dois","O NAT não foi configurado na interface"],0,"Router IDs duplicados quebram a adjacência OSPF; cada roteador precisa de um identificador único na área.")},
m8l3:{theory:"Sem AAA, cada roteador e switch guarda suas próprias senhas locais: trocar a senha de um técnico demitido significa visitar dezenas de equipamentos, e ninguém sabe quem executou qual comando. Com AAA centralizado, o equipamento vira cliente e pergunta a um servidor central: autenticação confirma quem é a pessoa, autorização decide o que ela pode fazer, até o nível de quais comandos pode executar, e contabilidade registra entradas, saídas e comandos para auditoria. Usuários locais continuam existindo como reserva para quando o servidor central está inacessível, porque ficar trancado do lado de fora da própria rede é o pesadelo de qualquer administrador.\n\nTACACS+ e RADIUS fazem esse papel com personalidades diferentes. O TACACS+, de origem Cisco, usa TCP na porta 49, cifra o corpo inteiro do pacote e separa as três funções, permitindo autorização fina comando a comando: ideal para administrar equipamentos. O RADIUS é padrão aberto, usa UDP 1812 para autenticação e 1813 para contabilidade, cifra só a senha e junta autenticação com autorização na mesma resposta: é o clássico para acesso à rede, como Wi-Fi corporativo com 802.1X e VPN. Escolher entre eles é decidir se o problema é administrar caixas ou admitir usuários.",deep:[["Três perguntas","Quem é você, o que pode fazer e o que fez: autenticação, autorização e contabilidade."],["TACACS+ protege tudo","TCP 49, pacote cifrado por inteiro e autorização comando a comando."],["RADIUS admite usuários","UDP 1812/1813, padrão aberto, clássico em Wi-Fi 802.1X e VPN."],["Reserva local","Usuário local como plano B para não ficar trancado fora do equipamento."]],mistake:"Configurar AAA só com o servidor central e nenhuma reserva local: se o servidor cai, ninguém mais entra nos equipamentos.",practice:"Desenhe o fluxo de um login SSH com AAA: equipamento pergunta, servidor responde, autorização libera comandos e a contabilidade registra tudo.",extra:Q("Uma empresa quer que técnicos júnior executem só comandos show, e seniores executem tudo, nos roteadores. Qual recurso atende melhor?",["Autorização de comandos via TACACS+","Registro PTR no DNS","NAT com portas"],0,"Autorização fina, comando a comando, é a especialidade do TACACS+ na administração de equipamentos.")},
m10l3:{theory:"Operações de rede geram um oceano de sinais: logs, alarmes, contadores de interface, latência, perda e chamados repetidos. IA generativa ajuda a ler esse oceano em linguagem natural, resumindo incidentes e sugerindo causas prováveis, enquanto agentes de IA vão além e executam fluxos: coletam evidências, abrem chamados, testam hipóteses e preparam mudanças. Bem usada, a IA encurta o tempo entre o alarme e o diagnóstico, especialmente em tarefas repetitivas de correlação que cansam qualquer humano de madrugada.\n\nO profissional continua no comando por três motivos. Primeiro, IA pode inventar com confiança: comando que não existe, causa que não se sustenta, número que ninguém mediu, então toda sugestão vira hipótese a verificar com ping, show e o estado real da rede. Segundo, prompt é vazamento em potencial: classifique os dados e nunca cole senhas, chaves ou configurações sensíveis numa IA externa; um bom prompt declara persona, instruções claras e formato de saída. Terceiro, mudança em rede pede janela, plano de volta e aprovação: automatizar a observação é ótimo, automatizar a decisão sem supervisão é como deixar o copiloto pousar sozinho na primeira viagem.",deep:[["Agente observa e age","Coleta evidências, correlaciona alarmes e prepara mudanças sob supervisão humana."],["Prompt bem montado","Persona, instruções e formato de saída melhoram muito a qualidade da resposta."],["Classifique os dados","Senha, chave e configuração sensível nunca vão para uma IA externa."],["Verifique tudo","Sugestão de IA é hipótese: confirme com comandos reais antes de mudar a rede."]],mistake:"Copiar e colar o comando sugerido pela IA direto no roteador de produção, sem entender o efeito nem ter plano de volta.",practice:"Escreva um prompt seguro para diagnosticar lentidão: persona de analista, dados fictícios, formato em tabela e pedido de hipóteses com testes de verificação.",extra:Q("Um agente de IA detectou erros crescentes numa interface e propôs trocar a configuração da porta em produção, agora. Qual a conduta profissional?",["Aprovar na hora, o agente viu os dados primeiro","Pedir as evidências, verificar com comandos reais e agendar a mudança com plano de volta","Desligar o agente para nunca mais sugerir nada"],1,"IA acelera a hipótese; evidência verificada, janela de mudança e plano de volta continuam sendo responsabilidade humana.")}
};
MODULES.forEach(m=>m.lessons.forEach(l=>{
  const d=DEEPENING[l.id];
  if(!d) return;
  l.theory=d.theory; l.deep=d.deep; l.mistake=d.mistake; l.practice=d.practice;
  l.quiz=[...l.quiz,d.extra];
}));


/* ---------- Checkpoints de recuperação ----------
   Uma pergunta curta logo após a Teoria de cada aula: recuperar da memória
   antes de seguir (retrieval practice) com feedback imediato. Não vale XP,
   não bloqueia e não entra no quiz nem na revisão — é treino, não prova. */
const CHECKPOINTS={
m1l1:Q("Sem olhar para trás: quando uma mensagem grande atravessa a rede, o que acontece com ela?",["Viaja inteira, de uma vez","É fatiada em pacotes numerados e remontada no destino","Vira um único arquivo no roteador"],1,"Ela é fatiada em pacotes com endereço e número de ordem; o destino remonta tudo na sequência certa."),
m1l2:Q("Seu fone Bluetooth conversando com o celular é um exemplo de qual rede?",["PAN, a rede pessoal de poucos metros","LAN, a rede local da casa","WAN, a rede de longa distância"],0,"Bluetooth entre aparelhos próximos é PAN. O Wi-Fi de casa é LAN; a internet é a WAN."),
m1l3:Q("O portal interno de RH, que só abre com login da empresa, vive onde?",["Na internet pública","Numa intranet, rede privada da organização","Numa PAN"],1,"Intranet usa a mesma tecnologia da internet, mas com acesso restrito ao público interno."),
m1l4:Q("Na rede da sua casa, todos os aparelhos se ligam a um ponto central. Que topologia é essa?",["Barramento","Anel","Estrela"],2,"Estrela: cada aparelho tem seu caminho até o centro, então um cabo cortado afeta só aquele aparelho."),
m2l1:Q("Um técnico diz: “o problema é de camada 3”. Ele está falando de quê?",["Do cabo e do sinal","Do endereçamento IP e do roteamento","Do aplicativo e do site"],1,"Camada 3 é a de Rede: IP e roteadores. Cabo é camada 1; aplicativo é camada 7."),
m2l2:Q("Ao abrir um site, qual pilha você está usando de verdade?",["HTTP sobre TCP sobre IP sobre Wi-Fi/Ethernet","Só o modelo OSI de 7 camadas","Apenas a camada física"],0,"É o TCP/IP em ação: aplicação, transporte, internet e acesso à rede trabalhando juntos."),
m2l3:Q("O que cada camada faz com os dados antes de enviá-los?",["Apaga o cabeçalho anterior","Adiciona seu próprio cabeçalho, como um envelope novo","Comprime tudo num arquivo só"],1,"Encapsulamento: cada camada embrulha os dados com seu cabeçalho; no destino, desembrulha na ordem inversa."),
m3l1:Q("Seu celular mostra 192.168.1.23. O que os sites enxergam como seu endereço?",["Esse mesmo 192.168.1.23","O IP público do roteador da casa","O endereço MAC do celular"],1,"192.168.x.x é privado e só vale dentro de casa; na internet aparece o IP público do roteador."),
m3l2:Q("Um PC fala com a impressora local, mas nenhum site abre. Suspeito número um?",["A máscara separando rede e host","O gateway errado ou ausente","O cabo ser Cat6"],1,"Rede local ok + saída quebrada = clássico problema de gateway, a porta de saída da rede."),
m3l3:Q("Uma sub-rede /26 tem quantos endereços úteis para aparelhos?",["64","62","30"],1,"/26 tem 64 endereços no total; tirando rede e broadcast, sobram 62 úteis."),
m4l1:Q("Numa chamada de vídeo ao vivo, um pacote se perde. Qual comportamento faz mais sentido?",["Esperar a retransmissão e travar a chamada","Seguir com o áudio novo e ignorar o pacote perdido","Encerrar e reconectar"],1,"Em tempo real, dado atrasado não serve mais: por isso o UDP, rápido e sem retransmissão, domina aqui."),
m4l2:Q("Você conecta no Wi-Fi e o celular pega um IP estranho 169.254.x.x. O que provavelmente falhou?",["O DNS","O DHCP, que entrega a configuração automática","O HTTPS"],1,"169.254.x.x é autoconfiguração após falha de DHCP: sem IP válido, gateway e DNS, não navega."),
m4l3:Q("O cadeado no navegador indica HTTPS. Em qual porta ele trabalha?",["80","22","443"],2,"HTTPS usa a 443 com criptografia TLS. HTTP é 80 e SSH é 22."),
m5l1:Q("Qual aparelho decide o caminho dos pacotes entre redes diferentes, olhando o IP?",["O switch","O roteador","O hub"],1,"Roteador liga redes e escolhe caminhos pelo IP. Switch entrega dentro da LAN pelo MAC."),
m5l2:Q("Um firewall libera a porta 443 para o servidor web e bloqueia o resto. Ele está fazendo o quê?",["Acelerando o Wi-Fi","Filtrando tráfego por regras","Guardando arquivos"],1,"Firewall filtra: permite ou bloqueia conforme regras de origem, destino e porta."),
m6l1:Q("Vendas e financeiro no mesmo switch, mas isolados um do outro. Que recurso é esse?",["NAT","VLAN","DHCP"],1,"VLAN separa logicamente uma rede física em várias redes, como condomínios no mesmo prédio."),
m6l2:Q("Um link cai e a rede encontra outro caminho sozinha, sem ninguém configurar. Isso é…",["Rota estática","Roteamento dinâmico, como o OSPF","Broadcast"],1,"Protocolos dinâmicos trocam informações e recalculam rotas quando a rede muda."),
m6l3:Q("Celular, notebook e TV em casa saem para a internet com um único IP público. Graças a quê?",["Ao PAT, que diferencia as conexões pela porta","Ao DNS","À VLAN"],0,"PAT traduz muitos endereços privados num público só, separando as conexões pelas portas."),
m7l1:Q("Longe do roteador, atrás de várias paredes, qual banda tende a funcionar melhor?",["5 GHz","6 GHz","2.4 GHz"],2,"2.4 GHz alcança mais longe e atravessa paredes; 5/6 GHz são mais rápidas, mas de alcance menor."),
m7l2:Q("Qual é a proteção recomendada para o Wi-Fi de casa hoje?",["WEP","WPA3 (ou WPA2-AES com senha forte)","Rede aberta com nome escondido"],1,"WPA3 é o padrão atual; WEP é obsoleto e rede aberta expõe todo o tráfego local."),
m8l1:Q("Trabalhando de um café, você acessa os sistemas da empresa por um túnel criptografado. Isso é…",["Uma VLAN","Uma VPN","Um firewall"],1,"VPN cria um túnel seguro sobre a rede pública, como se você estivesse no escritório."),
m8l2:Q("O servidor do site público fica numa zona isolada, longe da rede interna. Que zona é essa?",["DMZ","PAN","Trunk"],0,"A DMZ é a zona intermediária: se o servidor for atacado, o invasor não cai direto na rede interna."),
m9l1:Q("Você quer ver em qual salto o caminho até um site está parando. Qual comando usar?",["ipconfig","traceroute (tracert no Windows)","nslookup"],1,"traceroute lista os saltos até o destino e mostra onde o caminho quebra."),
m9l2:Q("Por que um bom diagnóstico muda uma coisa de cada vez?",["Para demorar mais","Para saber qual mudança causou o efeito e achar a causa","Porque o roteador exige"],1,"Mudar tudo junto esconde a causa; testar uma hipótese por vez isola o problema."),
m10l1:Q("Um site grande distribui visitas entre vários servidores para não cair. Isso se chama…",["Balanceamento de carga","Subnetting","Encapsulamento"],0,"Balanceamento espalha os pedidos e, com redundância, mantém o serviço no ar mesmo com falhas."),
m10l2:Q("Qual protocolo troca rotas entre as grandes redes que formam a internet?",["OSPF","BGP","ARP"],1,"BGP liga sistemas autônomos na internet; OSPF trabalha dentro de uma organização."),
m4l4:Q("Sem olhar para trás: o e-mail do domínio parou, mas o site abre. Qual registro você investiga?",["A","MX","PTR"],1,"MX é o registro do correio do domínio. Site abrindo mostra que A/AAAA estão funcionando."),
m6l4:Q("Na tabela de rotas IPv6, o próximo salto de uma rota OSPFv3 aparece como fe80::2. Isso é…",["Um erro de configuração","O esperado: o OSPFv3 usa o link-local do vizinho","Um endereço IPv4 disfarçado"],1,"O OSPFv3 conversa e aponta o próximo salto usando endereços link-local."),
m8l3:Q("AAA responde a três perguntas. Quais são elas?",["Quem é, o que pode fazer e o que fez","Qual o IP, a máscara e o gateway","Quando ligou, onde fica e quanto custa"],0,"Autenticação, autorização e contabilidade: identidade, permissão e registro."),
m10l3:Q("Antes de colar uma configuração da empresa num prompt de IA externa, o que você faz?",["Cola tudo, a IA precisa de contexto","Remove senhas e dados sensíveis, classificando o que pode sair","Aumenta o tamanho do prompt"],1,"Classificação de dados vem primeiro: segredo não sai da empresa num prompt.")
};

const ALL_LESSONS = MODULES.flatMap((m,mi)=>m.lessons.map((l,li)=>({...l,moduleId:m.id,moduleTitle:m.title,moduleColor:m.color,moduleIndex:mi,lessonIndex:li})));
const lessonById = Object.fromEntries(ALL_LESSONS.map(l=>[l.id,l]));
const questionIndex = {};
ALL_LESSONS.forEach(l=>l.quiz.forEach((q,i)=>{ questionIndex[`${l.id}:${i}`]={...q,qid:`${l.id}:${i}`,lessonId:l.id,lessonTitle:l.title}; }));
/* ---------- Mapa CCNA 200-301 v2.0 ----------
   Domínios, pesos e tópicos conforme a lista oficial da Cisco para o
   200-301 v2.0 (primeira data de prova: 3 de fevereiro de 2027), conferida
   em learningnetwork.cisco.com/s/ccna-v2-exam-topics. Critério honesto de
   cobertura: "coberto" = conceito ensinado com prática no app; "parcial" =
   conceito presente sem prática de configuração/comandos ou tópico só em
   parte; "lacuna" = ainda não ensinado. Percentual do domínio = média dos
   tópicos (coberto 1, parcial 0,5, lacuna 0); o geral pondera pelos pesos
   oficiais. É um mapa de estudo, sem promessa de resultado em exame. */
const CCNA_STATUS={covered:{label:"Coberto",score:1},partial:{label:"Parcial",score:.5},gap:{label:"Lacuna",score:0}};
const CCNA_DOMAINS=[
 {id:"d1",code:"1.0",title:"Infraestrutura e Conectividade de Rede",en:"Network Infrastructure and Connectivity",weight:25,modules:["m1","m2","m3","m5","m7","m9"],topics:[
  {code:"1.1",title:"Diagnosticar interfaces e cabos (cobre e fibra)",status:"partial",lessons:["m5l2","m9l1"],note:"Cabeamento e diagnóstico básico; faltam duplex, pinagem e níveis de sinal em profundidade."},
  {code:"1.2",title:"Hypervisors, máquinas virtuais e containers",status:"gap",lessons:[],note:"Virtualização ainda não tem aula própria."},
  {code:"1.3",title:"Endereçamento e subnetting IPv4 (público e privado)",status:"covered",lessons:["m3l1","m3l2","m3l3"],note:"Conceito, CIDR e treinador de subnetting com prática."},
  {code:"1.4",title:"Endereçamento IPv6 e dimensionamento de prefixo",status:"partial",lessons:["m3l1","m10l2"],note:"Base de IPv6 e SLAAC; falta EUI-64 modificado e prática de prefixos."},
  {code:"1.5",title:"Princípios de wireless (bandas, RF, segurança, interferência)",status:"covered",lessons:["m7l1","m7l2"],note:"Bandas, canais, interferência e WPA2/WPA3 cobertos."},
  {code:"1.6",title:"Conectividade de clientes cabeados e wireless",status:"partial",lessons:["m9l1","m9l2"],note:"Método de diagnóstico; faltam comandos por sistema operacional."},
  {code:"1.7",title:"DHCPv4: cliente, servidor e relay",status:"partial",lessons:["m4l2"],note:"Conceito e cena DORA; falta configuração em IOS e relay."}
 ]},
 {id:"d2",code:"2.0",title:"Switching e Acesso à Rede",en:"Switching and Network Access",weight:25,modules:["m2","m5","m6","m9"],topics:[
  {code:"2.1",title:"Conectividade switch-switch e switch-roteador (trunk, LACP, SVI)",status:"partial",lessons:["m6l1","m5l1"],note:"VLAN e trunk 802.1Q; faltam EtherChannel/LACP e SVI na prática."},
  {code:"2.2",title:"Portas de acesso: VLAN, PoE, port-channel e LACP",status:"partial",lessons:["m6l1"],note:"Porta access e VLAN; PoE e LACP ainda não aparecem."},
  {code:"2.3",title:"Validar documentação com CDP e LLDP",status:"gap",lessons:[],note:"CDP e LLDP ainda não são ensinados."},
  {code:"2.4",title:"Diagnosticar camadas 2/3 com show, ping e captura",status:"partial",lessons:["m9l1","m9l2"],note:"Ping, traceroute e método; faltam comandos show e captura de pacotes."},
  {code:"2.5",title:"Rapid PVST+ (spanning tree)",status:"gap",lessons:[],note:"Spanning tree ainda não tem aula."}
 ]},
 {id:"d3",code:"3.0",title:"Roteamento IP",en:"IP Routing",weight:20,modules:["m2","m6"],topics:[
  {code:"3.1",title:"Interpretar a tabela de rotas e o próximo salto",status:"covered",lessons:["m6l2","m6l4"],note:"Protocolo, prefixo, distância administrativa, métrica e rota padrão."},
  {code:"3.2",title:"Roteamento estático IPv4 e IPv6",status:"partial",lessons:["m6l2"],note:"Conceito e comparação; falta prática de configuração das rotas."},
  {code:"3.3",title:"OSPFv2 (IPv4) e OSPFv3 (IPv6), área única",status:"partial",lessons:["m6l2","m6l4"],note:"Adjacência, DR/BDR, Router ID e OSPFv3; falta laboratório de comandos."},
  {code:"3.4",title:"Redundância de primeiro salto (HSRP e VRRP)",status:"gap",lessons:[],note:"HSRP e VRRP ainda não são ensinados."}
 ]},
 {id:"d4",code:"4.0",title:"Serviços e Segurança de Rede",en:"Network Services and Security",weight:20,modules:["m4","m5","m6","m8"],topics:[
  {code:"4.1",title:"Usuários locais e AAA com TACACS+ e RADIUS",status:"partial",lessons:["m8l3"],note:"Conceito e escolha do protocolo; falta prática de configuração."},
  {code:"4.2",title:"Transferência segura de arquivos (SFTP/SCP)",status:"partial",lessons:["m4l3"],note:"Mencionado com SSH/FTP; falta o fluxo de backup e atualização."},
  {code:"4.3",title:"NAT/PAT em roteadores",status:"partial",lessons:["m6l3"],note:"Conceito forte; falta configuração passo a passo."},
  {code:"4.4",title:"Diagnosticar registros DNS (A, AAAA, CNAME, MX, NS, PTR)",status:"covered",lessons:["m4l2","m4l4"],note:"Todos os registros nomeados, com diagnóstico por sintoma."},
  {code:"4.5",title:"VPN IPsec de acesso remoto e site a site",status:"partial",lessons:["m8l1"],note:"VPN e criptografia em conceito; falta IPsec e modos de transporte."},
  {code:"4.6",title:"ACLs IPv4 (padrão, estendida, numerada e nomeada)",status:"partial",lessons:["m8l1","m5l2"],note:"Filtragem por regras no firewall; ACL como recurso ainda não é prática."},
  {code:"4.7",title:"Segurança de camada 2 (snooping, DAI, port security…)",status:"partial",lessons:["m8l2"],note:"Segmentação presente; os recursos específicos ainda faltam."}
 ]},
 {id:"d5",code:"5.0",title:"IA, Operações e Gerenciamento de Rede",en:"AI, and Network Operations and Management",weight:10,modules:["m9","m10"],topics:[
  {code:"5.1",title:"Papel da IA agêntica nas operações",status:"covered",lessons:["m10l3"],note:"Agentes, supervisão humana e limites da automação."},
  {code:"5.2",title:"Escolher prompt para IA generativa com segurança",status:"covered",lessons:["m10l3"],note:"Classificação de dados, persona, instruções e formato de saída."},
  {code:"5.3",title:"Abordagens de gerenciamento (dispositivo, nuvem, controlador, IaC)",status:"partial",lessons:["m10l1","m10l2"],note:"Cloud e SDN presentes; falta comparar os modelos de gestão."},
  {code:"5.4",title:"Função do SNMP nas operações",status:"gap",lessons:[],note:"SNMP ainda não é ensinado."},
  {code:"5.5",title:"Automação com Ansible executando comandos",status:"gap",lessons:[],note:"Ansible ainda não aparece na trilha."},
  {code:"5.6",title:"Interpretar syslog: conteúdo, severidade e facilities",status:"partial",lessons:["m8l2","m9l2"],note:"Logs como evidência; falta o formato e as severidades do syslog."}
 ]}
];
function ccnaCoverage(){
  const domains=CCNA_DOMAINS.map(d=>{
    const score=d.topics.reduce((acc,t)=>acc+CCNA_STATUS[t.status].score,0);
    return {...d,pct:Math.round(100*score/d.topics.length),
      covered:d.topics.filter(t=>t.status==="covered").length,
      partial:d.topics.filter(t=>t.status==="partial").length,
      gaps:d.topics.filter(t=>t.status==="gap").length};
  });
  const overall=Math.round(domains.reduce((acc,d)=>acc+d.pct*d.weight,0)/100);
  return {domains,overall};
}
function ccnaMapHTML(){
  const {domains,overall}=ccnaCoverage();
  return `<section class="card ccna-card" aria-label="Mapa de cobertura CCNA 200-301 v2.0">
    <h2>🎯 Mapa CCNA 200-301 v2.0</h2>
    <p class="muted">Como os 10 módulos do Paco cobrem os cinco domínios oficiais da Cisco para a v2.0 (primeira data de prova: 3 de fevereiro de 2027). Cobertura conceitual estimada de <b>${overall}%</b>, ponderada pelos pesos oficiais. É um mapa de estudo para enxergar o caminho e as lacunas — sem promessa de resultado em exame.</p>
    ${domains.map(d=>`
    <details class="ccna-domain">
      <summary>
        <span class="ccna-domain-title">${d.code} · ${esc(d.title)} <small class="muted">(${d.weight}% da prova)</small></span>
        <span class="ccna-domain-pct">${d.pct}%</span>
      </summary>
      <div class="progress ccna-progress" role="progressbar" aria-valuenow="${d.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Cobertura do domínio ${d.code}"><i style="width:${d.pct}%"></i></div>
      <p class="muted ccna-counts">${d.covered} coberto(s) · ${d.partial} parcial(is) · ${d.gaps} lacuna(s), de ${d.topics.length} tópicos oficiais.<br>Módulos do Paco neste domínio: ${d.modules.map(id=>esc(MODULES.find(m=>m.id===id)?.title||id)).join(" · ")}.</p>
      <ul class="ccna-topics">
      ${d.topics.map(t=>`<li>
        <span class="ccna-chip ccna-${t.status}">${CCNA_STATUS[t.status].label}</span>
        <span><b>${t.code}</b> ${esc(t.title)}<br><small class="muted">${esc(t.note)}${t.lessons.length?` Aulas: ${t.lessons.map(id=>esc(lessonById[id]?.title||id)).join(" · ")}.`:""}</small></span>
      </li>`).join("")}
      </ul>
    </details>`).join("")}
    <p class="muted ccna-criterion">Critério: <b>coberto</b> = conceito com prática no app; <b>parcial</b> = conceito sem prática de comandos ou tópico incompleto; <b>lacuna</b> = ainda não ensinado. Fonte dos domínios e tópicos: lista oficial da Cisco do 200-301 v2.0.</p>
  </section>`;
}


/* ---------- Estado (localStorage) ---------- */
const STORE_KEY = "redes-com-paco:v1";
const BACKUP_KEY = "redes-com-paco:v1:backup";
const STATE_VERSION = 2;
const defaultState = () => ({
  version:STATE_VERSION,
  name:"", xp:0, streak:0, lastStudy:"", completed:{}, quizBest:{},
  review:{}, certificates:[], customLessons:[], missions:{}, installDismissed:false,
  calibration:{total:0,sure:0,sureCorrect:0,unsure:0,unsureCorrect:0},
  dailyCaps:{date:"",lab:0,subnet:0,review:0}
});
const isPlainObject = (v) => !!v && typeof v==="object" && !Array.isArray(v);
const clampInt = (v,min,max,fallback=0) => {
  const n=Number(v);
  return Number.isFinite(n) ? Math.min(max,Math.max(min,Math.floor(n))) : fallback;
};
const cleanString = (v,max=200) => typeof v==="string" ? v.slice(0,max) : "";
/* Sanitiza qualquer estado (antigo, importado ou adulterado) sem apagar o
   progresso válido: tipos errados viram valores seguros, números são
   limitados e só IDs reais de aulas/questões sobrevivem. */
function sanitizeState(raw){
  const out=defaultState();
  if(!isPlainObject(raw)) return out;
  out.name=cleanString(raw.name,80);
  out.xp=clampInt(raw.xp,0,1000000);
  out.streak=clampInt(raw.streak,0,100000);
  out.lastStudy=parseDayKey(raw.lastStudy) ? raw.lastStudy : "";
  out.installDismissed=raw.installDismissed===true;
  if(isPlainObject(raw.completed)){
    for(const id of Object.keys(raw.completed)){
      if(lessonById[id] && raw.completed[id]===true) out.completed[id]=true;
    }
  }
  if(isPlainObject(raw.quizBest)){
    for(const id of Object.keys(raw.quizBest)){
      if(lessonById[id]) out.quizBest[id]=clampInt(raw.quizBest[id],0,lessonById[id].quiz.length);
    }
  }
  if(isPlainObject(raw.review)){
    for(const qid of Object.keys(raw.review)){
      const item=raw.review[qid];
      if(!questionIndex[qid] || !isPlainObject(item)) continue;
      const ease=Number(item.ease);
      out.review[qid]={
        ease:Number.isFinite(ease)?Math.min(2.8,Math.max(1.3,ease)):2.5,
        interval:clampInt(item.interval,0,365),
        reps:clampInt(item.reps,0,100000),
        lapses:clampInt(item.lapses,0,100000),
        due:parseDayKey(item.due)?item.due:todayKey(),
        seen:clampInt(item.seen,0,1000000),
        correct:clampInt(item.correct,0,1000000)
      };
      if(out.review[qid].correct>out.review[qid].seen) out.review[qid].correct=out.review[qid].seen;
    }
  }
  if(isPlainObject(raw.calibration)){
    const c=raw.calibration;
    out.calibration={
      total:clampInt(c.total,0,1000000),
      sure:clampInt(c.sure,0,1000000),
      sureCorrect:clampInt(c.sureCorrect,0,1000000),
      unsure:clampInt(c.unsure,0,1000000),
      unsureCorrect:clampInt(c.unsureCorrect,0,1000000)
    };
    if(out.calibration.sureCorrect>out.calibration.sure) out.calibration.sureCorrect=out.calibration.sure;
    if(out.calibration.unsureCorrect>out.calibration.unsure) out.calibration.unsureCorrect=out.calibration.unsure;
    if(out.calibration.total<out.calibration.sure+out.calibration.unsure)
      out.calibration.total=out.calibration.sure+out.calibration.unsure;
  }
  if(Array.isArray(raw.certificates)){
    const seenCert=new Set();
    for(const c of raw.certificates.slice(0,100)){
      if(!isPlainObject(c)) continue;
      const id=cleanString(c.id,60);
      if(!id || seenCert.has(id)) continue;
      seenCert.add(id);
      out.certificates.push({
        id,
        module:cleanString(c.module,120)||"Módulo",
        date:parseDayKey(c.date)?c.date:todayKey(),
        hours:clampInt(c.hours,0,1000),
        name:cleanString(c.name,80)||"Aluno(a) do Paco",
        code:cleanString(c.code,40)
      });
    }
  }
  if(Array.isArray(raw.customLessons)){
    for(const c of raw.customLessons.slice(0,100)){
      if(!isPlainObject(c)) continue;
      const title=cleanString(c.title,160).trim();
      const body=cleanString(c.body,8000).trim();
      if(title && body) out.customLessons.push({title,body});
    }
  }
  if(isPlainObject(raw.missions) && parseDayKey(raw.missions.date)){
    out.missions={
      date:raw.missions.date,
      lesson:raw.missions.lesson===true,
      review:raw.missions.review===true,
      lab:raw.missions.lab===true
    };
  }
  if(isPlainObject(raw.dailyCaps) && parseDayKey(raw.dailyCaps.date)){
    out.dailyCaps={
      date:raw.dailyCaps.date,
      lab:clampInt(raw.dailyCaps.lab,0,100000),
      subnet:clampInt(raw.dailyCaps.subnet,0,100000),
      review:clampInt(raw.dailyCaps.review,0,100000)
    };
  }
  return out;
}
function storageGet(key){
  try{ return typeof localStorage!=="undefined" ? localStorage.getItem(key) : null; }catch(e){ return null; }
}
function storageSet(key,value){
  try{
    if(typeof localStorage==="undefined") return false;
    localStorage.setItem(key,value);
    return true;
  }catch(e){ return false; }
}
let state = loadState();
function loadState(){
  const raw=storageGet(STORE_KEY);
  if(!raw) return defaultState();
  try{
    return sanitizeState(JSON.parse(raw));
  }catch(e){
    /* JSON corrompido: guarda o original para recuperação manual antes
       de qualquer save() sobrescrever a chave principal. */
    if(!storageGet(BACKUP_KEY)) storageSet(BACKUP_KEY,raw);
    return defaultState();
  }
}
let saveWarned=false;
let pacoSync=null; /* camada opcional de conta/sincronização (sync.js) */
function save(opts={}){
  const ok=storageSet(STORE_KEY,JSON.stringify(state));
  if(!ok && !saveWarned){
    saveWarned=true;
    if(typeof document!=="undefined") setTimeout(()=>toast("⚠️ Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado). Exporte seu progresso na aba Mais."),0);
  }
  if(ok) saveWarned=false;
  renderCounters();
  /* Salvar local é imediato e nunca espera a rede. A sincronização só
     recebe o aviso e agenda o envio agrupado, se houver conta. */
  if(ok && !opts.fromSync && pacoSync) pacoSync.notifyLocalChange(state);
  return ok;
}
function serializeProgress(){
  return JSON.stringify({
    app:"redes-com-paco", kind:"progresso", version:STATE_VERSION,
    exportedAt:new Date().toISOString(), state:sanitizeState(state)
  },null,2);
}
function parseProgressImport(text){
  const data=JSON.parse(text);
  const raw=isPlainObject(data) && isPlainObject(data.state) ? data.state : data;
  if(!isPlainObject(raw)) throw new Error("formato inválido");
  if(isPlainObject(data) && data.app && data.app!=="redes-com-paco") throw new Error("arquivo de outro app");
  return sanitizeState(raw);
}
function level(){ return Math.floor(state.xp/200)+1; }
function gems(){ return Math.floor(state.xp/10); }
function completedCount(){ return ALL_LESSONS.filter(l=>state.completed[l.id]===true).length; }
function hearts(){ return completedCount(); }
function effectiveStreak(){
  if(!state.lastStudy) return 0;
  if(state.lastStudy===todayKey() || state.lastStudy===addDays(-1)) return state.streak;
  if(state.lastStudy>todayKey()) return state.streak;
  return 0;
}
function touchStreak(){
  const today=todayKey();
  if(state.lastStudy===today) return;
  if(state.lastStudy>today) return;
  const yesterday=addDays(-1);
  state.streak = state.lastStudy===yesterday ? state.streak+1 : 1;
  state.lastStudy=today;
}
function capsToday(){
  const today=todayKey();
  if(state.dailyCaps.date!==today) state.dailyCaps={date:today,lab:0,subnet:0,review:0};
  return state.dailyCaps;
}
/* Concede XP com teto diário por fonte (lab/subnetting/revisão), para
   operações repetidas não farmarem nível. Retorna o XP realmente dado. */
const XP_DAILY_CAPS={lab:10,subnet:25,review:50};
function awardXP(source,amount){
  const caps=capsToday();
  const cap=XP_DAILY_CAPS[source];
  let granted=clampInt(amount,0,100000);
  if(cap!==undefined){
    granted=Math.max(0,Math.min(granted,cap-(caps[source]||0)));
    caps[source]=(caps[source]||0)+granted;
  }
  if(granted>0) state.xp+=granted;
  touchStreak();
  save();
  return granted;
}
function addXP(amount){
  const granted=clampInt(amount,0,100000);
  if(granted>0) state.xp+=granted;
  touchStreak();
  save();
  return granted;
}
function isUnlocked(lesson,completed=state.completed){
  const idx = ALL_LESSONS.findIndex(l=>l.id===lesson.id);
  if(idx<=0) return true;
  return completed[ALL_LESSONS[idx-1].id]===true || completed[lesson.id]===true;
}
function currentLesson(){ return ALL_LESSONS.find(l=>!state.completed[l.id]) || ALL_LESSONS[ALL_LESSONS.length-1]; }
function progressPct(){ return Math.round(100*completedCount()/ALL_LESSONS.length); }
function moduleDone(m){ return m.lessons.every(l=>state.completed[l.id]===true); }

function toast(msg){
  const t=$("#toast");
  t.textContent=msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>t.classList.remove("show"),String(msg).length>90?6500:3400);
}
function confetti(){
  const box=$("#confetti"); const colors=["#58cc02","#1cb0f6","#ffc800","#ff9600","#ce82ff"];
  for(let i=0;i<70;i++){
    const p=document.createElement("i");
    p.style.left=Math.random()*100+"vw";
    p.style.background=colors[i%colors.length];
    p.style.animationDelay=(Math.random()*.5)+"s";
    p.style.transform=`rotate(${Math.random()*360}deg)`;
    box.appendChild(p); setTimeout(()=>p.remove(),3200);
  }
}
function renderCounters(){
  if(typeof document==="undefined") return;
  const streakEl=$("#c-streak"); if(!streakEl) return;
  streakEl.textContent=effectiveStreak();
  $("#c-xp").textContent=gems();
  $("#c-hearts").textContent=hearts();
  const due=dueReviewItems().length;
  const badge=$("#review-badge");
  badge.textContent=due; badge.classList.toggle("hidden",due===0);
  badge.setAttribute("aria-label",due?`${due} revisão(ões) vencida(s)`:"");
}

/* ---------- Navegação (hash, para o botão voltar funcionar) ---------- */
let view="home";
let activeSession=false; /* aula ou revisão em andamento */
let routingFromHash=false;
function setHash(route){
  if(typeof location==="undefined") return;
  const target="#/"+route;
  if(location.hash!==target){
    routingFromHash=true;
    location.hash=target;
    setTimeout(()=>{ routingFromHash=false; },0);
  }
}
function navigate(next,opts={}){
  view=next;
  activeSession=false;
  $$(".nav-btn").forEach(b=>{
    const active=b.dataset.nav===next;
    b.classList.toggle("is-active",active);
    if(active) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
  });
  const views={home:renderHome,learn:renderLearn,review:renderReview,lab:renderLab,tutor:renderTutor,more:renderMore};
  (views[next]||renderHome)();
  if(!opts.keepHash) setHash(next);
  if(!opts.keepScroll){
    $("#app").focus({preventScroll:true});
    window.scrollTo({top:0,behavior:scrollBehavior()});
  }
}
function routeFromHash(){
  const raw=(location.hash||"").replace(/^#\/?/,"");
  const [head,arg]=raw.split("/");
  if(head==="lesson" && arg && lessonById[arg]){ openLesson(arg,{fromHash:true}); return; }
  const views=["home","learn","review","lab","tutor","more"];
  navigate(views.includes(head)?head:"home",{keepHash:true});
}
if(typeof document!=="undefined"){
  document.addEventListener("click",(e)=>{
    if(e.target.closest("#account-avatar-btn")){
      navigate("more");
      requestAnimationFrame(()=>{
        const title=$("#account-title");
        if(title){ title.scrollIntoView({behavior:scrollBehavior(),block:"start"}); title.focus({preventScroll:true}); }
      });
      return;
    }
    const nav=e.target.closest("[data-nav]");
    if(nav){ navigate(nav.dataset.nav); return; }
    const open=e.target.closest("[data-open-lesson]");
    if(open){ openLesson(open.dataset.openLesson); }
  });
  window.addEventListener("hashchange",()=>{ if(!routingFromHash) routeFromHash(); });
  /* Outra aba salvou: recarrega o estado sanitizado sem interromper a
     tela atual (aula/revisão em andamento mantém suas respostas). */
  window.addEventListener("storage",(e)=>{
    if(e.key===AVATAR_KEY){ renderAvatar(); if(view==="more") renderMore(); return; }
    if(pacoSync && window.PacoSync && e.key===window.PacoSync.SYNC_META_KEY){
      pacoSync.handleStorageEvent(e.key);
      if(view==="more" && !["INPUT","TEXTAREA"].includes(document.activeElement?.tagName)) renderMore();
      return;
    }
    if(e.key!==STORE_KEY || !e.newValue) return;
    try{
      state=sanitizeState(JSON.parse(e.newValue));
      renderCounters();
      if(pacoSync) pacoSync.notifyLocalChange(state);
      toast("🔄 Progresso atualizado a partir de outra aba.");
    }catch(err){ /* valor inválido de outra aba: mantém o estado atual */ }
  });
}

/* ---------- Início ---------- */
let deferredInstall=null;
if(typeof window!=="undefined") window.addEventListener("beforeinstallprompt",(e)=>{
  e.preventDefault(); deferredInstall=e;
  $("#install-top").classList.remove("hidden");
  if(view==="home") renderHome();
});
if(typeof window!=="undefined") window.addEventListener("appinstalled",()=>{
  deferredInstall=null;
  const top=$("#install-top"); if(top) top.classList.add("hidden");
  toast("🎉 Paco instalado! Abra pelo ícone na tela inicial.");
  if(view==="home") renderHome();
});

function missionsToday(){
  const today=todayKey();
  if(state.missions.date!==today){
    state.missions={date:today,lesson:false,review:false,lab:false};
    save();
  }
  return state.missions;
}
function missionRow(done,label,xp){
  return `<p class="mission-row"><span class="mission-check${done?" done":""}" aria-hidden="true">${done?icon('check'):""}</span> ${esc(label)} <span class="muted mission-xp">${xp} XP</span></p>
  <div class="progress" aria-hidden="true"><i style="width:${done?100:0}%"></i></div>`;
}
function renderHome(){
  const cur=currentLesson();
  const due=dueReviewItems().length;
  const m=missionsToday();
  const installed = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const canInstall = !!deferredInstall || /android|iphone|ipad|ipod/i.test(navigator.userAgent||"");
  $("#app").innerHTML=`
  <h1 class="sr-only">Início do Redes com Paco</h1>
  <section class="hero">
    <div class="paco" data-paco="happy" aria-hidden="true"></div>
    <div class="speech">${state.name?`Oi, ${esc(state.name)}!`:"Oi! Eu sou o Paco!"}<br>
    <span class="muted" style="font-size:.95rem">Vamos aprender redes um pacotinho de cada vez?</span></div>
  </section>
  ${installed?`<div class="card" style="margin-bottom:1rem"><b>Você está usando o app instalado.</b> Ele abre em tela cheia e funciona offline após a primeira visita.</div>`:""}
  <div class="grid">
    <article class="card">
      <h2>Nível ${level()} · ${state.xp} XP</h2>
      <div class="progress" role="progressbar" aria-valuenow="${progressPct()}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso geral"><i style="width:${progressPct()}%"></i></div>
      <p class="muted">${progressPct()}% da trilha · ${hearts()} de ${ALL_LESSONS.length} aulas concluídas · ${icon('flame')} ${effectiveStreak()} dia(s) de sequência</p>
      <button type="button" class="btn" data-open-lesson="${cur.id}">Continuar: ${esc(cur.title)}</button>
    </article>
    <article class="card">
      <h2>${icon('review')} Revisão de hoje</h2>
      <p>${due?`Você tem <b>${due} questão(ões)</b> esperando na fila do Paco.`:"Nenhuma revisão vencida agora. Faça uma aula e eu guardo as questões para o dia certo."}</p>
      <button type="button" class="btn btn-blue" data-nav="review">Abrir revisão</button>
    </article>
    <article class="card">
      <h2>${icon('target')} Missões diárias</h2>
      ${missionRow(m.lesson,"Concluir uma aula",30)}
      ${missionRow(m.review,"Fazer uma revisão",5)}
      ${missionRow(m.lab,"Testar um ping no laboratório",10)}
    </article>
    ${state.installDismissed||installed||!canInstall?"":`<article class="card">
      <h2>${icon('phone')} Leve o Paco no bolso: instale o app!</h2>
      <p class="muted">Android/Chrome: menu ⋮ → <b>Instalar app</b>.<br>iPhone/Safari: Compartilhar → <b>Adicionar à Tela de Início</b>.</p>
      <p>
        <button class="btn btn-orange" id="install-card" type="button">Instalar</button>
        <button class="btn btn-ghost" id="install-dismiss" type="button">Agora não</button>
      </p>
    </article>`}
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>${icon('map')} Sua trilha</h2>
    <div class="stat-row">
      ${MODULES.map(mod=>`<div class="stat"><b>${moduleDone(mod)?icon("crown"):mod.lessons.filter(l=>state.completed[l.id]).length+"/"+mod.lessons.length}</b><small>${esc(mod.title)}</small></div>`).join("")}
    </div>
    <p><button type="button" class="btn btn-blue" data-nav="learn">Ver caminho completo</button></p>
  </section>`;
  paintPacos();
  const installBtn=$("#install-card");
  if(installBtn) installBtn.onclick=promptInstall;
  const dismiss=$("#install-dismiss");
  if(dismiss) dismiss.onclick=()=>{ state.installDismissed=true; save(); renderHome(); };
  renderCounters();
}
async function promptInstall(){
  if(deferredInstall){
    deferredInstall.prompt();
    const choice=await deferredInstall.userChoice.catch(()=>null);
    if(choice && choice.outcome==="accepted") toast("Instalando o Paco…");
    deferredInstall=null;
    $("#install-top").classList.add("hidden");
  }else{
    toast("No Android: menu ⋮ → Instalar app. No iPhone/Safari: Compartilhar → Adicionar à Tela de Início.");
  }
}
if(typeof document!=="undefined") $("#install-top").addEventListener("click",promptInstall);

/* ---------- Trilha ---------- */
/* Fundo do cabeçalho da unidade: mesmo matiz, tom escuro o bastante
   para texto branco passar no contraste AA. O nó mantém a cor viva. */
const UNIT_DARK={"#58cc02":"#2e7d00","#1cb0f6":"#0b6fa4","#ff9600":"#9a5b00","#ce82ff":"#7b2dbe","#ff4b4b":"#c62828","#00b8a9":"#00796b","#f59e0b":"#92580a","#7c3aed":"#6d28d9","#0891b2":"#0e7490","#db2777":"#be185d"};
function unitColor(mod){ return UNIT_DARK[mod.color]||mod.color; }
function renderLearn(){
  const cur=currentLesson();
  $("#app").innerHTML=`
  <h1 class="sr-only">Trilha de aprendizagem</h1>
  <section class="hero"><div class="paco small" data-paco="happy" aria-hidden="true"></div>
    <div class="speech">Siga o caminho, um nó de cada vez. O nó azul destacado é onde você está!</div>
  </section>
  ${ccnaMapHTML()}
  ${MODULES.map((mod,mi)=>`
    <section aria-label="Módulo ${mi+1}: ${esc(mod.title)}">
      <div class="unit" style="background:${unitColor(mod)}">
        <h2>Unidade ${mi+1} · ${esc(mod.title)}</h2><p>${esc(mod.desc)}</p>
        ${(()=>{const mm=moduleMastery(mod);return mm.pct>0?`<p class="unit-mastery">Domínio: ${mm.pct}% · ${esc(mm.label)} (${mm.lessonsDone}/${mm.lessonsTotal} aulas · ${mm.consolidated}/${mm.questionsTotal} questões consolidadas)</p><div class="progress unit-progress" role="progressbar" aria-valuenow="${mm.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Domínio da unidade ${mi+1}"><i style="width:${mm.pct}%"></i></div>`:"";})()}
      </div>
      <div class="path">
      ${mod.lessons.map(l=>{
        const done=!!state.completed[l.id];
        const unlocked=isUnlocked(l);
        const isCur=l.id===cur.id && !done;
        return `<div class="node-wrap">
          ${isCur?'<span class="start-bubble">COMEÇAR</span>':""}
          <button type="button" class="node ${done?"done":unlocked?"":"locked"} ${isCur?"current":""}"
            style="background:${done?mod.color:isCur?"#1cb0f6":mod.color}"
            data-open-lesson="${l.id}" ${unlocked?"":'aria-disabled="true"'}
            aria-label="${esc(l.title)}${done?`, concluída, melhor quiz ${state.quizBest[l.id]||0} de ${l.quiz.length}`:unlocked?"":", bloqueada"}">
            ${done?`<span class="crown" aria-hidden="true">${icon("crown")}</span>✓`:unlocked?esc(l.icon):icon("lock")}
          </button>
          <span class="node-label">${esc(l.title)}${done?`<br><small class="muted">Quiz ${state.quizBest[l.id]||0}/${l.quiz.length}</small>`:""}</span>
        </div>`;
      }).join("")}
      </div>
    </section>`).join("")}`;
  paintPacos(); renderCounters();
  const currentNode=$(".node.current");
  if(currentNode) setTimeout(()=>currentNode.scrollIntoView({block:"center",behavior:scrollBehavior()}),60);
}


/* ---------- Cenas animadas do Paco (protótipo) ----------
   Registro reutilizável por id de aula. Cada cena: nós (dispositivos)
   e passos com narração; o Paco-pacote viaja entre os nós. */
const PACO_SCENES={
  m1l1:{
    title:"A viagem de um pacote",
    nodes:[
      {id:"phone",label:"Seu celular",emoji:"📱",x:90,y:150},
      {id:"router",label:"Roteador",emoji:"📡",x:270,y:80},
      {id:"internet",label:"Internet",emoji:"🌐",x:450,y:150},
      {id:"server",label:"Servidor",emoji:"🖥️",x:580,y:70}
    ],
    steps:[
      {at:"phone",dur:4200,text:"Você toca numa foto no celular. Ela não viaja inteira: é fatiada em pacotinhos — eu sou um deles!"},
      {from:"phone",to:"router",dur:4200,text:"Pelo Wi-Fi, eu saio do celular e chego ao roteador da sua casa, a porta de saída da rede local."},
      {from:"router",to:"internet",dur:4200,text:"O roteador me encaminha para a internet, seguindo as regras do acordo chamado protocolo."},
      {from:"internet",to:"server",dur:4200,text:"Atravesso a internet e chego ao servidor, onde a foto que você pediu está guardada."},
      {from:"server",to:"internet",dur:4200,text:"O servidor responde: agora eu volto carregando um pedaço da foto, com endereço e número de ordem."},
      {from:"internet",to:"router",dur:4200,text:"Na volta, posso até seguir por outro caminho — se um trecho cair, desvio por outra rota."},
      {from:"router",to:"phone",dur:4200,text:"Chego de volta ao celular, que remonta todos os pacotinhos na ordem certa. Isso é uma rede: aparelhos conversando por mensagens! 🎉"}
    ]
  },
  m4l1:{
    title:"O aperto de mão do TCP",
    nodes:[
      {id:"client",label:"Seu aparelho",emoji:"💻",x:110,y:150},
      {id:"internet",label:"Internet",emoji:"🌐",x:335,y:70},
      {id:"server",label:"Servidor",emoji:"🖥️",x:560,y:150}
    ],
    steps:[
      {at:"client",dur:4200,text:"Antes de baixar qualquer dado, o TCP faz um aperto de mão em 3 passos. Eu levo o primeiro: o SYN."},
      {from:"client",to:"server",dur:4400,text:"Passo 1 — SYN: “oi, quero conversar! Minha numeração começa em 100”. O SYN sincroniza os números de sequência."},
      {from:"server",to:"client",dur:4400,text:"Passo 2 — SYN-ACK: o servidor responde “recebi o 100, espero o 101. E a minha numeração começa em 300”."},
      {from:"client",to:"server",dur:4400,text:"Passo 3 — ACK: “recebi o seu 300, espero o 301”. Agora os dois lados sabem que o outro ouve e responde."},
      {at:"server",dur:4200,text:"São 3 passos porque cada lado precisa confirmar duas coisas: que consegue enviar e que consegue receber."},
      {from:"server",to:"client",dur:4200,text:"Conexão aberta! Daqui pra frente, cada pedaço vai numerado e confirmado — se um sumir, é reenviado. Isso é o TCP confiável. 🤝"}
    ]
  },
  m4l2:[
    {
      title:"DNS: a agenda de contatos",
      nodes:[
        {id:"phone",label:"Celular",emoji:"📱",x:75,y:150},
        {id:"recursive",label:"Recursivo",emoji:"📒",x:205,y:70},
        {id:"root",label:"Raiz",emoji:"🌳",x:335,y:150},
        {id:"tld",label:"TLD .com",emoji:"🏷️",x:465,y:70},
        {id:"auth",label:"Autoritativo",emoji:"🎯",x:595,y:150}
      ],
      steps:[
        {from:"phone",to:"recursive",dur:4400,text:"Você digita exemplo.com. O cache do celular não tem o número, então a pergunta vai ao servidor recursivo: “qual o IP?”"},
        {from:"recursive",to:"root",dur:4200,text:"O recursivo pergunta à raiz, o topo da hierarquia. Ela não sabe o IP, mas aponta quem cuida dos nomes .com."},
        {from:"root",to:"recursive",dur:4000,text:"A raiz devolve a indicação: “pergunte ao servidor TLD do .com”. O recursivo é quem faz a próxima pergunta."},
        {from:"recursive",to:"tld",dur:4200,text:"O TLD também não tem o IP final: ele indica o servidor autoritativo, o dono oficial da resposta de exemplo.com."},
        {from:"tld",to:"recursive",dur:4000,text:"Mais uma indicação de volta ao recursivo. Cada nível da agenda só conhece o nível seguinte — ninguém guarda tudo."},
        {from:"recursive",to:"auth",dur:4200,text:"Agora sim: o autoritativo responde o endereço, por exemplo 93.184.215.14. É a fonte oficial daquele nome."},
        {from:"auth",to:"recursive",dur:4200,text:"A resposta volta ao recursivo, que guarda uma cópia em cache para responder mais rápido da próxima vez."},
        {from:"recursive",to:"phone",dur:4400,text:"O celular recebe o IP e finalmente conecta no servidor certo. Nome virou número: é o DNS trabalhando! 📒"}
      ]
    },
    {
      title:"DHCP: a recepção do hotel",
      nodes:[
        {id:"phone",label:"Aparelho novo",emoji:"📱",x:110,y:150},
        {id:"lan",label:"Rede local",emoji:"📣",x:335,y:70},
        {id:"dhcp",label:"Servidor DHCP",emoji:"🏨",x:560,y:150}
      ],
      steps:[
        {at:"phone",dur:4200,text:"Você entra no Wi-Fi de um lugar novo. Seu aparelho ainda não tem IP: é um hóspede sem quarto na recepção."},
        {from:"phone",to:"lan",dur:4400,text:"Passo 1 — Discover: ele grita para a rede inteira (broadcast): “alguém aí pode me dar um endereço?”"},
        {from:"lan",to:"dhcp",dur:4000,text:"O grito chega a todos, inclusive ao servidor DHCP, a recepção que controla os endereços livres."},
        {from:"dhcp",to:"phone",dur:4400,text:"Passo 2 — Offer: a recepção oferece um quarto: “o IP 192.168.1.50 está livre, quer?”"},
        {from:"phone",to:"dhcp",dur:4200,text:"Passo 3 — Request: seu aparelho aceita em voz alta, para as outras recepções saberem: “quero esse mesmo!”"},
        {from:"dhcp",to:"phone",dur:4400,text:"Passo 4 — Ack: confirmado! Junto vêm máscara, gateway e DNS, com prazo de validade: o famoso DORA."},
        {at:"phone",dur:4200,text:"Pronto: com IP, gateway e DNS, o aparelho navega sem você configurar nada na mão. 🏨"}
      ]
    }
  ],
  m6l2:{
    title:"Saltando de roteador em roteador",
    nodes:[
      {id:"origin",label:"Origem",emoji:"💻",x:70,y:150},
      {id:"r1",label:"Roteador 1",emoji:"📡",x:205,y:70},
      {id:"r2",label:"Roteador 2",emoji:"📡",x:340,y:150},
      {id:"r3",label:"Roteador 3",emoji:"📡",x:475,y:70},
      {id:"dest",label:"Destino",emoji:"🖥️",x:600,y:150}
    ],
    steps:[
      {at:"origin",dur:4200,text:"Meu destino está em outra rede, longe daqui. Nenhum roteador conhece o caminho inteiro — cada um só sabe o próximo salto."},
      {from:"origin",to:"r1",dur:4200,text:"Saio pelo gateway, o Roteador 1, a porta de saída da minha rede local."},
      {from:"r1",to:"r2",dur:4400,text:"Ele consulta a tabela de rotas: “para essa rede, próximo salto é o Roteador 2”. E desconta 1 do meu TTL, meu prazo de vida."},
      {at:"r2",dur:4400,text:"Se um link cair, o roteamento dinâmico (OSPF) recalcula o caminho sozinho; rota estática, só ajustando na mão."},
      {from:"r2",to:"r3",dur:4200,text:"O Roteador 2 consulta a tabela dele e me passa adiante. Salto a salto, sem mapa completo, eu avanço."},
      {from:"r3",to:"dest",dur:4200,text:"O Roteador 3 reconhece: “essa rede é a minha!” e me entrega ao destino. Cheguei! 🎉"},
      {from:"dest",to:"origin",dur:4400,text:"A resposta faz o caminho de volta — e pode até vir por outra rota. Roteamento é isso: decisões locais, salto a salto."}
    ]
  }
};
let sceneCleanups=[];
function sceneHTML(scene){
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodeById={}; scene.nodes.forEach(n=>nodeById[n.id]=n);
  const links=[];
  for(let i=0;i<scene.nodes.length-1;i++){
    const A=scene.nodes[i],B=scene.nodes[i+1];
    links.push(`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" class="scene-link"/>`);
  }
  const nodes=scene.nodes.map(n=>`
    <g class="scene-node" data-node="${n.id}">
      <circle cx="${n.x}" cy="${n.y}" r="34"/>
      <text x="${n.x}" y="${n.y+2}" class="scene-emoji" text-anchor="middle" dominant-baseline="middle">${n.emoji}</text>
      <text x="${n.x}" y="${n.y+52}" class="scene-label" text-anchor="middle">${esc(n.label)}</text>
    </g>`).join("");
  const first=nodeById[scene.steps[0].at||scene.steps[0].from];
  if(reduced){
    return `<div class="scene" data-scene>
      <svg viewBox="0 0 670 240" class="scene-svg" role="img" aria-label="${esc(scene.title)}: ${scene.nodes.map(n=>esc(n.label)).join(", ")}">
        ${links.join("")}${nodes}
        <g class="scene-paco" transform="translate(${first.x-16},${first.y-52})"><rect width="32" height="32" rx="9"/><circle cx="11" cy="14" r="2.6"/><circle cx="21" cy="14" r="2.6"/><path d="M10 22q6 5 12 0"/></g>
      </svg>
      <ol class="scene-steps-list">${scene.steps.map(s=>`<li>${esc(s.text)}</li>`).join("")}</ol>
    </div>`;
  }
  return `<div class="scene" data-scene>
    <svg viewBox="0 0 670 240" class="scene-svg" role="img" aria-label="Animação: ${esc(scene.title)}">
      ${links.join("")}${nodes}
      <g class="scene-paco" data-scene-paco transform="translate(${first.x-16},${first.y-52})"><rect width="32" height="32" rx="9"/><circle cx="11" cy="14" r="2.6"/><circle cx="21" cy="14" r="2.6"/><path d="M10 22q6 5 12 0"/></g>
    </svg>
    <p class="scene-caption" data-scene-caption aria-live="polite"></p>
    <div class="scene-controls">
      <button type="button" class="btn btn-small" data-scene-play aria-label="Pausar animação">⏸ Pausar</button>
      <button type="button" class="btn btn-small btn-ghost" data-scene-replay aria-label="Repetir animação do início">↺ Repetir</button>
      <span class="scene-dots" data-scene-dots aria-hidden="true">${scene.steps.map(()=>'<i></i>').join("")}</span>
    </div>
    <div class="progress scene-progress" role="progressbar" aria-label="Progresso da animação" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-scene-progress><i style="width:0%"></i></div>
  </div>`;
}
function initScene(scene,root,opts={}){
  if(!root||!root.querySelector("[data-scene-paco]")) return;
  const paco=root.querySelector("[data-scene-paco]");
  const caption=root.querySelector("[data-scene-caption]");
  const playBtn=root.querySelector("[data-scene-play]");
  const replayBtn=root.querySelector("[data-scene-replay]");
  const bar=root.querySelector("[data-scene-progress]");
  const barFill=bar.querySelector("i");
  const dots=[...root.querySelectorAll("[data-scene-dots] i")];
  const nodeEls={}; root.querySelectorAll(".scene-node").forEach(el=>nodeEls[el.dataset.node]=el);
  const nodeById={}; scene.nodes.forEach(n=>nodeById[n.id]=n);
  const total=scene.steps.reduce((s,x)=>s+x.dur,0);
  let idx=0,elapsedInStep=0,playing=true,raf=null,lastTs=null,done=false;
  function place(x,y){ paco.setAttribute("transform",`translate(${x-16},${y-52})`); }
  function showStep(i){
    const s=scene.steps[i];
    caption.textContent=s.text;
    dots.forEach((d,j)=>d.classList.toggle("on",j<=i));
    Object.entries(nodeEls).forEach(([id,el])=>el.classList.toggle("active",id===(s.to||s.at)));
    if(s.at){ const n=nodeById[s.at]; place(n.x,n.y); }
  }
  function frame(ts){
    if(!playing) return;
    if(lastTs===null) lastTs=ts;
    elapsedInStep+=ts-lastTs; lastTs=ts;
    const s=scene.steps[idx];
    const t=Math.min(1,elapsedInStep/s.dur);
    if(s.from&&s.to){
      const A=nodeById[s.from],B=nodeById[s.to];
      const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      place(A.x+(B.x-A.x)*e, A.y+(B.y-A.y)*e - Math.sin(e*Math.PI)*26);
    }
    const doneMs=scene.steps.slice(0,idx).reduce((sum,x)=>sum+x.dur,0)+elapsedInStep;
    const pct=Math.min(100,Math.round(100*doneMs/total));
    barFill.style.width=pct+"%"; bar.setAttribute("aria-valuenow",pct);
    if(t>=1){
      if(idx<scene.steps.length-1){ idx++; elapsedInStep=0; showStep(idx); }
      else { finish(); return; }
    }
    raf=requestAnimationFrame(frame);
  }
  function finish(){
    playing=false; done=true; lastTs=null;
    playBtn.textContent="▶ Assistir de novo"; playBtn.setAttribute("aria-label","Assistir animação de novo");
    barFill.style.width="100%"; bar.setAttribute("aria-valuenow",100);
  }
  function start(){ playing=true; lastTs=null; playBtn.textContent="⏸ Pausar"; playBtn.setAttribute("aria-label","Pausar animação"); raf=requestAnimationFrame(frame); }
  function restart(){ idx=0; elapsedInStep=0; done=false; showStep(0); if(raf)cancelAnimationFrame(raf); start(); }
  playBtn.onclick=()=>{
    if(done){ restart(); return; }
    if(playing){ playing=false; lastTs=null; if(raf)cancelAnimationFrame(raf); playBtn.textContent="▶ Continuar"; playBtn.setAttribute("aria-label","Continuar animação"); }
    else start();
  };
  replayBtn.onclick=restart;
  showStep(0);
  if(opts.autoplay===false){
    playing=false;
    playBtn.textContent="▶ Assistir"; playBtn.setAttribute("aria-label","Assistir animação");
  } else start();
  sceneCleanups.push(()=>{ playing=false; if(raf)cancelAnimationFrame(raf); });
}

/* ---------- Aula + Quiz ---------- */
const STEPS=["Analogia","Teoria","Visualizar","Exemplo","Aprofundando","Na prática","Resumo","Quiz"];
function openLesson(id,opts={}){
  const lesson=lessonById[id];
  if(!lesson) return;
  if(!isUnlocked(lesson)){ toast("🔒 Conclua a aula anterior para desbloquear esta."); if(opts.fromHash) navigate("learn"); return; }
  view="learn";
  activeSession=true;
  $$(".nav-btn").forEach(b=>{
    const active=b.dataset.nav==="learn";
    b.classList.toggle("is-active",active);
    if(active) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
  });
  if(!opts.fromHash) setHash("lesson/"+lesson.id);
  let step=0;
  const answers=new Array(lesson.quiz.length).fill(null);
  /* Opções embaralhadas na exibição; answers guarda o índice original. */
  const optionOrder=lesson.quiz.map(q=>shuffled(q.options.map((_,i)=>i)));
  let checked=false;
  let reviewScheduled=false;
  let checkpointAnswer=null;
  const checkpointOrder=CHECKPOINTS[lesson.id]?shuffled(CHECKPOINTS[lesson.id].options.map((_,i)=>i)):[];
  let recallText="";
  let recallRevealed=false;
  const recallChecked=new Set();

  function draw(){
    sceneCleanups.forEach(fn=>fn()); sceneCleanups=[];
    const pct=Math.round(100*step/(STEPS.length-1));
    let body="";
    if(step===0) body=`<div class="hero"><div class="paco" data-paco="happy"></div><div class="speech">${esc(lesson.analogy)}</div></div>`;
    if(step===1){
      const cp=CHECKPOINTS[lesson.id];
      body=`<article class="card step"><h2>${icon('book')} Teoria simples</h2>${String(lesson.theory).split(/\n\n+/).map(par=>`<p class="lesson-text">${esc(par)}</p>`).join("")}</article>`
      +(cp?`<article class="card step checkpoint" style="margin-top:1rem"><h3>🧠 Pause e lembre</h3>
        <p class="muted">Antes de seguir, tente recuperar da memória — errar aqui também ensina, e não vale nota.</p>
        <p><b>${esc(cp.q)}</b></p>
        <div role="group" aria-label="Opções do checkpoint">
        ${checkpointOrder.map((oi)=>{
          let cls="option";
          if(checkpointAnswer===oi) cls+=" selected";
          if(checkpointAnswer!==null && oi===cp.answer) cls+=" correct";
          if(checkpointAnswer===oi && oi!==cp.answer) cls+=" wrong";
          return `<button type="button" class="${cls}" data-checkpoint="${oi}" aria-pressed="${checkpointAnswer===oi}">${esc(cp.options[oi])}</button>`;
        }).join("")}
        </div>
        ${checkpointAnswer!==null?`<div class="feedback ${checkpointAnswer===cp.answer?"good":"bad"}" aria-live="polite">${checkpointAnswer===cp.answer?"🎉 Isso aí!":"💡 Quase!"} ${esc(cp.explain)}</div>`:""}
      </article>`:"");
    }
    if(step===2){
      const scene=PACO_SCENES[lesson.id];
      const scenes=Array.isArray(scene)?scene:(scene?[scene]:[]);
      body=scenes.length?scenes.map(sc=>`<article class="card step" style="margin-bottom:1rem"><h2>${icon('eye')} Visualizar — ${esc(sc.title)}</h2>${sceneHTML(sc)}</article>`).join("")
      :`<article class="card step"><h2>${icon('eye')} Visualizar</h2>
      <div class="diagram">${lesson.visual.map((v,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<span class="box">${esc(v)}</span>`).join("")}</div>
      <p class="muted">Imagine eu, o pacotinho, atravessando cada etapa dessa imagem.</p></article>`;
    }
    if(step===3) body=`<article class="card step"><h2>${icon('globe')} Exemplo do mundo real</h2><p class="lesson-text">${esc(lesson.example)}</p></article>`;
    if(step===4) body=`<section class="step"><h2>${icon('search')} Aprofundando</h2>
      <div class="deep-grid">${(lesson.deep||[]).map(([t,d])=>`<article class="card deep-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div></section>`;
    if(step===5) body=`<section class="step"><h2>${icon('wrench')} Erro comum e prática</h2>
      <article class="card mistake-card"><h3>⚠️ Erro comum</h3><p class="lesson-text">${esc(lesson.mistake||"")}</p></article>
      <article class="card practice-card"><h3>🎯 Na prática</h3><p class="lesson-text">${esc(lesson.practice||"")}</p></article></section>`;
    if(step===6) body=`<article class="card step analogy"><h2>${icon('sparkles')} Resumo do Paco</h2>
      ${recallRevealed
        ? `${recallText.trim()?`<h3>O que você escreveu</h3><blockquote class="recall-mine">${esc(recallText.trim())}</blockquote>`:""}
           <h3>Agora compare com o resumo</h3>
           <p class="lesson-text"><b>${esc(lesson.summary)}</b></p>
           <h3>Confira o que você lembrou</h3>
           <ul class="recall-check">${(lesson.deep||[]).map(([t],i)=>`<li><label><input type="checkbox" data-recall-check="${i}" ${recallChecked.has(i)?"checked":""}> ${esc(t)}</label></li>`).join("")}</ul>
           <p class="muted">Marcou poucos? Normal: o que faltou é exatamente o que a Revisão vai trazer de volta nos próximos dias.</p>`
        : `<p class="lesson-text">Antes de ver o resumo, <b>explique com suas palavras</b> o que você aprendeu nesta aula. Escrever de memória fixa muito mais do que reler.</p>
           <label class="sr-only" for="recall-text">Sua explicação com suas palavras</label>
           <textarea id="recall-text" class="recall-box" rows="4" maxlength="600" placeholder="Ex.: eu entendi que…">${esc(recallText)}</textarea>
           <p><button type="button" class="btn btn-blue" id="recall-reveal">Revelar o resumo e conferir</button></p>`}
      </article>`;
    if(step===7){
      body=`<section class="step"><h2>${icon('target')} Quiz da aula</h2>
      ${lesson.quiz.map((q,qi)=>`
        <article class="card" style="margin-bottom:1rem">
          <h3>${qi+1}. ${esc(q.q)}</h3>
          <div role="group" aria-label="Opções da questão ${qi+1}">
          ${optionOrder[qi].map((oi)=>{
            const opt=q.options[oi];
            let cls="option";
            if(answers[qi]===oi) cls+=" selected";
            if(checked && oi===q.answer) cls+=" correct";
            if(checked && answers[qi]===oi && oi!==q.answer) cls+=" wrong";
            return `<button type="button" class="${cls}" data-answer="${qi}:${oi}" aria-pressed="${answers[qi]===oi}" ${checked?"disabled":""}>${esc(opt)}</button>`;
          }).join("")}
          </div>
          ${checked?`<div class="feedback ${answers[qi]===q.answer?"good":"bad"}" aria-live="polite">
            ${answers[qi]===q.answer
              ? `🎉 Isso aí! ${esc(q.explain)}`
              : `💡 Você escolheu “${esc(q.options[answers[qi]])}”. O certo é “${esc(q.options[q.answer])}”: ${esc(q.explain)}`}
          </div>`:""}
        </article>`).join("")}
      ${checked?`<div class="hero"><div class="paco small" data-paco="${answers.every((a,i)=>a===lesson.quiz[i].answer)?"celebrate":"think"}" aria-hidden="true"></div>
        <div class="speech">${answers.every((a,i)=>a===lesson.quiz[i].answer)?"Perfeito! Você mandou bem demais!":answers.filter((a,i)=>a===lesson.quiz[i].answer).length>=2?"Muito bem! O que você errou volta hoje na Revisão, para fixar.":"Quase lá! Para concluir a aula, acerte pelo menos 2 de 3. Reveja as explicações e tente de novo — as erradas já entraram na Revisão de hoje."}</div></div>`:""}
      </section>`;
    }
    $("#app").innerHTML=`
      <div class="lesson-head">
        <button type="button" class="icon-btn" data-nav="learn" aria-label="Voltar para a trilha">✕</button>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso da aula"><i style="width:${pct}%"></i></div>
        <span class="pill">+30 XP</span>
      </div>
      <h1>${esc(lesson.icon)} ${esc(lesson.title)}</h1>
      <p class="muted">${esc(lesson.moduleTitle)}</p>
      <div class="pills">${STEPS.map((s,i)=>`<span class="pill ${i===step?"on":""}">${esc(s)}</span>`).join("")}</div>
      ${body}
      <p style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:1.2rem">
        ${step>0&&!checked?'<button class="btn btn-ghost" id="lesson-back" type="button">Voltar</button>':""}
        ${step<STEPS.length-1?'<button class="btn" id="lesson-next" type="button">Continuar</button>':""}
        ${step===STEPS.length-1&&!checked?'<button class="btn" id="quiz-check" type="button">Corrigir quiz</button>':""}
        ${checked?'<button class="btn" id="lesson-finish" type="button">Concluir aula</button><button class="btn btn-ghost" id="quiz-retry" type="button">Refazer quiz</button>':""}
      </p>`;
    paintPacos();
    if(step===2&&PACO_SCENES[lesson.id]){
      const scenes=Array.isArray(PACO_SCENES[lesson.id])?PACO_SCENES[lesson.id]:[PACO_SCENES[lesson.id]];
      /* Só a primeira cena toca sozinha; as demais esperam o play,
         para duas animações não competirem na mesma tela. */
      $$("[data-scene]").forEach((root,i)=>{ if(scenes[i]) initScene(scenes[i],root,{autoplay:i===0}); });
    }
    $$("[data-answer]").forEach(btn=>btn.onclick=()=>{
      const [qi,oi]=btn.dataset.answer.split(":").map(Number);
      answers[qi]=oi; draw();
      const again=$(`[data-answer="${qi}:${oi}"]`);
      if(again) again.focus({preventScroll:true});
    });
    $$("[data-checkpoint]").forEach(btn=>btn.onclick=()=>{
      checkpointAnswer=Number(btn.dataset.checkpoint); draw();
      const again=$(`[data-checkpoint="${checkpointAnswer}"]`);
      if(again) again.focus({preventScroll:true});
    });
    const recallBox=$("#recall-text");
    if(recallBox) recallBox.oninput=()=>{ recallText=recallBox.value; };
    const recallBtn=$("#recall-reveal");
    if(recallBtn) recallBtn.onclick=()=>{ recallRevealed=true; draw(); };
    $$("[data-recall-check]").forEach(box=>box.onchange=()=>{
      const i=Number(box.dataset.recallCheck);
      if(box.checked) recallChecked.add(i); else recallChecked.delete(i);
    });
    const focusStep=()=>{ const h=$("#app h1, #app h2"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); } };
    const back=$("#lesson-back"); if(back) back.onclick=()=>{step--;draw();focusStep();};
    const next=$("#lesson-next"); if(next) next.onclick=()=>{step++;draw();window.scrollTo({top:0,behavior:scrollBehavior()});focusStep();};
    const check=$("#quiz-check");
    if(check) check.onclick=()=>{
      if(answers.some(a=>a===null)){ toast("Responda todas as questões antes de corrigir."); return; }
      checked=true;
      if(!reviewScheduled){
        reviewScheduled=true;
        lesson.quiz.forEach((q,i)=>scheduleReview(`${lesson.id}:${i}`,answers[i]===q.answer,true));
      }
      draw();
      const fb=$(".feedback");
      if(fb) fb.scrollIntoView({block:"center",behavior:scrollBehavior()});
    };
    const retry=$("#quiz-retry");
    if(retry) retry.onclick=()=>{
      answers.fill(null); checked=false; draw(); focusStep();
    };
    const finish=$("#lesson-finish");
    if(finish) finish.onclick=()=>{
      const score=answers.filter((a,i)=>a===lesson.quiz[i].answer).length;
      const first=!state.completed[lesson.id];
      state.quizBest[lesson.id]=Math.max(state.quizBest[lesson.id]||0,score);
      if(first && score<2){
        save();
        toast("Para concluir, acerte pelo menos 2 de 3. Você consegue!");
        return;
      }
      state.completed[lesson.id]=true;
      ensureReviewSeed();
      if(first){ missionsToday().lesson=true; addXP(30); } else save();
      maybeCertificate(lesson);
      confetti();
      toast(first?`🎉 Aula concluída! +30 XP`:"Aula revisitada. Muito bem!");
      navigate("learn");
    };
  }
  draw();
  window.scrollTo(0,0);
}


/* ---------- Didática: intercalação, calibração e domínio ---------- */
/* Intercala a fila de revisão misturando aulas/módulos: em vez de revisar
   um tema inteiro em bloco (previsível), o aluno precisa discriminar
   conceitos diferentes a cada questão. Mantém a prioridade de entrada
   (mais lapsos primeiro) como ordem dentro de cada aula. */
function interleaveReviewQueue(qids){
  const byLesson=new Map();
  for(const qid of qids){
    const lessonId=(questionIndex[qid]||{}).lessonId||qid;
    if(!byLesson.has(lessonId)) byLesson.set(lessonId,[]);
    byLesson.get(lessonId).push(qid);
  }
  const groups=[...byLesson.values()];
  const out=[];
  let lastLesson=null;
  while(groups.some(g=>g.length)){
    /* Escolhe o grupo com mais itens restantes que não seja o da questão
       anterior; se só restar ele, aceita repetir (não há alternativa). */
    let best=null;
    for(const g of groups){
      if(!g.length) continue;
      const lessonId=(questionIndex[g[0]]||{}).lessonId;
      if(lessonId===lastLesson) continue;
      if(!best || g.length>best.length) best=g;
    }
    if(!best) best=groups.find(g=>g.length);
    const qid=best.shift();
    out.push(qid);
    lastLesson=(questionIndex[qid]||{}).lessonId;
  }
  return out;
}
/* Registra a confiança declarada antes de corrigir (metacognição):
   "sure" = tenho certeza; "unsure" = chutei/acho que sei. */
function recordCalibration(confidence,correct){
  if(confidence!=="sure" && confidence!=="unsure") return state.calibration;
  const c=state.calibration;
  c.total++;
  if(confidence==="sure"){ c.sure++; if(correct) c.sureCorrect++; }
  else { c.unsure++; if(correct) c.unsureCorrect++; }
  save();
  return c;
}
function calibrationSummary(cal=state.calibration){
  const pct=(a,b)=>b?Math.round(100*a/b):null;
  return {
    total:cal.total||0,
    surePct:pct(cal.sureCorrect||0,cal.sure||0),
    unsurePct:pct(cal.unsureCorrect||0,cal.unsure||0)
  };
}
/* Domínio de um módulo: mistura aulas concluídas com questões já
   consolidadas na revisão (intervalo >= 14 dias). É um termômetro de
   consolidação, não uma trava: avançar continua permitido. */
function moduleMastery(mod,completed=state.completed,review=state.review){
  const lessonsDone=mod.lessons.filter(l=>completed[l.id]===true).length;
  const qids=mod.lessons.flatMap(l=>l.quiz.map((_,i)=>`${l.id}:${i}`));
  const consolidated=qids.filter(qid=>review[qid] && review[qid].interval>=14).length;
  const pct=qids.length?Math.round(100*(0.5*(lessonsDone/mod.lessons.length)+0.5*(consolidated/qids.length))):0;
  const label=pct>=90?"Dominado":pct>=60?"Consolidando":pct>0?"Em andamento":"Não iniciado";
  return {lessonsDone,lessonsTotal:mod.lessons.length,consolidated,questionsTotal:qids.length,pct,label};
}

/* ---------- Revisão inteligente (SM-2 simplificado) ---------- */
const REVIEW_MAX_INTERVAL=365;
function nextReviewItem(prev,correct,fromQuiz=false,today=todayKey()){
  const item=prev?{...prev}:{ease:2.5,interval:0,reps:0,lapses:0,due:today,seen:0,correct:0};
  item.seen++;
  if(correct){
    item.correct++;
    item.reps++;
    if(item.reps===1) item.interval=fromQuiz?3:1;
    else if(item.reps===2) item.interval=3;
    else item.interval=Math.max(4,Math.round(item.interval*item.ease));
    item.interval=Math.min(REVIEW_MAX_INTERVAL,item.interval);
    item.ease=Math.min(2.8,item.ease+0.05);
    item.due=addDays(item.interval,today);
  }else{
    item.lapses++;
    item.reps=0;
    item.interval=0;
    item.ease=Math.max(1.3,item.ease-0.2);
    item.due=today;
  }
  return item;
}
function scheduleReview(qid, correct, fromQuiz=false){
  const today=todayKey();
  const existing=state.review[qid];
  /* Reagendar só quando a questão está devida (ou é nova): refazer o quiz
     da aula no mesmo dia não infla o espaçamento. Erro sempre reagenda,
     para a questão voltar hoje. */
  if(existing && existing.seen>0 && existing.due>today && correct) return existing;
  const item=nextReviewItem(existing,correct,fromQuiz,today);
  state.review[qid]=item;
  save();
  return item;
}
function ensureReviewSeed(){
  // Aulas já concluídas entram como questões novas, se ainda não existirem.
  let changed=false;
  Object.keys(state.completed).forEach(lessonId=>{
    const lesson=lessonById[lessonId];
    if(!lesson) return;
    lesson.quiz.forEach((q,i)=>{
      const qid=`${lessonId}:${i}`;
      if(!state.review[qid]){
        state.review[qid]={ease:2.5,interval:0,reps:0,lapses:0,due:todayKey(),seen:0,correct:0};
        changed=true;
      }
    });
  });
  return changed;
}
function dueReviewItems(){
  const today=todayKey();
  return Object.entries(state.review)
    .filter(([qid,item])=>questionIndex[qid] && item && item.due<=today)
    .sort((a,b)=>(b[1].lapses-a[1].lapses)||a[1].due.localeCompare(b[1].due))
    .map(([qid,item])=>({qid,item,q:questionIndex[qid]}));
}
function renderReview(){
  if(ensureReviewSeed()) save();
  const items=Object.values(state.review);
  const due=dueReviewItems();
  const fresh=items.filter(i=>i.seen===0).length;
  const mastered=items.filter(i=>i.interval>=14).length;
  const seen=items.reduce((a,i)=>a+i.seen,0);
  const correct=items.reduce((a,i)=>a+i.correct,0);
  const accuracy=seen?Math.round(100*correct/seen):0;
  const agenda=Array.from({length:7},(_,d)=>{
    const key=addDays(d);
    const count=Object.values(state.review).filter(i=>i.due===key).length;
    const label=d===0?"Hoje":new Date(key+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"short"});
    return `<div><small>${esc(label)}</small>${count}</div>`;
  }).join("");
  $("#app").innerHTML=`
  <h1 class="sr-only">Revisão inteligente</h1>
  <section class="hero"><div class="paco" data-paco="think" aria-hidden="true"></div>
    <div class="speech">Eu escolho o dia certo de cada questão: errou, volta hoje. Acertou, ela volta em poucos dias e cada vez mais longe.</div>
  </section>
  <div class="grid">
    <article class="card stat"><b>${due.length}</b>Vencidas hoje</article>
    <article class="card stat"><b>${fresh}</b>Novas</article>
    <article class="card stat"><b>${mastered}</b>Dominadas (14+ dias)</article>
    <article class="card stat"><b>${accuracy}%</b>Precisão</article>
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>${icon('calendar')} Próximos 7 dias</h2>
    <div class="agenda">${agenda}</div>
    <p class="muted">Algoritmo SM-2, o mesmo espírito do Anki: intervalos crescem com a sua facilidade. As questões vêm <b>misturadas entre temas</b> de propósito: discriminar conceitos diferentes fixa mais do que revisar um bloco só.</p>
    ${(()=>{const cs=calibrationSummary();return cs.total>=5?`<p class="muted">🎯 Sua calibração: quando você diz “tenho certeza”, acerta ${cs.surePct??"—"}% das vezes; quando está inseguro, ${cs.unsurePct??"—"}%. ${cs.surePct!==null&&cs.surePct<70?"Certeza alta com acerto baixo pede revisar a explicação com calma.":"Confiança bem calibrada ajuda a saber o que revisar."}</p>`:"";})()}
    ${due.length?`<button class="btn" id="review-start" type="button">Começar revisão · ${due.length} questão(ões)</button>`
      :`<p>🎉 Fila zerada por hoje. Faça uma aula nova para eu guardar questões futuras.</p>
        <button type="button" class="btn btn-blue" data-nav="learn">Ir para a trilha</button>`}
  </section>`;
  paintPacos(); renderCounters();
  const start=$("#review-start");
  if(start) start.onclick=()=>runReview(interleaveReviewQueue(due.map(d=>d.qid)));
}
function runReview(queue){
  activeSession=true;
  let index=0, score=0, xpGranted=0;
  let secondChance=[];
  let inSecondChance=false;
  function draw(){
    if(index>=queue.length){
      if(secondChance.length && !inSecondChance){
        /* Uma única rodada extra de reforço: sem XP e sem reagendar.
           O agendamento vale pela primeira resposta da sessão. */
        queue=secondChance.splice(0); index=0; inSecondChance=true;
        toast("Segunda chance: só reforço, sem pressa!");
        draw(); return;
      }
      missionsToday().review=true; save(); confetti();
      $("#app").innerHTML=`<section class="hero"><div class="paco" data-paco="celebrate" aria-hidden="true"></div>
        <div class="speech">Revisão concluída! Você acertou ${score} de primeira e ganhou ${xpGranted} XP.</div></section>
        <p><button type="button" class="btn" data-nav="review">Voltar para Revisar</button></p>`;
      paintPacos(); return;
    }
    const qid=queue[index];
    const q=questionIndex[qid];
    const item=state.review[qid]||{};
    const order=shuffled(q.options.map((_,i)=>i));
    let selected=null, checked=false, revealed=false, confidence=null;
    $("#app").innerHTML=`
      <div class="lesson-head">
        <button type="button" class="icon-btn" data-nav="review" aria-label="Sair da revisão">✕</button>
        <div class="progress" role="progressbar" aria-valuenow="${Math.round(100*index/queue.length)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso da revisão"><i style="width:${Math.round(100*index/queue.length)}%"></i></div>
        <span class="pill">${index+1}/${queue.length}</span>
      </div>
      <div class="pills"><span class="pill on">${inSecondChance?"Segunda chance (reforço)":"Revisão de hoje"}</span>
      ${item.lapses?`<span class="pill">Você já tropeçou aqui ${item.lapses}x</span>`:""}
      <span class="pill">${esc(q.lessonTitle)}</span></div>
      <article class="card"><h2>${esc(q.q)}</h2>
      <div id="review-think"><p class="muted">🧠 Primeiro recupere a resposta de memória, sem olhar as opções. Só depois confira.</p>
      <button type="button" class="btn btn-blue" id="review-reveal">Já pensei — mostrar opções</button></div>
      <div id="review-options" role="group" aria-label="Opções de resposta" hidden></div>
      <div id="review-confidence" hidden>
        <p class="muted" style="margin:.8rem 0 .3rem">Quão confiante você está nesta resposta?</p>
        <div class="confidence-row" role="group" aria-label="Sua confiança na resposta">
          <button type="button" class="btn btn-ghost confidence-btn" data-confidence="unsure" aria-pressed="false">🤔 Chutei / acho que sei</button>
          <button type="button" class="btn btn-ghost confidence-btn" data-confidence="sure" aria-pressed="false">💪 Tenho certeza</button>
        </div>
      </div>
      <div id="review-feedback" aria-live="polite"></div></article>
      <p style="margin-top:1rem"><button class="btn" id="review-check" type="button" hidden>Corrigir</button></p>`;
    $("#review-reveal").onclick=()=>{
      revealed=true;
      $("#review-think").hidden=true;
      $("#review-options").hidden=false;
      $("#review-confidence").hidden=false;
      $("#review-check").hidden=false;
      const first=$("#review-options .option");
      if(first) first.focus({preventScroll:true});
    };
    $$("[data-confidence]").forEach(b=>b.onclick=()=>{
      confidence=b.dataset.confidence;
      $$("[data-confidence]").forEach(x=>{ x.classList.toggle("selected",x===b); x.setAttribute("aria-pressed",x===b?"true":"false"); });
    });
    const box=$("#review-options");
    order.forEach((oi)=>{
      const b=document.createElement("button");
      b.type="button"; b.className="option"; b.textContent=q.options[oi];
      b.setAttribute("aria-pressed","false");
      b.onclick=()=>{
        if(checked) return;
        selected=oi;
        $$(".option",box).forEach(x=>{ x.classList.remove("selected"); x.setAttribute("aria-pressed","false"); });
        b.classList.add("selected"); b.setAttribute("aria-pressed","true");
      };
      box.appendChild(b);
    });
    $("#review-check").onclick=(e)=>{
      if(!revealed){ toast("Pense na resposta e mostre as opções primeiro."); return; }
      if(selected===null){ toast("Escolha uma resposta primeiro."); return; }
      if(!checked){
        checked=true;
        const ok=selected===q.answer;
        let granted=0;
        if(!inSecondChance){
          if(confidence) recordCalibration(confidence,ok);
          scheduleReview(qid,ok,false);
          if(ok){ score++; granted=awardXP("review",5); xpGranted+=granted; }
          else if(!secondChance.includes(qid)) secondChance.push(qid);
        }
        $$(".option",box).forEach((b,oi)=>{
          b.disabled=true;
          if(order[oi]===q.answer) b.classList.add("correct");
          if(order[oi]===selected && !ok) b.classList.add("wrong");
        });
        $("#review-feedback").innerHTML=`
          <div class="hero" style="margin-top:1rem"><div class="paco small" data-paco="${ok?"celebrate":"think"}" aria-hidden="true"></div>
          <div class="speech">${inSecondChance
            ? (ok?"Isso! Agora fixou.":"Sem problema: ela volta na revisão de hoje para você tentar de novo.")
            : ok?(granted?`🎉 +${granted} XP! Essa vai voltar mais longe.`:"🎉 Isso aí! (teto de XP de revisão de hoje atingido)")
            :"💡 Sem problema: ela volta hoje e você tem uma segunda chance de reforço nesta sessão."}</div></div>
          <div class="feedback ${ok?"good":"bad"}">${ok?esc(q.explain):`Você escolheu “${esc(q.options[selected])}”. O certo é “${esc(q.options[q.answer])}”: ${esc(q.explain)}`}${confidence==="sure"&&!ok?`<br>⚠️ Você tinha certeza e errou: esse é o erro que mais ensina — leia a explicação com calma, ela volta hoje.`:confidence==="unsure"&&ok?`<br>🌱 Você acertou sem confiança: a Revisão vai trazer de novo até virar certeza.`:""}</div>`;
        paintPacos();
        e.target.textContent=index+1>=queue.length&&!secondChance.length?"Terminar":"Continuar";
        e.target.focus({preventScroll:true});
      }else{
        index++; draw();
      }
    };
  }
  draw();
}

/* ---------- Treinador de subnetting ---------- */
/* Parsing estrito de IPv4: 4 octetos decimais 0-255, sem hex, sem faltar
   nem sobrar parte. Retorna o inteiro ou null. */
function parseIPv4(ip){
  if(typeof ip!=="string") return null;
  const parts=ip.trim().split(".");
  if(parts.length!==4) return null;
  let n=0;
  for(const part of parts){
    if(!/^(0|[1-9]\d{0,2})$/.test(part)) return null;
    const v=Number(part);
    if(v>255) return null;
    n=((n<<8)+v)>>>0;
  }
  return n;
}
function isValidIPv4(ip){ return parseIPv4(ip)!==null; }
function ipToInt(ip){
  const n=parseIPv4(ip);
  return n===null?0:n;
}
function intToIp(n){ return [24,16,8,0].map(s=>(n>>>s)&255).join("."); }
function maskFromPrefix(prefix){
  if(!Number.isInteger(prefix)||prefix<0||prefix>32) return null;
  return prefix===0?0:(0xffffffff << (32-prefix))>>>0;
}
function subnetInfo(ip,prefix){
  const addr=parseIPv4(ip);
  const mask=maskFromPrefix(prefix);
  if(addr===null||mask===null) return null;
  const network=(addr&mask)>>>0;
  const broadcast=(network | (~mask>>>0))>>>0;
  const total=Math.pow(2,32-prefix);
  const hosts=prefix>=31?0:total-2;
  return {mask:intToIp(mask),network:intToIp(network),broadcast:intToIp(broadcast),
    first:hosts>0?intToIp(network+1):null,
    last:hosts>0?intToIp(broadcast-1):null,
    hosts,total,prefix};
}
function renderSubnet(el){
  let current=null;
  function distractors(kind,info,prefix){
    const out=new Set();
    const add=(v)=>{ if(v!==null && String(v)!==String(current.answer)) out.add(String(v)); };
    if(kind==="mask"){
      [prefix-2,prefix-1,prefix+1,prefix+2].forEach(pf=>{
        const m=maskFromPrefix(pf);
        if(m!==null) add(intToIp(m));
      });
    }else if(kind==="hosts"){
      [prefix-1,prefix+1,prefix-2,prefix+2].forEach(pf=>{
        if(pf>=0&&pf<=32) add(Math.max(0,Math.pow(2,32-pf)-2));
      });
      add(info.total);
    }else{
      const base=kind==="network"?parseIPv4(info.network):parseIPv4(info.broadcast);
      const block=info.total;
      [base-block,base+block,base-block*2,base+block*2].forEach(v=>{
        if(v>=0&&v<=0xffffffff) add(intToIp(v>>>0));
      });
      /* vizinhos dentro do bloco, plausíveis mas errados */
      add(intToIp((base+1)>>>0));
      add(intToIp((base-1)>>>0));
    }
    return shuffled([...out]).slice(0,3);
  }
  function newExercise(){
    const prefix=[8,16,24,25,26,27,28,29,30][Math.floor(Math.random()*9)];
    const ip=prefix<=16
      ? `10.${Math.floor(Math.random()*200)+1}.${Math.floor(Math.random()*200)+1}.${Math.floor(Math.random()*220)+10}`
      : `192.168.${Math.floor(Math.random()*8)}.${Math.floor(Math.random()*220)+10}`;
    const info=subnetInfo(ip,prefix);
    const kinds=[
      {kind:"network",label:`Qual é o endereço de rede de ${ip}/${prefix}?`,answer:info.network},
      {kind:"broadcast",label:`Qual é o broadcast de ${ip}/${prefix}?`,answer:info.broadcast},
      {kind:"hosts",label:`Quantos hosts úteis tem uma rede /${prefix}?`,answer:String(info.hosts)},
      {kind:"mask",label:`Qual é a máscara de /${prefix}?`,answer:info.mask}
    ];
    current=kinds[Math.floor(Math.random()*kinds.length)];
    const options=shuffled([current.answer,...distractors(current.kind,info,prefix)]);
    const exInfo=subnetInfo("192.168.1.130",26);
    el.innerHTML=`<h2>${icon('calc')} Treinador de subnetting</h2>
      <details class="worked-example">
        <summary>📐 Ver um exemplo resolvido antes de tentar</summary>
        <ol>
          <li>Exemplo: <b>192.168.1.130/26</b>. O /26 deixa 32−26 = <b>6 bits</b> para hosts.</li>
          <li>Bloco de endereços: 2<sup>6</sup> = <b>64</b> por sub-rede (0, 64, 128, 192…).</li>
          <li>130 cai no bloco que começa em <b>${exInfo.network}</b> — esse é o endereço de rede.</li>
          <li>Broadcast é o fim do bloco: <b>${exInfo.broadcast}</b>. Hosts úteis: 64−2 = <b>${exInfo.hosts}</b>. Máscara: <b>${exInfo.mask}</b>.</li>
        </ol>
        <p class="muted">Agora tente o exercício abaixo com o mesmo raciocínio, sem olhar o exemplo.</p>
      </details>
      <p><b>${esc(current.label)}</b></p>
      <div id="subnet-options" role="group" aria-label="Opções de resposta"></div><div id="subnet-feedback" aria-live="polite"></div>
      <p><button class="btn btn-blue" id="subnet-new" type="button">Novo exercício</button></p>`;
    const box=$("#subnet-options",el);
    options.forEach(opt=>{
      const b=document.createElement("button");
      b.type="button"; b.className="option"; b.textContent=opt;
      b.setAttribute("aria-pressed","false");
      b.onclick=()=>{
        const ok=opt===current.answer;
        $$(".option",box).forEach(x=>{
          x.disabled=true;
          x.setAttribute("aria-pressed",x===b?"true":"false");
          if(x.textContent===current.answer)x.classList.add("correct");
        });
        if(!ok) b.classList.add("wrong");
        const granted=ok?awardXP("subnet",5):0;
        $("#subnet-feedback",el).innerHTML=`<div class="feedback ${ok?"good":"bad"}">${ok?(granted?`🎉 +${granted} XP! `:"🎉 Isso aí! (teto de XP do treinador de hoje atingido) "):"💡 "}Resposta: <b>${esc(current.answer)}</b>.</div>
        <ol class="solution-steps">
          <li>/${prefix} deixa 32−${prefix} = <b>${32-prefix} bits</b> para hosts → bloco de <b>${info.total}</b> endereços.</li>
          <li>Endereço de rede (início do bloco): <b>${info.network}</b>. Broadcast (fim do bloco): <b>${info.broadcast}</b>.</li>
          <li>Hosts úteis: ${info.total}−2 = <b>${info.hosts}</b>. Máscara: <b>${info.mask}</b>.</li>
        </ol>`;
      };
      box.appendChild(b);
    });
    $("#subnet-new",el).onclick=newExercise;
  }
  newExercise();
}

/* ---------- Laboratório virtual ---------- */
let labDevices=[
  {id:1,type:"PC",icon:"💻",name:"PC-1",ip:"192.168.1.10",mask:"255.255.255.0",gateway:"192.168.1.1",vlan:10,connect:"Switch-1"},
  {id:2,type:"Switch",icon:"⭐",name:"Switch-1",ip:"",mask:"",gateway:"",vlan:10,connect:"Roteador-1"},
  {id:3,type:"Roteador",icon:"🚦",name:"Roteador-1",ip:"192.168.1.1",mask:"255.255.255.0",gateway:"",vlan:10,connect:"Switch-1"},
  {id:4,type:"PC",icon:"💻",name:"PC-2",ip:"192.168.1.20",mask:"255.255.255.0",gateway:"192.168.1.1",vlan:10,connect:"Switch-1"}
];
let labSeq=5, labSelected=1;
function prefixFromMask(mask){
  const n=parseIPv4(mask);
  if(n===null) return null;
  const bits=n.toString(2).padStart(32,"0");
  if(!/^1*0*$/.test(bits)) return null;
  const firstZero=bits.indexOf("0");
  return firstZero===-1?32:firstZero;
}
function sameNetwork(a,b,mask){
  const p=prefixFromMask(mask);
  if(p===null) return false;
  const ia=subnetInfo(a,p), ib=subnetInfo(b,p);
  return !!ia && !!ib && ia.network===ib.network;
}
function labDeviceByName(name){ return labDevices.find(d=>d.name===name); }
/* Caminho real no grafo de conexões (arestas nos dois sentidos). */
function labPath(from,to){
  if(!from||!to) return null;
  const prev=new Map([[from.id,null]]);
  const queue=[from];
  while(queue.length){
    const cur=queue.shift();
    if(cur.id===to.id){
      const path=[];
      let node=cur;
      while(node){ path.unshift(node); node=prev.get(node.id); }
      return path;
    }
    const neighbors=new Set();
    if(cur.connect){
      const target=labDeviceByName(cur.connect);
      if(target) neighbors.add(target);
    }
    labDevices.forEach(d=>{ if(d.connect===cur.name) neighbors.add(d); });
    neighbors.forEach(n=>{
      if(!prev.has(n.id)){ prev.set(n.id,cur); queue.push(n); }
    });
  }
  return null;
}
function labVlan(d){
  const v=Number(d.vlan);
  return Number.isInteger(v)&&v>=1&&v<=4094?v:1;
}
function validateLabDevice(candidate,selfId){
  const errors=[];
  if(!candidate.name) errors.push("Dê um nome ao dispositivo.");
  if(labDevices.some(d=>d.id!==selfId && d.name.toLowerCase()===candidate.name.toLowerCase()))
    errors.push(`Já existe um dispositivo chamado ${candidate.name}. Use outro nome.`);
  if(candidate.ip && !isValidIPv4(candidate.ip)) errors.push(`IP inválido: ${candidate.ip}. Use 4 números de 0 a 255, ex.: 192.168.1.10.`);
  if(candidate.ip && labDevices.some(d=>d.id!==selfId && d.ip===candidate.ip))
    errors.push(`IP duplicado: ${candidate.ip} já está em outro dispositivo.`);
  if(candidate.mask && prefixFromMask(candidate.mask)===null)
    errors.push(`Máscara inválida: ${candidate.mask}. Exemplos válidos: 255.255.255.0 (/24), 255.255.255.128 (/25).`);
  if(candidate.ip && candidate.type!=="Switch" && !candidate.mask)
    errors.push("Informe a máscara junto com o IP, ex.: 255.255.255.0.");
  if(candidate.gateway && !isValidIPv4(candidate.gateway)) errors.push(`Gateway inválido: ${candidate.gateway}.`);
  if(candidate.gateway && candidate.gateway===candidate.ip) errors.push("O gateway não pode ser o próprio IP do dispositivo.");
  if(candidate.vlan!=="" && candidate.vlan!==null && candidate.vlan!==undefined){
    const v=Number(candidate.vlan);
    if(!Number.isInteger(v)||v<1||v>4094) errors.push("VLAN deve ser um número inteiro de 1 a 4094.");
  }
  if(candidate.connect){
    if(candidate.connect===candidate.name) errors.push("Um dispositivo não pode conectar nele mesmo.");
    else if(!labDevices.some(d=>d.id!==selfId && d.name===candidate.connect))
      errors.push(`Conexão para ${candidate.connect}, que não existe no laboratório.`);
  }
  return errors;
}
function labPingProblems(from,to){
  const problems=[];
  if(!from||!to){ problems.push("Escolha origem e destino com IP configurado."); return problems; }
  if(from.id===to.id) problems.push("Origem e destino são o mesmo dispositivo. Escolha outro destino.");
  for(const d of [from,to]){
    if(!isValidIPv4(d.ip)) problems.push(`IP inválido em ${d.name}: ${d.ip||"(vazio)"}.`);
    const prefix=prefixFromMask(d.mask);
    if(prefix===null) problems.push(`Máscara inválida em ${d.name}: confira ${d.mask||"(vazia)"}.`);
    else if(prefix<=30 && isValidIPv4(d.ip)){
      const info=subnetInfo(d.ip,prefix);
      if(d.ip===info.network) problems.push(`${d.name} está usando o endereço de rede ${info.network}, que não pode ser de um aparelho.`);
      if(d.ip===info.broadcast) problems.push(`${d.name} está usando o broadcast ${info.broadcast}, que não pode ser de um aparelho.`);
    }
    if(!d.connect && !labDevices.some(other=>other.connect===d.name))
      problems.push(`${d.name} não está conectado a nada. Conecte-o a um switch.`);
    if(d.connect && !labDeviceByName(d.connect))
      problems.push(`${d.name} está conectado em ${d.connect}, que não existe no laboratório.`);
  }
  if(labDevices.some(d=>d.id!==from.id && d.id!==to.id && d.ip && (d.ip===from.ip||d.ip===to.ip)))
    problems.push("Há outro dispositivo com o mesmo IP de um dos extremos. Corrija a duplicidade.");
  if(from.ip===to.ip && from.id!==to.id) problems.push(`IP duplicado: ${from.name} e ${to.name} usam ${from.ip}.`);
  if(labVlan(from)!==labVlan(to))
    problems.push(`VLAN diferente: ${from.name} está na VLAN ${labVlan(from)} e ${to.name} na VLAN ${labVlan(to)}. Sem roteamento entre VLANs, eu não atravesso.`);
  const path=labPath(from,to);
  if(!path) problems.push(`Não há caminho de cabos entre ${from.name} e ${to.name}. Confira as conexões com switches e roteadores.`);
  const local=sameNetwork(from.ip,to.ip,from.mask) && sameNetwork(to.ip,from.ip,to.mask);
  const asymmetric=sameNetwork(from.ip,to.ip,from.mask)!==sameNetwork(to.ip,from.ip,to.mask);
  if(asymmetric && !problems.length)
    problems.push("Máscaras assimétricas: um lado acha que é rede local e o outro não, então a resposta não volta. Iguale as máscaras ou ajuste o gateway.");
  if(!local && !asymmetric){
    if(!from.gateway) problems.push(`Destino fora da rede local e ${from.name} está sem gateway. Configure o gateway para eu sair da rede.`);
    else if(!isValidIPv4(from.gateway)) problems.push(`Gateway inválido: ${from.gateway}.`);
    else if(from.gateway===from.ip) problems.push("O gateway não pode ser o próprio IP da origem.");
    else if(!sameNetwork(from.ip,from.gateway,from.mask)) problems.push(`Gateway errado: ${from.gateway} não está na mesma rede de ${from.ip}/${from.mask}. Eu nem consigo entregar o pacote na portaria.`);
    else{
      const gw=labDevices.find(d=>d.ip===from.gateway);
      if(!gw) problems.push(`Gateway ${from.gateway} não existe no laboratório. Adicione um roteador com esse IP.`);
      else if(gw.type!=="Roteador") problems.push(`Gateway ${from.gateway} é ${gw.name} (${gw.type}), não um roteador. A portaria precisa ser um roteador.`);
      else if(!labPath(from,gw)) problems.push(`Não há caminho de ${from.name} até o gateway ${gw.name}. Confira os cabos.`);
      else if(labVlan(from)!==labVlan(gw)) problems.push(`O gateway ${gw.name} está na VLAN ${labVlan(gw)}, diferente da VLAN ${labVlan(from)} de ${from.name}.`);
      if(to.gateway && to.gateway!==to.ip){
        const backGw=labDevices.find(d=>d.ip===to.gateway);
        if(!backGw || backGw.type!=="Roteador" || !sameNetwork(to.ip,to.gateway,to.mask))
          problems.push(`${to.name} não tem gateway de volta válido, então a resposta não retorna.`);
      }
    }
  }
  return problems;
}
function renderLab(){
  const sel=labDevices.find(d=>d.id===labSelected)||labDevices[0];
  $("#app").innerHTML=`
  <h1 class="sr-only">Laboratório virtual</h1>
  <section class="hero"><div class="paco small" data-paco="happy" aria-hidden="true"></div>
    <div class="speech">Monte sua redezinha, configure os endereços e me mande num ping. Se algo estiver errado, eu te conto onde tropecei.</div>
  </section>
  <p class="chips">
    <button class="chip" data-add="PC" type="button">➕ PC</button>
    <button class="chip" data-add="Switch" type="button">➕ Switch</button>
    <button class="chip" data-add="Roteador" type="button">➕ Roteador</button>
  </p>
  <section class="lab-stage" aria-label="Topologia da rede">
    <div class="devices">
    ${labDevices.map(d=>`<button type="button" class="device ${sel&&d.id===sel.id?"selected":""}" data-device="${d.id}" aria-pressed="${sel&&d.id===sel.id}" aria-label="Selecionar ${esc(d.name)}">
      <span class="ico" aria-hidden="true">${d.icon}</span>${esc(d.name)}
      <small>${esc(d.ip||"sem IP")}</small>${d.vlan?`<small>VLAN ${d.vlan}</small>`:""}
      <small>↔ ${esc(d.connect||"sem conexão")}</small>
    </button>`).join("")}
    </div>
    <div id="packet" class="packet hidden" aria-hidden="true">📦</div>
  </section>
  ${sel?`<section class="card" style="margin-top:1rem">
    <h2>${esc(sel.icon)} Configurar ${esc(sel.name)}</h2>
    <div class="grid">
      <div><label for="lab-name">Nome</label><input id="lab-name" value="${esc(sel.name)}"></div>
      <div><label for="lab-ip">Endereço IP</label><input id="lab-ip" value="${esc(sel.ip)}" placeholder="192.168.1.10" inputmode="decimal"></div>
      <div><label for="lab-mask">Máscara</label><input id="lab-mask" value="${esc(sel.mask)}" placeholder="255.255.255.0" inputmode="decimal"></div>
      <div><label for="lab-gateway">Gateway</label><input id="lab-gateway" value="${esc(sel.gateway)}" placeholder="192.168.1.1" inputmode="decimal"></div>
      <div><label for="lab-vlan">VLAN</label><input id="lab-vlan" type="number" min="1" max="4094" value="${sel.vlan||""}"></div>
      <div><label for="lab-connect">Conectar em</label>
        <select id="lab-connect">
          <option value="">Sem conexão</option>
          ${labDevices.filter(d=>d.id!==sel.id).map(d=>`<option ${d.name===sel.connect?"selected":""}>${esc(d.name)}</option>`).join("")}
        </select></div>
    </div>
    <p style="display:flex;gap:.7rem;flex-wrap:wrap">
      <button class="btn btn-blue" id="lab-save" type="button">Salvar configuração</button>
      <button class="btn btn-ghost" id="lab-remove" type="button">Remover dispositivo</button>
    </p>
  </section>`:""}
  <section class="card" style="margin-top:1rem">
    <h2>${icon('activity')} Testar ping</h2>
    <div class="grid">
      <div><label for="ping-from">De</label><select id="ping-from">${labDevices.filter(d=>d.ip).map(d=>`<option>${esc(d.name)}</option>`).join("")}</select></div>
      <div><label for="ping-to">Para</label><select id="ping-to">${labDevices.filter(d=>d.ip).map((d,i)=>`<option ${i===labDevices.filter(x=>x.ip).length-1?"selected":""}>${esc(d.name)}</option>`).join("")}</select></div>
    </div>
    <button class="btn" id="ping-run" type="button">Enviar ping 📦</button>
    <div id="ping-result" style="margin-top:1rem" aria-live="polite"></div>
  </section>`;
  paintPacos();
  $$("[data-add]").forEach(b=>b.onclick=()=>{
    const type=b.dataset.add;
    const icon=type==="PC"?"💻":type==="Switch"?"⭐":"🚦";
    let count=labDevices.filter(d=>d.type===type).length+1;
    while(labDevices.some(d=>d.name===`${type}-${count}`)) count++;
    let host=30+labSeq;
    while(host<=250 && labDevices.some(d=>d.ip===`192.168.1.${host}`)) host++;
    const d={id:labSeq++,type,icon,name:`${type}-${count}`,ip:type==="Switch"||host>250?"":`192.168.1.${host}`,mask:type==="Switch"?"":"255.255.255.0",gateway:type==="PC"?"192.168.1.1":"",vlan:10,connect:""};
    labDevices.push(d); labSelected=d.id; renderLab();
  });
  $$("[data-device]").forEach(b=>b.onclick=()=>{ labSelected=Number(b.dataset.device); renderLab(); });
  const saveBtn=$("#lab-save");
  if(saveBtn) saveBtn.onclick=()=>{
    const candidate={
      name:$("#lab-name").value.trim(),
      ip:$("#lab-ip").value.trim(), mask:$("#lab-mask").value.trim(),
      gateway:$("#lab-gateway").value.trim(),
      vlan:$("#lab-vlan").value===""?"":Number($("#lab-vlan").value),
      connect:$("#lab-connect").value
    };
    const errors=validateLabDevice(candidate,sel.id);
    if(errors.length){ toast("⚠️ "+errors[0]); return; }
    const oldName=sel.name;
    Object.assign(sel,candidate);
    if(oldName!==sel.name) labDevices.forEach(d=>{ if(d.connect===oldName) d.connect=sel.name; });
    toast("✅ Configuração salva no laboratório."); renderLab();
  };
  const remove=$("#lab-remove");
  if(remove) remove.onclick=()=>{
    const removedName=sel.name;
    labDevices=labDevices.filter(d=>d.id!==sel.id);
    labDevices.forEach(d=>{ if(d.connect===removedName) d.connect=""; });
    labSelected=labDevices[0]?.id; renderLab();
  };
  const pingBtn=$("#ping-run");
  if(pingBtn) pingBtn.onclick=()=>{
    if(pingBtn.disabled) return;
    const from=labDevices.find(d=>d.name===$("#ping-from").value);
    const to=labDevices.find(d=>d.name===$("#ping-to").value);
    const result=$("#ping-result");
    const problems=labPingProblems(from,to);
    const packet=$("#packet");
    pingBtn.disabled=true;
    pingBtn.setAttribute("aria-busy","true");
    const originalLabel=pingBtn.textContent;
    pingBtn.textContent="Enviando… 📦";
    result.innerHTML=`<p class="muted">Paco a caminho…</p>`;
    if(packet){
      packet.classList.remove("hidden");
      packet.style.left="8%"; packet.style.top="42%";
      requestAnimationFrame(()=>{ packet.style.left=problems.length?"46%":"86%"; packet.style.top=problems.length?"62%":"42%"; });
    }
    setTimeout(()=>{
      pingBtn.disabled=false;
      pingBtn.removeAttribute("aria-busy");
      pingBtn.textContent=originalLabel;
      if(problems.length){
        result.innerHTML=`<div class="feedback bad"><b>❌ Ping falhou.</b><ul>${problems.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`;
      }else{
        missionsToday().lab=true;
        const granted=awardXP("lab",10);
        result.innerHTML=`<div class="feedback good"><b>✅ Resposta de ${esc(to.ip)}: tempo=1ms.</b> Eu fui e voltei sem tropeçar.${granted?` +${granted} XP pelo teste!`:" (XP do laboratório de hoje já coletado)"}</div>`;
        confetti();
      }
      save();
    },prefersReducedMotion()?150:1250);
  };
}

/* ---------- Tutor offline ---------- */
const TUTOR=[
 {keys:["dns","site não abre","site nao abre","nslookup","não abre o site","nao abre o site"],title:"DNS, a agenda de contatos",
  text:"Você fala o nome (exemplo.com) e o DNS devolve o número (IP). Sem DNS, o navegador não sabe para onde me entregar, mesmo com a internet funcionando.",
  example:"Teste com: nslookup exemplo.com — se não responder, troque o DNS para 1.1.1.1 ou 8.8.8.8 e teste de novo.",
  challenge:"Mini-desafio: se ping 1.1.1.1 funciona, mas ping exemplo.com falha, onde está o problema? (Resposta: provavelmente no DNS.)"},
 {keys:["dhcp","ip automático","ip automatico","169.254"],title:"DHCP, a recepção do hotel",
  text:"Ao entrar na rede, o DHCP entrega IP, máscara, gateway e DNS automaticamente. É a recepção entregando a chave do quarto sem você preencher ficha.",
  example:"IP começando com 169.254 costuma indicar que o aparelho não achou o servidor DHCP e se deu um endereço sozinho.",
  challenge:"Mini-desafio: um PC novo pegou 169.254.10.5. O que você verifica primeiro? (Cabo/Wi-Fi e o serviço DHCP do roteador.)"},
 {keys:["tcp","udp","confiável","confiavel","rápido","rapido"],title:"TCP x UDP",
  text:"TCP é carta registrada: confirma, ordena e reenvia. UDP é recado rápido sem confirmação. Arquivos pedem TCP; vídeo ao vivo e jogos pedem UDP.",
  example:"Download usa TCP para vir perfeito. Chamada de vídeo usa UDP para não travar.",
  challenge:"Mini-desafio: um jogo online prefere TCP ou UDP? (UDP, pela baixa latência.)"},
 {keys:["osi","camada","tcp/ip","modelo"],title:"Camadas OSI e TCP/IP",
  text:"Pense num bolo de camadas: física é o cabo, rede é o IP, transporte é TCP/UDP e aplicação é o site. Diagnosticar por camada evita trocar tudo de uma vez.",
  example:"Cabo solto = camada 1. IP errado = camada 3. Site fora do ar = camada 7.",
  challenge:"Mini-desafio: Wi-Fi conectado, mas sem IP. Em que camada você olha primeiro? (Rede/DHCP.)"},
 {keys:["subnet","sub-rede","subrede","sub rede","máscara","mascara","cidr","/24","/26"],title:"Subnetting, fatiando a pizza",
  text:"A máscara separa rede e host. /24 tem 254 hosts úteis; /26 tem 62 por sub-rede. O primeiro endereço é a rede, o último é o broadcast.",
  example:"192.168.1.10/24 está na rede 192.168.1.0, com broadcast 192.168.1.255.",
  challenge:"Mini-desafio: quantos hosts úteis tem um /26? (62. Treine mais no treinador da aba Mais.)"},
 {keys:["vlan","trunk","access"],title:"VLAN, condomínios no mesmo prédio",
  text:"VLAN separa redes logicamente no mesmo switch. Porta access pertence a uma VLAN; trunk carrega várias com marcação 802.1Q.",
  example:"Vendas na VLAN 10 e financeiro na VLAN 20, isolados sem comprar outro switch.",
  challenge:"Mini-desafio: dois PCs em VLANs diferentes pingam direto? (Não, precisam de roteamento.)"},
 {keys:["wi-fi","wifi","wi fi","wireless","canal","wpa","sinal fraco"],title:"Wi-Fi sem briga pelo ar",
  text:"2.4 GHz vai longe e atravessa parede; 5/6 GHz são rápidos de perto. Use WPA3 ou WPA2 forte e canais livres: 1, 6 ou 11 em 2.4 GHz.",
  example:"Wi-Fi lento só num cômodo pode ser canal congestionado ou AP mal posicionado, não falta de velocidade do plano.",
  challenge:"Mini-desafio: perto do roteador, qual banda tende a ser mais rápida? (5 GHz.)"},
 {keys:["firewall","segurança","seguranca","vpn","criptografia"],title:"Firewall e VPN",
  text:"Firewall é o segurança com a lista de quem passa. VPN é um túnel criptografado dentro da rua pública. Criptografia embaralha o conteúdo para só o destino ler.",
  example:"Num café, a VPN da empresa protege seu acesso como se estivesse no escritório.",
  challenge:"Mini-desafio: liberar só a porta 443 para um servidor web é trabalho de quem? (Do firewall.)"},
 {keys:["ping","traceroute","tracert","diagnóstico","diagnostico","não funciona","nao funciona","sem internet","icmp"],title:"Diagnosticando com o Paco",
  text:"Siga as pegadas: conexão física/Wi-Fi, pegou IP?, ping no gateway, ping num IP público, ping pelo nome. Cada teste corta metade do problema.",
  example:"Ping no gateway ok + ping pelo nome falhando = desconfie do DNS.",
  challenge:"Mini-desafio: nenhum aparelho navega, mas o Wi-Fi conecta. Você olha o PC ou o roteador/operadora primeiro? (O ponto comum: roteador/operadora.)"},
 {keys:["gateway","roteador","switch","nat"],title:"Gateway, roteador e NAT",
  text:"O switch entrega dentro do prédio; o roteador é a portaria para a rua. O gateway é essa portaria. O NAT troca seu endereço interno pelo endereço público do prédio.",
  example:"192.168.1.10 sai para a internet parecendo ser o IP público do roteador, graças ao NAT/PAT.",
  challenge:"Mini-desafio: sem gateway, você fala com a rede local ou com a internet? (Só com a local.)"},
 {keys:["ip","ipv4","ipv6","endereço"],title:"Endereço IP, a casa do pacotinho",
  text:"IP identifica um dispositivo na rede. Privado é o apartamento interno (192.168.x.x); público é o endereço do prédio na rua. IPv6 nasceu porque os endereços IPv4 estavam acabando.",
  example:"Seu celular pode ser 192.168.1.23 em casa, mas os sites veem o IP público do roteador.",
  challenge:"Mini-desafio: 10.0.0.5 é público ou privado? (Privado.)"},
 {keys:["arp","mac address","endereco mac"],title:"ARP, perguntando o endereço da casa",
  text:"Na rede local, o IP precisa virar endereço MAC para a entrega final. O ARP pergunta 'quem tem este IP?' e o dono responde com seu MAC, que fica guardado em cache por um tempo.",
  example:"Seu PC quer falar com o gateway 192.168.1.1: ele consulta o ARP e descobre o MAC do roteador antes de enviar o quadro.",
  challenge:"Mini-desafio: o ARP trabalha dentro da rede local ou atravessa roteadores? (Só dentro da rede local.)"},
 {keys:["https","ssh","porta 443","porta 22","portas"],title:"Portas e serviços: HTTPS, SSH e companhia",
  text:"A porta diz qual serviço deve receber o pacote: 443 é HTTPS (site seguro), 22 é SSH (terminal remoto seguro), 53 é DNS. O IP acha o prédio; a porta acha o apartamento.",
  example:"Liberar só a 443 num servidor web expõe o site sem abrir o SSH para a internet inteira.",
  challenge:"Mini-desafio: qual porta você liberaria para um site seguro, 22 ou 443? (443.)"},
 {keys:["ospf","bgp","roteamento","rota"],title:"Roteamento: OSPF dentro, BGP entre redes",
  text:"Roteadores trocam mapas de caminhos. OSPF organiza as rotas dentro de uma empresa; BGP liga as grandes redes da internet, cada uma decidindo suas políticas de caminho.",
  example:"Quando um cabo entre cidades cai, protocolos de roteamento recalculam e seus pacotes pegam outro caminho.",
  challenge:"Mini-desafio: OSPF ou BGP para ligar duas operadoras? (BGP.)"},
 {keys:["cabo","cat6","fibra","ethernet"],title:"Cabo e fibra: a estrada física",
  text:"Cabo de cobre (Cat5e/Cat6) é ótimo até 100 metros e imune a interferência do ar. Fibra óptica usa luz, vai quilômetros e não sofre interferência eletromagnética, mas pede mais cuidado na instalação.",
  example:"Para ligar dois prédios a 300 metros, fibra é o caminho; dentro da sala, Cat6 resolve com folga.",
  challenge:"Mini-desafio: Wi-Fi instável no PC fixo do escritório: cabo ou repetir o Wi-Fi? (Cabo, estabilidade primeiro.)"},
 {keys:["pacote","latencia","jitter","perda de pacote"],title:"Pacotes, latência e perda",
  text:"Tudo viaja em pacotes com cabeçalho e dados. Latência é o tempo da viagem; jitter é a variação desse tempo; perda é pacote que não chega. Jogo e chamada sofrem mais com jitter e perda do que com velocidade bruta.",
  example:"Um plano de 500 Mbps com 200 ms de latência parece lento no jogo, mesmo baixando arquivos rápido.",
  challenge:"Mini-desafio: para chamada de vídeo, o que dói mais: 50 Mbps estáveis ou 500 Mbps com perda? (A perda dói mais.)"},
 {keys:["caiu","sem conexao","internet parou","nao navega"],title:"Internet caiu: por onde começar",
  text:"Não reinicie tudo no escuro. Veja se o Wi-Fi conecta, se pegou IP válido, ping no gateway, ping num IP público e ping pelo nome. A etapa que falha aponta o culpado.",
  example:"Todos os aparelhos sem navegar ao mesmo tempo aponta para roteador ou operadora, não para um PC só.",
  challenge:"Mini-desafio: só o seu celular não navega, o resto sim. Começa pelo roteador ou pelo celular? (Pelo celular.)"}

];
let lastTutorTopic=null;
function tutorScore(question,topic){
  const q=" "+normalizeText(question).replace(/[^a-z0-9/ ]+/g," ")+" ";
  let score=0;
  for(const key of topic.keys){
    const k=normalizeText(key);
    if(k.length<=3){
      /* chaves curtas (ip, arp, dns...) só com fronteira de palavra,
         para "tipo" e "equipe" não virarem tema de IP */
      if(new RegExp(`(^|[^a-z0-9])${k}([^a-z0-9]|$)`).test(q)) score+=k.length+2;
    }else if(q.includes(k)){
      score+=k.length;
    }
  }
  return score;
}
function tutorAnswer(question){
  const q=normalizeText(question);
  let best=null,bestScore=0;
  for(const topic of TUTOR){
    const score=tutorScore(question,topic);
    if(score>bestScore){ best=topic; bestScore=score; }
  }
  if(!best){
    if(lastTutorTopic && /(como|configuro|isso|esse|essa|exemplo|mais)/.test(q)){
      return `<b>Continuando em ${esc(lastTutorTopic.title)}:</b><br>${esc(lastTutorTopic.text)}<br><br>🌍 <b>Exemplo:</b> ${esc(lastTutorTopic.example)}<br>🎯 ${esc(lastTutorTopic.challenge)}<br><br><span class="muted">Quer outro tema? Pergunte sobre DNS, DHCP, TCP, UDP, OSI, IP, subnetting, VLAN, Wi-Fi, firewall, ping, ARP, portas, roteamento ou cabo/fibra.</span>`;
    }
    return `<b>Boa pergunta!</b> Neste modo offline eu respondo por temas, com regras e palavras-chave (não sou uma IA generativa). Experimente perguntar sobre <b>DNS, DHCP, TCP, UDP, OSI, IP, subnetting, VLAN, Wi-Fi, firewall, ping, ARP, portas, roteamento ou cabo/fibra</b>.<br><br>💡 Exemplo: “por que o site não abre pelo nome?”<br>🎯 Mini-desafio: abra a aula do tema na trilha e faça o quiz dela.`;
  }
  lastTutorTopic=best;
  return `<b>${esc(best.title)}</b><br>${esc(best.text)}<br><br>🌍 <b>Exemplo:</b> ${esc(best.example)}<br>🎯 ${esc(best.challenge)}`;
}
function renderTutor(){
  $("#app").innerHTML=`
  <h1 class="sr-only">Tutor Paco</h1>
  <section class="hero"><div class="paco" data-paco="happy" aria-hidden="true"></div>
    <div class="speech">Pergunta aí! Eu explico com analogia, exemplo e um mini-desafio. <span class="muted">(Tutor offline por temas e palavras-chave, sem enviar nada para fora.)</span></div>
  </section>
  <div class="chips" style="margin-bottom:1rem">
    ${["O que é DNS?","TCP ou UDP?","Como funciona subnetting?","O que é VLAN?","Wi-Fi lento, e agora?","Como uso o ping?"].map(q=>`<button class="chip" data-ask="${esc(q)}" type="button">${esc(q)}</button>`).join("")}
  </div>
  <div class="chat" id="chat" aria-live="polite">
    <div class="msg paco-msg">Oi! Sobre qual tema de redes você quer conversar?</div>
  </div>
  <form id="tutor-form" style="display:flex;gap:.6rem;margin-top:1rem">
    <label class="sr-only" for="tutor-input">Sua dúvida</label>
    <input id="tutor-input" placeholder="Ex.: por que o site não abre pelo nome?" autocomplete="off" enterkeyhint="send" style="margin:0">
    <button class="btn" type="submit">Enviar</button>
  </form>`;
  paintPacos();
  const chat=$("#chat");
  function ask(text){
    if(!text.trim()) return;
    chat.insertAdjacentHTML("beforeend",`<div class="msg user">${esc(text)}</div>`);
    chat.insertAdjacentHTML("beforeend",`<div class="msg paco-msg">${tutorAnswer(text)}</div>`);
    chat.lastElementChild.scrollIntoView({behavior:scrollBehavior(),block:"nearest"});
  }
  $$("[data-ask]").forEach(b=>b.onclick=()=>ask(b.dataset.ask));
  $("#tutor-form").onsubmit=(e)=>{
    e.preventDefault();
    const input=$("#tutor-input");
    ask(input.value); input.value="";
  };
}

/* ---------- Certificados ---------- */
function validationCode(seed){
  let h=0;
  for(const c of seed) h=((h<<5)-h+c.charCodeAt(0))>>>0;
  return "PACO-"+h.toString(36).toUpperCase().padStart(6,"0").slice(0,6);
}
function maybeCertificate(lesson){
  const mod=MODULES[lesson.moduleIndex];
  if(!moduleDone(mod)) return;
  if(!mod.lessons.every(l=>(state.quizBest[l.id]||0)>=2)) return;
  const id="cert-"+mod.id;
  if(state.certificates.some(c=>c.id===id)) return;
  const date=todayKey();
  state.certificates.push({
    id, module:mod.title, date, hours:mod.lessons.length*2,
    name:state.name||"Aluno(a) do Paco",
    code:validationCode(mod.id+date+(state.name||"paco"))
  });
  save();
  setTimeout(()=>toast(`🏆 Certificado local desbloqueado: ${mod.title}! Veja na aba Mais.`),600);
}


/* ---------- Foto de perfil (por aparelho) ----------
   Guardada fora do estado sincronizado (chave própria), para não mexer
   no schema/merge da sincronização: por enquanto a foto vale neste
   aparelho. Prioridade: foto enviada > Gravatar do e-mail > iniciais. */
const AVATAR_KEY="paco-avatar";
const AVATAR_COLORS=["#2e7d00","#0b6fa4","#9a5b00","#7b3fa0","#b42318","#0e7490"];
function normalizeEmail(email){ return String(email||"").trim().toLowerCase(); }
function avatarInitials(name,email){
  const clean=String(name||"").trim();
  if(clean){
    const parts=clean.split(/\s+/).filter(Boolean);
    const first=[...parts[0]][0]||"";
    const last=parts.length>1?[...parts[parts.length-1]][0]:"";
    return (first+last).toUpperCase();
  }
  const local=normalizeEmail(email).split("@")[0].replace(/[^a-z0-9]+/gi," ").trim();
  if(local){
    const parts=local.split(/\s+/);
    return (([...parts[0]][0]||"")+(parts.length>1?[...parts[1]][0]:"")).toUpperCase();
  }
  return "";
}
function avatarColor(seed){
  const s=String(seed||"paco"); let sum=0;
  for(let i=0;i<s.length;i++) sum+=s.charCodeAt(i)*(i+1);
  return AVATAR_COLORS[sum%AVATAR_COLORS.length];
}
/* MD5 mínimo (só para o hash do Gravatar quando crypto.subtle não
   está disponível, ex.: arquivo local). Entrada é o e-mail normalizado. */
function md5Hex(input){
  const S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K=[]; for(let i=0;i<64;i++) K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296);
  const bytes=[...new TextEncoder().encode(String(input))];
  const bitLen=bytes.length*8;
  bytes.push(0x80);
  while(bytes.length%64!==56) bytes.push(0);
  for(let i=0;i<8;i++) bytes.push(Math.floor(bitLen/Math.pow(2,8*i))%256);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  const rot=(x,c)=>((x<<c)|(x>>>(32-c)))>>>0;
  for(let off=0;off<bytes.length;off+=64){
    const M=[]; for(let i=0;i<16;i++) M[i]=(bytes[off+i*4]|(bytes[off+i*4+1]<<8)|(bytes[off+i*4+2]<<16)|(bytes[off+i*4+3]<<24))>>>0;
    let A=a0,B=b0,C=c0,D=d0;
    for(let i=0;i<64;i++){
      let F,g;
      if(i<16){ F=(B&C)|(~B&D); g=i; }
      else if(i<32){ F=(D&B)|(~D&C); g=(5*i+1)%16; }
      else if(i<48){ F=B^C^D; g=(3*i+5)%16; }
      else { F=C^(B|~D); g=(7*i)%16; }
      F=(F+A+K[i]+M[g])>>>0; A=D; D=C; C=B;
      B=(B+rot(F,S[i]))>>>0;
    }
    a0=(a0+A)>>>0; b0=(b0+B)>>>0; c0=(c0+C)>>>0; d0=(d0+D)>>>0;
  }
  return [a0,b0,c0,d0].map(n=>[0,8,16,24].map(s=>((n>>>s)&255).toString(16).padStart(2,"0")).join("")).join("");
}
async function gravatarUrl(email){
  const clean=normalizeEmail(email);
  let hash="";
  if(typeof crypto!=="undefined" && crypto.subtle && crypto.subtle.digest){
    try{
      const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(clean));
      hash=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
    }catch(e){ hash=""; }
  }
  if(!hash) hash=md5Hex(clean);
  return `https://www.gravatar.com/avatar/${hash}?s=256&d=404`;
}
function loadAvatar(){
  try{
    const raw=storageGet(AVATAR_KEY);
    if(!raw) return null;
    const data=JSON.parse(raw);
    if(!data || typeof data.src!=="string") return null;
    if(data.type==="upload" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data.src) && data.src.length<400000)
      return {type:"upload",src:data.src,email:""};
    if(data.type==="gravatar" && /^https:\/\/www\.gravatar\.com\/avatar\/[a-f0-9]{32,64}\?s=256&d=404$/.test(data.src))
      return {type:"gravatar",src:data.src,email:normalizeEmail(data.email)};
    return null;
  }catch(e){ return null; }
}
function saveAvatar(avatar){
  if(!avatar){ try{ localStorage.removeItem(AVATAR_KEY); }catch(e){} return true; }
  return storageSet(AVATAR_KEY,JSON.stringify(avatar));
}
/* Foto vigente para o e-mail atual: upload vale sempre neste aparelho;
   Gravatar só vale para o e-mail de onde foi puxado. */
function currentAvatarSrc(email){
  const avatar=loadAvatar();
  if(!avatar) return "";
  if(avatar.type==="gravatar" && avatar.email && normalizeEmail(email) && avatar.email!==normalizeEmail(email)) return "";
  return avatar.src;
}
function avatarInnerHTML(sizeClass){
  const status=syncStatus();
  const email=status.email||"";
  const src=currentAvatarSrc(email);
  if(src) return `<img class="avatar-img" src="${esc(src)}" alt="" aria-hidden="true" referrerpolicy="no-referrer">`;
  if(status.mode==="signed-in" || status.mode==="switch-pending"){
    const initials=avatarInitials(state.name,email);
    if(initials) return `<span class="avatar-initials" style="background:${avatarColor(email||state.name)}" aria-hidden="true">${esc(initials)}</span>`;
  }
  return `<span class="avatar-guest-ico" aria-hidden="true">${icon('user')}</span>`;
}
function renderAvatar(){
  if(typeof document==="undefined") return;
  const btn=$("#account-avatar-btn"), slot=$("#account-avatar");
  if(!btn || !slot) return;
  const status=syncStatus();
  const signedIn=status.mode==="signed-in"||status.mode==="switch-pending";
  const who=state.name||status.email||"";
  btn.setAttribute("aria-label",signedIn?`Conta de ${who}`:"Entrar na conta");
  btn.title=signedIn?who:"Entrar na conta";
  slot.innerHTML=avatarInnerHTML();
  const img=slot.querySelector("img");
  if(img) img.addEventListener("error",()=>{
    /* Gravatar removido/offline: cai para iniciais/ícone sem quebrar. */
    slot.innerHTML=signedIn&&avatarInitials(state.name,status.email)
      ? `<span class="avatar-initials" style="background:${avatarColor(status.email||state.name)}" aria-hidden="true">${esc(avatarInitials(state.name,status.email))}</span>`
      : `<span class="avatar-guest-ico" aria-hidden="true">${icon('user')}</span>`;
  },{once:true});
  const preview=$("#avatar-preview");
  if(preview){
    preview.innerHTML=avatarInnerHTML();
    const pimg=preview.querySelector("img");
    if(pimg) pimg.addEventListener("error",()=>{ preview.innerHTML=`<span class="avatar-guest-ico" aria-hidden="true">${icon('user')}</span>`; },{once:true});
  }
}
function avatarBlockHTML(status){
  const avatar=loadAvatar();
  return `<div class="avatar-editor">
    <span id="avatar-preview" class="avatar avatar-large" aria-hidden="true">${avatarInnerHTML()}</span>
    <div class="avatar-editor-body">
      <h3>Foto de perfil</h3>
      <p class="muted">A foto fica guardada neste aparelho. “Usar foto do e-mail” busca a foto do Gravatar associado ao seu e-mail, se você tiver uma lá.</p>
      <div class="account-actions">
        <label class="btn btn-ghost avatar-upload-label" for="avatar-file">${icon('camera')} Enviar foto</label>
        <input id="avatar-file" class="sr-only" type="file" accept="image/*" aria-label="Enviar foto de perfil">
        <button class="btn btn-ghost" id="avatar-gravatar" type="button">Usar foto do e-mail</button>
        ${avatar?`<button class="btn btn-ghost" id="avatar-remove" type="button">Remover foto</button>`:""}
      </div>
    </div>
  </div>`;
}
function bindAvatarEditor(){
  const fileInput=$("#avatar-file");
  if(fileInput) fileInput.addEventListener("change",()=>{
    const file=fileInput.files && fileInput.files[0];
    fileInput.value="";
    if(!file) return;
    if(!/^image\//.test(file.type||"")){ showAccountMessage("Esse arquivo não é uma imagem. Escolha uma foto JPG, PNG ou WebP."); return; }
    if(file.size>10*1024*1024){ showAccountMessage("Essa foto é grande demais (máximo 10 MB). Tente uma menor."); return; }
    const url=URL.createObjectURL(file);
    const img=new Image();
    img.onload=()=>{
      URL.revokeObjectURL(url);
      try{
        const size=256, canvas=document.createElement("canvas");
        canvas.width=size; canvas.height=size;
        const side=Math.min(img.naturalWidth,img.naturalHeight);
        const sx=(img.naturalWidth-side)/2, sy=(img.naturalHeight-side)/2;
        canvas.getContext("2d").drawImage(img,sx,sy,side,side,0,0,size,size);
        const dataUrl=canvas.toDataURL("image/jpeg",0.85);
        if(!saveAvatar({type:"upload",src:dataUrl})){
          showAccountMessage("Não consegui guardar a foto neste aparelho (armazenamento cheio ou bloqueado).");
          return;
        }
        showAccountMessage("");
        renderAvatar(); refreshMoreAccount(false); renderAvatar();
        toast("📷 Foto de perfil atualizada!");
      }catch(e){ showAccountMessage("Não consegui ler essa foto. Tente outra imagem."); }
    };
    img.onerror=()=>{ URL.revokeObjectURL(url); showAccountMessage("Não consegui ler essa foto. Tente outra imagem."); };
    img.src=url;
  });
  const gravatarBtn=$("#avatar-gravatar");
  if(gravatarBtn) gravatarBtn.onclick=async()=>{
    const status=syncStatus();
    const email=normalizeEmail(status.email || ($("#account-email")||{}).value || "");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      showAccountMessage("Informe seu e-mail primeiro para eu buscar a foto associada a ele.");
      const emailInput=$("#account-email"); if(emailInput) emailInput.focus();
      return;
    }
    gravatarBtn.disabled=true;
    const url=await gravatarUrl(email);
    const probe=new Image();
    probe.onload=()=>{
      gravatarBtn.disabled=false;
      if(!saveAvatar({type:"gravatar",src:url,email})){
        showAccountMessage("Não consegui guardar a foto neste aparelho (armazenamento cheio ou bloqueado).");
        return;
      }
      showAccountMessage("");
      renderAvatar(); refreshMoreAccount(false); renderAvatar();
      toast("📷 Foto do e-mail aplicada!");
    };
    probe.onerror=()=>{
      gravatarBtn.disabled=false;
      showAccountMessage("Não achei foto no Gravatar para esse e-mail. Você pode enviar uma foto do aparelho ou criar uma conta gratuita em gravatar.com com o mesmo e-mail.");
    };
    probe.referrerPolicy="no-referrer";
    probe.src=url;
  };
  const removeBtn=$("#avatar-remove");
  if(removeBtn) removeBtn.onclick=()=>{
    saveAvatar(null);
    showAccountMessage("");
    renderAvatar(); refreshMoreAccount(false); renderAvatar();
    toast("Foto removida. Voltamos às iniciais.");
  };
}

/* ---------- Conta e sincronização (opcional, via sync.js) ---------- */
function syncStatus(){
  return pacoSync ? pacoSync.status() : {
    configured:false, mode:"unconfigured", email:"", syncState:"local",
    pending:false, lastSyncAt:0,
    message:"Conta ainda não configurada: progresso salvo só neste aparelho."
  };
}
function syncPill(status){
  const labels={
    local:"💾 Neste aparelho", synced:"☁️ Sincronizado", pending:"⏳ Para sincronizar",
    syncing:"🔄 Sincronizando…", offline:"📴 Offline", error:"⚠️ Sincronização pendente",
    "auth-required":"🔐 Entre de novo"
  };
  return `<span class="sync-pill sync-${esc(status.syncState)}" id="account-sync-pill">${esc(labels[status.syncState]||labels.local)}</span>`;
}
function lastSyncText(status){
  if(!status.lastSyncAt) return "";
  const when=new Date(status.lastSyncAt).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"});
  return `Última sincronização: ${when}.`;
}
function accountCardHTML(){
  const status=syncStatus();
  const statusBlock=`
    <p class="account-status-line">${syncPill(status)}
      <span id="account-status-text" role="status" aria-live="polite">${esc(status.message||"")}</span>
    </p>
    <p class="muted" id="account-last-sync">${esc(lastSyncText(status))}</p>
    <p class="account-message" id="account-message" role="alert" tabindex="-1"></p>`;

  if(!status.configured){
    return `<section class="card account-card" aria-labelledby="account-title">
      <h2 id="account-title" tabindex="-1">${icon('cloud')} Conta e sincronização</h2>
      ${statusBlock}
      <p>Por enquanto, seu progresso fica <b>só neste aparelho</b>, como convidado — e continua funcionando offline. Quando o Firebase do Paco for configurado, aqui você poderá criar uma conta para o progresso acompanhar você no celular e no computador.</p>
      <p class="muted">Nada muda no seu estudo: conta sempre será opcional.</p>
    </section>`;
  }

  if(status.mode==="switch-pending"){
    return `<section class="card account-card" aria-labelledby="account-title">
      <h2 id="account-title" tabindex="-1">${icon('cloud')} Troca de conta neste aparelho</h2>
      ${statusBlock}
      <div class="feedback" role="alert">
        <p>Você entrou como <b>${esc(status.email)}</b>, mas este aparelho já tem progresso de outra conta. Nada foi misturado ainda. O que o Paco deve fazer?</p>
      </div>
      <div class="account-actions">
        <button class="btn" type="button" data-switch-choice="merge">Juntar os progressos</button>
        <button class="btn btn-blue" type="button" data-switch-choice="replace">Usar só o da nuvem</button>
        <button class="btn btn-ghost" type="button" data-switch-choice="cancel">Cancelar</button>
      </div>
      <p class="muted">“Juntar” soma aulas concluídas sem duplicar XP. “Usar só o da nuvem” guarda o progresso atual em backup neste aparelho antes de trocar.</p>
    </section>`;
  }

  if(status.mode==="signed-in"){
    return `<section class="card account-card" aria-labelledby="account-title">
      <h2 id="account-title" tabindex="-1">${icon('cloud')} Sua conta</h2>
      <p>Conectado como <b>${esc(status.email)}</b>.</p>
      ${avatarBlockHTML(status)}
      ${statusBlock}
      <div class="account-actions">
        <button class="btn btn-blue" id="account-sync-now" type="button">Sincronizar agora</button>
        <button class="btn btn-ghost" id="account-logout" type="button">Sair da conta</button>
      </div>
      <p class="muted">Sair não apaga o progresso deste aparelho: você continua estudando como convidado.</p>
      <hr class="account-divider">
      <h3>Excluir conta</h3>
      <p class="muted">Apaga sua conta e o progresso guardado na nuvem. Isso não tem volta. Se quiser, exporte um backup antes, na área administrativa abaixo.</p>
      <form id="account-delete-form" novalidate>
        <label for="account-delete-password">Sua senha atual</label>
        <input id="account-delete-password" name="password" type="password" autocomplete="current-password" required>
        <label class="check-row" for="account-delete-local">
          <input id="account-delete-local" type="checkbox">
          <span>Também apagar o progresso deste aparelho</span>
        </label>
        <button class="btn btn-danger" id="account-delete" type="submit">Excluir minha conta</button>
      </form>
    </section>`;
  }

  return `<section class="card account-card" aria-labelledby="account-title">
    <h2 id="account-title" tabindex="-1">${icon('cloud')} Salvar progresso na nuvem</h2>
    ${statusBlock}
    <p>Conta é <b>opcional</b>: sem ela, você estuda como convidado neste aparelho. Com conta, XP, aulas, revisão e certificados acompanham você em outros aparelhos — e o app continua funcionando offline.</p>
    ${avatarBlockHTML(status)}
    <form id="account-form" novalidate>
      <label for="account-email">E-mail</label>
      <input id="account-email" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="voce@exemplo.com">
      <label for="account-password">Senha</label>
      <input id="account-password" name="password" type="password" autocomplete="current-password" required aria-describedby="account-password-help">
      <p class="muted" id="account-password-help">Para criar conta, use pelo menos 8 caracteres. Não reutilize a senha do seu e-mail.</p>
      <div class="account-actions">
        <button class="btn" id="account-login" type="submit">Entrar</button>
        <button class="btn btn-blue" id="account-signup" type="button">Criar conta</button>
        <button class="btn btn-ghost" id="account-reset" type="button">Esqueci minha senha</button>
      </div>
    </form>
    <p class="muted">Ao criar conta, guardamos seu e-mail e seu progresso de estudo para sincronizar seus aparelhos. Tema e aulas extras locais continuam só neste aparelho.</p>
  </section>`;
}
function showAccountMessage(message){
  const el=$("#account-message");
  if(!el) return;
  el.textContent=message||"";
  el.classList.toggle("show",!!message);
  if(message) el.focus({preventScroll:true});
}
function setAccountBusy(busy){
  $$(".account-card button, .account-card input").forEach(el=>{ el.disabled=busy; });
  const card=$(".account-card");
  if(card) card.setAttribute("aria-busy",busy?"true":"false");
}
function refreshMoreAccount(focusTitle=true){
  renderMore();
  renderAvatar();
  const title=$("#account-title");
  if(focusTitle && title) title.focus({preventScroll:true});
}
function bindAccountCard(){
  bindAvatarEditor();
  const form=$("#account-form");
  const runAuth=async(action)=>{
    const email=$("#account-email").value;
    const password=$("#account-password").value;
    setAccountBusy(true);
    try{
      const result=action==="signup"
        ? await pacoSync.signUp(email,password)
        : await pacoSync.signIn(email,password);
      refreshMoreAccount();
      toast(result.needsAccountSwitchDecision
        ? "⚠️ Este aparelho tem progresso de outra conta. Escolha o que fazer."
        : "☁️ Conta conectada!");
    }catch(err){
      setAccountBusy(false);
      showAccountMessage(err.userMessage||"Não consegui concluir agora. Tente de novo.");
    }
  };
  if(form){
    form.addEventListener("submit",(e)=>{ e.preventDefault(); runAuth("login"); });
    $("#account-signup").onclick=()=>runAuth("signup");
    $("#account-reset").onclick=async()=>{
      setAccountBusy(true);
      try{
        const result=await pacoSync.sendPasswordReset($("#account-email").value);
        setAccountBusy(false);
        showAccountMessage(result.message);
      }catch(err){
        setAccountBusy(false);
        showAccountMessage(err.userMessage||"Não consegui enviar o e-mail agora. Tente de novo.");
      }
    };
  }
  $$("[data-switch-choice]").forEach(btn=>{
    btn.onclick=async()=>{
      setAccountBusy(true);
      try{
        const result=await pacoSync.resolveAccountSwitch(btn.dataset.switchChoice);
        refreshMoreAccount();
        if(result && result.ok===false) showAccountMessage(syncStatus().message);
      }catch(err){
        setAccountBusy(false);
        showAccountMessage(err.userMessage||"Não consegui concluir a troca de conta.");
      }
    };
  });
  const syncNowBtn=$("#account-sync-now");
  if(syncNowBtn) syncNowBtn.onclick=async()=>{
    setAccountBusy(true);
    const result=await pacoSync.syncNow("manual");
    setAccountBusy(false);
    updateAccountStatusUI(syncStatus());
    if(result && !result.ok) showAccountMessage(syncStatus().message);
  };
  const logoutBtn=$("#account-logout");
  if(logoutBtn) logoutBtn.onclick=()=>{
    if(syncStatus().pending &&
       !confirm("Há progresso ainda não sincronizado. Sair agora mantém tudo neste aparelho e sincroniza na próxima entrada nesta conta. Sair mesmo assim?")) return;
    pacoSync.logout();
    refreshMoreAccount();
    toast("Você saiu. Progresso mantido neste aparelho.");
  };
  const deleteForm=$("#account-delete-form");
  if(deleteForm) deleteForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const eraseLocal=$("#account-delete-local").checked;
    const warning=eraseLocal
      ? "Excluir sua conta, o progresso da nuvem E o progresso deste aparelho? Isso não tem volta."
      : "Excluir sua conta e o progresso da nuvem? O progresso deste aparelho continua aqui, como convidado. Isso não tem volta para a conta.";
    if(!confirm(warning)) return;
    setAccountBusy(true);
    try{
      await pacoSync.deleteAccount($("#account-delete-password").value,{eraseLocal});
      if(eraseLocal) ensureReviewSeed();
      refreshMoreAccount();
      toast("Conta excluída.");
    }catch(err){
      setAccountBusy(false);
      showAccountMessage(err.userMessage||"Não consegui excluir a conta agora. Nada foi apagado sem confirmação do serviço.");
    }
  });
}
function updateAccountStatusUI(status){
  const pill=$("#account-sync-pill");
  if(pill){
    const fresh=document.createElement("span");
    fresh.innerHTML=syncPill(status);
    pill.replaceWith(fresh.firstElementChild);
  }
  const text=$("#account-status-text");
  if(text) text.textContent=status.message||"";
  const last=$("#account-last-sync");
  if(last) last.textContent=lastSyncText(status);
}
let lastSyncState="";
function initPacoSync(){
  if(typeof window==="undefined" || !window.PacoSync) return;
  pacoSync=window.PacoSync.createSyncEngine({
    sanitizeState,
    getState:()=>state,
    applyState:(next)=>{
      state=sanitizeState(next);
      ensureReviewSeed();
      save({fromSync:true});
    },
    backupLocalState:(previous)=>storageSet(BACKUP_KEY,JSON.stringify(previous)),
    resetLocalState:()=>{
      state=defaultState();
      save({fromSync:true});
    },
    onStatus:(status)=>{
      updateAccountStatusUI(status);
      renderAvatar();
      const becameSynced=lastSyncState==="syncing" && status.syncState==="synced";
      lastSyncState=status.syncState;
      if(becameSynced && !activeSession && ["home","learn"].includes(view)){
        navigate(view,{keepHash:true,keepScroll:true});
      }
    }
  });
  pacoSync.init();
  window.addEventListener("online",()=>pacoSync.syncNow("online").catch(()=>{}));
  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState==="visible") pacoSync.syncNow("voltar-aba").catch(()=>{});
    else if(syncStatus().pending) pacoSync.syncNow("sair-aba").catch(()=>{});
  });
}

/* ---------- Mais: busca, subnetting, troféus, admin ---------- */
function renderMore(){
  $("#app").innerHTML=`
  <h1>${icon('trophy')} Mais com o Paco</h1>
  ${accountCardHTML()}
  <section class="card" style="margin-top:1rem">
    <h2>${icon('search')} Buscar conteúdo</h2>
    <label for="search">Buscar aula ou tema</label>
    <input id="search" type="search" placeholder="Ex.: DNS, VLAN, subnetting, OSI…" enterkeyhint="search">
    <div id="search-results" aria-live="polite"></div>
  </section>
  <section class="card" id="subnet-card" style="margin-top:1rem"></section>
  <section style="margin-top:1rem">
    <h2>${icon('trophy')} Sala de troféus</h2>
    <div class="grid" id="certs">
    ${state.certificates.length?state.certificates.map(c=>`
      <article class="cert">
        <div class="paco small" data-paco="celebrate" style="display:flex;justify-content:center"></div>
        <p class="muted">Certificado de conclusão</p>
        <h2>${esc(c.module)}</h2>
        <p>Concedido a <b>${esc(c.name)}</b></p>
        <p class="muted">Data: ${esc(c.date)} · Carga horária estimada: ${c.hours}h<br>Código local de conferência: <b>${esc(c.code)}</b></p>
      </article>`).join("")
      :`<article class="card"><p>👑 Nenhum certificado ainda. Conclua todas as aulas de um módulo para desbloquear o primeiro troféu.</p></article>`}
    </div>
  </section>
  <section class="card" style="margin-top:1rem">
    <h2>${icon('sliders')} Área administrativa local</h2>
    <p class="muted">Nome, aulas extras e tema ficam neste aparelho. Com conta, o progresso de estudo também sincroniza na nuvem.</p>
    <label for="admin-name">Nome do aluno (aparece nos certificados)</label>
    <input id="admin-name" value="${esc(state.name)}" placeholder="Seu nome">
    <button class="btn btn-blue" id="admin-save-name" type="button">Salvar nome</button>
    <hr style="border:1px solid var(--border);margin:1.2rem 0">
    <h3>Aulas extras locais</h3>
    <label for="custom-title">Título da aula extra</label>
    <input id="custom-title" placeholder="Ex.: Revisão de portas famosas">
    <label for="custom-body">Conteúdo</label>
    <textarea id="custom-body" rows="4" placeholder="Escreva sua explicação, analogia ou resumo…"></textarea>
    <button class="btn" id="custom-add" type="button">Adicionar aula extra</button>
    <div id="custom-list" style="margin-top:1rem"></div>
    <hr style="border:1px solid var(--border);margin:1.2rem 0">
    <h3>📊 Estatísticas</h3>
    <div class="stat-row">
      <div class="stat"><b>${state.xp}</b>XP</div>
      <div class="stat"><b>${level()}</b>Nível</div>
      <div class="stat"><b>${effectiveStreak()}</b>Dias seguidos</div>
      <div class="stat"><b>${state.certificates.length}</b>Certificados</div>
    </div>
    <hr style="border:1px solid var(--border);margin:1.2rem 0">
    <h3>💾 Backup do progresso</h3>
    <p class="muted">Exporte um arquivo JSON com XP, aulas, revisão e certificados. Importar substitui o progresso atual (guardamos uma cópia do anterior neste aparelho antes de trocar).</p>
    <p style="display:flex;gap:.7rem;flex-wrap:wrap">
      <button class="btn btn-blue" id="export-progress" type="button">Exportar progresso</button>
      <label class="btn btn-ghost" for="import-progress" style="cursor:pointer">Importar progresso</label>
      <input id="import-progress" type="file" accept="application/json,.json" class="hidden">
    </p>
    <p><button class="btn btn-ghost" id="install-more" type="button">📱 Instalar o app</button></p>
    <p><button class="btn btn-ghost" id="reset-progress" type="button">Apagar progresso deste aparelho</button></p>
  </section>`;
  paintPacos();
  bindAccountCard();
  renderSubnet($("#subnet-card"));

  const search=$("#search"), results=$("#search-results");
  function doSearch(){
    const term=search.value.trim();
    const norm=normalizeText(term);
    if(!norm){ results.innerHTML=""; return; }
    const hits=ALL_LESSONS.filter(l=>normalizeText(l.title+" "+l.moduleTitle+" "+l.theory+" "+l.summary+" "+(l.mistake||"")+" "+(l.practice||"")+" "+(l.deep||[]).flat().join(" ")).includes(norm)).slice(0,8);
    results.innerHTML=hits.length
      ? hits.map(l=>`<p><button class="option" data-open-lesson="${l.id}" type="button">${esc(l.icon)} <b>${esc(l.title)}</b>${isUnlocked(l)?"":" 🔒"}<br><small class="muted">${esc(l.moduleTitle)}${isUnlocked(l)?"":" · bloqueada, conclua a anterior"}</small></button></p>`).join("")
      : `<p class="muted">Nada encontrado para “${esc(term)}”. Tente DNS, IP, VLAN ou OSI.</p>`;
  }
  search.addEventListener("input",doSearch);

  $("#admin-save-name").onclick=()=>{
    state.name=$("#admin-name").value.trim().slice(0,80);
    /* Certificados já emitidos não são reescritos: nome e código ficam
       como estavam na emissão. O nome novo vale para os próximos. */
    save(); toast("✅ Nome salvo para os próximos certificados!"); renderMore();
  };
  function drawCustom(){
    $("#custom-list").innerHTML=state.customLessons.length
      ? state.customLessons.map((c,i)=>`<article class="card" style="margin-bottom:.7rem">
          <h3>${esc(c.title)}</h3><p style="white-space:pre-wrap">${esc(c.body)}</p>
          <button class="btn btn-ghost btn-small" data-del-custom="${i}" type="button">Excluir</button>
        </article>`).join("")
      : `<p class="muted">Nenhuma aula extra ainda.</p>`;
    $$("[data-del-custom]").forEach(b=>b.onclick=()=>{
      state.customLessons.splice(Number(b.dataset.delCustom),1);
      save(); drawCustom();
    });
  }
  drawCustom();
  $("#custom-add").onclick=()=>{
    const title=$("#custom-title").value.trim().slice(0,160), body=$("#custom-body").value.trim().slice(0,8000);
    if(!title||!body){ toast("Preencha título e conteúdo da aula extra."); return; }
    if(state.customLessons.length>=100){ toast("Limite de 100 aulas extras atingido. Exclua alguma para adicionar outra."); return; }
    state.customLessons.push({title,body});
    save(); toast("✅ Aula extra adicionada!"); renderMore();
  };
  $("#export-progress").onclick=()=>{
    const blob=new Blob([serializeProgress()],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download=`redes-com-paco-progresso-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast("💾 Progresso exportado. Guarde o arquivo com carinho!");
  };
  $("#import-progress").onchange=(e)=>{
    const file=e.target.files && e.target.files[0];
    e.target.value="";
    if(!file) return;
    if(file.size>1024*1024){ toast("⚠️ Arquivo grande demais para ser um backup do Paco."); return; }
    file.text().then((text)=>{
      let imported;
      try{ imported=parseProgressImport(text); }
      catch(err){ toast("⚠️ Não reconheci esse arquivo como backup do Paco. Nada foi alterado."); return; }
      const cloudNote=syncStatus().mode==="signed-in"
        ? " Como você está conectado, o importado será juntado com o progresso da nuvem sem apagar aulas nem duplicar XP."
        : "";
      if(!confirm(`Importar progresso com ${imported.xp} XP e ${Object.keys(imported.completed).length} aula(s) concluída(s)? Isso substitui o progresso atual deste aparelho.${cloudNote}`)) return;
      storageSet(BACKUP_KEY,JSON.stringify(state));
      state=imported;
      ensureReviewSeed();
      save();
      toast("✅ Progresso importado! Bem-vindo de volta.");
      navigate("home");
    }).catch(()=>toast("⚠️ Não consegui ler o arquivo. Nada foi alterado."));
  };
  $("#install-more").onclick=()=>{ state.installDismissed=false; save(); promptInstall(); };
  $("#reset-progress").onclick=()=>{
    const signedIn=syncStatus().mode==="signed-in";
    const warning=signedIn
      ? "Apagar o progresso deste aparelho e sair da conta? O progresso guardado na nuvem continua lá e volta quando você entrar de novo. Para apagar a conta e a nuvem, use “Excluir conta” acima."
      : "Apagar XP, aulas concluídas, revisão e certificados deste aparelho? Dica: exporte o progresso antes, se quiser guardar uma cópia.";
    if(confirm(warning)){
      if(signedIn && pacoSync) pacoSync.logout();
      const theme=localStorage.getItem("paco-theme");
      state=defaultState(); save();
      if(theme) localStorage.setItem("paco-theme",theme);
      toast("Progresso deste aparelho apagado. O Paco está pronto para recomeçar!");
      navigate("home");
    }
  };
  renderCounters();
}

/* ---------- Tema ---------- */
function applyTheme(){
  const dark=document.documentElement.dataset.theme==="dark";
  const btn=$("#theme-toggle");
  btn.innerHTML=icon(dark?"sun":"moon");
  btn.setAttribute("aria-label",dark?"Ativar modo claro":"Ativar modo noturno");
  document.querySelector('meta[name="theme-color"]').setAttribute("content",dark?"#0d1826":"#f6f8fa");
}
if(typeof document!=="undefined") $("#theme-toggle").addEventListener("click",()=>{
  const dark=document.documentElement.dataset.theme==="dark";
  if(dark) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme="dark";
  try{ localStorage.setItem("paco-theme",dark?"light":"dark"); }catch(e){}
  applyTheme();
});

/* ---------- PWA: atualização com aviso, sem interromper a aula ---------- */
let updateReloadRequested=false;
function showUpdateBanner(worker){
  if(!worker || $("#update-banner")) return;
  const banner=document.createElement("div");
  banner.id="update-banner";
  banner.className="update-banner";
  banner.setAttribute("role","status");
  banner.innerHTML=`<span>✨ Nova versão do Paco disponível.</span>
    <button class="btn btn-small" id="update-apply" type="button">Atualizar</button>
    <button class="btn btn-ghost btn-small" id="update-later" type="button">Depois</button>`;
  document.body.appendChild(banner);
  $("#update-later").onclick=()=>banner.remove();
  $("#update-apply").onclick=()=>{
    /* Só recarrega quando o aluno pede. Se estiver no meio de uma aula
       ou revisão, avisamos antes de trocar a versão. */
    if(activeSession && !confirm("Você está no meio de uma aula ou revisão. Atualizar agora recarrega o app e volta para o início (seu progresso salvo não se perde). Continuar?")) return;
    updateReloadRequested=true;
    worker.postMessage({type:"SKIP_WAITING"});
  };
}
if(typeof navigator!=="undefined" && "serviceWorker" in navigator && typeof location!=="undefined" && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./sw.js").then((registration)=>{
      if(registration.waiting && navigator.serviceWorker.controller) showUpdateBanner(registration.waiting);
      registration.addEventListener("updatefound",()=>{
        const worker=registration.installing;
        if(!worker) return;
        worker.addEventListener("statechange",()=>{
          if(worker.state==="installed" && navigator.serviceWorker.controller) showUpdateBanner(worker);
        });
      });
      document.addEventListener("visibilitychange",()=>{
        if(document.visibilityState==="visible") registration.update().catch(()=>{});
      });
    }).catch(()=>{ /* offline é bônus, não quebra o app */ });
    navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(updateReloadRequested) window.location.reload();
    });
  });
}

/* ---------- Início ---------- */
if(typeof document!=="undefined"){
  paintPacos();
  applyTheme();
  renderAvatar();
  initPacoSync();
  if(ensureReviewSeed()) save(); else renderCounters();
  routeFromHash();
  window.__pacoReady=true;
}

/* Exportações mínimas para os testes automatizados (Node), sem efeito
   no navegador. */
if(typeof module!=="undefined" && module.exports){
  module.exports={
    MODULES,ALL_LESSONS,lessonById,questionIndex,TUTOR,CHECKPOINTS,PACO_SCENES,CCNA_DOMAINS,ccnaCoverage,
    interleaveReviewQueue,recordCalibration,calibrationSummary,moduleMastery,
    esc,todayKey,parseDayKey,addDays,normalizeText,
    sanitizeState,defaultState,serializeProgress,parseProgressImport,
    nextReviewItem,parseIPv4,isValidIPv4,subnetInfo,prefixFromMask,sameNetwork,
    tutorAnswer,tutorScore,validationCode,unitColor,isUnlocked,
    avatarInitials,avatarColor,md5Hex,normalizeEmail,
    getState:()=>state,
    setState:(next)=>{ state=sanitizeState(next); return state; },
    getSyncStatus:()=>syncStatus(),
    awardXP,addXP,effectiveStreak,completedCount,progressPct,level,gems,
    labPingProblems,validateLabDevice,labPath,
    setLabDevices:(devices)=>{ labDevices=devices; return labDevices; },
    getLabDevices:()=>labDevices
  };
}
