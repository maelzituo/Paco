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

/* ---------- Conteúdo: 10 módulos, 41 aulas, 164 questões ---------- */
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

/* Diagramas didáticos SVG por aula (preenchidos nas frentes de conteúdo). */
const LESSON_DIAGRAMS={};
/* Frente 1 — lacunas CCNA 200-301 v2.0: virtualização, CDP/LLDP, Rapid PVST+, HSRP/VRRP, SNMP e Ansible.
   Fragmento de conteúdo para colar no app.js (usa os helpers L e Q já existentes). */
const NEW_LESSONS_F1=[
 {module:"m5",lesson:L("m5l3","Virtualização: vários computadores num só","🧩","Eu, o Paco, já morei em casa sozinho e também em prédio: no prédio, vários apartamentos dividem o mesmo terreno, a mesma portaria e o mesmo encanamento, mas cada um tem sua porta e sua rotina. Virtualizar é isso: vários computadores lógicos morando num servidor físico só, e eu visito cada um pelo seu próprio endereço, como se fossem máquinas separadas.",
  "Virtualização permite rodar vários sistemas isolados sobre um mesmo hardware, gerenciados por um software chamado hipervisor. Cada máquina virtual (VM) tem processador, memória, disco e placa de rede virtuais e seu próprio sistema operacional. Containers são mais leves: compartilham o sistema do host e isolam só a aplicação. Um switch virtual (vSwitch) conecta tudo isso à rede.",
  ["🖥️ Host físico","🧩 Hipervisor","📦 VMs e containers"],
  "Uma empresa troca dez servidores antigos, cada um usando 10% da capacidade, por dois servidores potentes rodando essas dez máquinas como VMs — menos energia, menos espaço e cópia de segurança bem mais fácil.",
  "Hipervisor divide um hardware em várias VMs isoladas; containers dividem o sistema do host. O vSwitch liga esse mundo virtual à rede de verdade.",
  [Q("Uma VM e um container rodam no mesmo servidor. Qual é a diferença central entre eles?",["A VM tem sistema operacional próprio; o container compartilha o sistema do host", "O container tem sistema operacional próprio; a VM compartilha o do host", "Não há diferença, são dois nomes para a mesma coisa"],0,"A VM carrega um sistema operacional completo sobre hardware virtual. O container reaproveita o núcleo do sistema do host e isola só a aplicação e suas bibliotecas — por isso é mais leve e sobe mais rápido."),
   Q("Para que serve o switch virtual (vSwitch) dentro de um host de virtualização?",["Aumentar a memória RAM das VMs", "Substituir o hipervisor quando ele falha", "Conectar as placas de rede virtuais das VMs entre si e à rede física, inclusive separando por VLAN"],2,"O vSwitch é um switch de software: ele recebe os quadros das VMs, pode separá-los por VLAN e os entrega à placa física do host rumo ao restante da rede. Sem ele, a VM ficaria isolada dentro da caixa.")])},
 {module:"m9",lesson:L("m9l3","CDP e LLDP: quem é meu vizinho?","🤝","Eu, o Paco, chego numa rua nova e me apresento na porta de cada vizinho: 'sou o Paco, moro no número tal, meu telefone é este'. CDP e LLDP fazem exatamente isso entre equipamentos de rede: cada switch e roteador anuncia quem é, em qual porta está falando e como ser alcançado, para ninguém precisar adivinhar o mapa da rua.",
  "CDP e LLDP são protocolos de descoberta de vizinhos de camada 2: equipamentos diretamente conectados trocam anúncios periódicos se apresentando. O CDP é proprietário da Cisco; o LLDP é o padrão aberto IEEE 802.1AB, que funciona entre marcas diferentes. Eles mostram nome, modelo, porta local e remota e endereço de gerência do vizinho — ótimo para conferir se a documentação bate com a realidade.",
  ["🔀 Switch se apresenta","🤝 CDP ou LLDP","🔀 Vizinho responde"],
  "O diagrama da empresa diz que o switch do 2º andar liga no roteador pela porta Gi0/1. Com um comando de vizinhos, o técnico descobre que na verdade ele está ligado no switch do 3º andar — o cabo foi trocado numa manutenção e ninguém atualizou o desenho.",
  "CDP (Cisco) e LLDP (padrão aberto) revelam só os vizinhos diretamente conectados. Servem para validar documentação — e devem ser desligados em portas de usuário.",
  [Q("Você roda o comando de vizinhos LLDP num switch e vê três equipamentos. O que essa lista representa?",["Apenas os vizinhos diretamente conectados às portas daquele switch", "Todos os equipamentos da rede inteira", "Os roteadores do caminho até a internet"],0,"CDP e LLDP são protocolos de camada 2 e só enxergam quem está do outro lado do cabo, porta a porta. Para montar o mapa completo, você repete a consulta em cada equipamento."),
   Q("Por que desligar CDP/LLDP nas portas ligadas a computadores de usuários?",["Porque esses protocolos deixam a rede lenta", "Porque usuário não pode saber o próprio endereço IP", "Porque os anúncios revelam modelo, nome, IP de gerência e topologia para quem plugar algo ali"],2,"Os anúncios são um cartão de visitas detalhado da infraestrutura. Numa porta de usuário, um invasor pode coletar essas informações para planejar um ataque. Entre switches e roteadores, o benefício supera o risco; na ponta, não.")])},
 {module:"m6",lesson:L("m6l5","Rapid PVST+: loop sem tempestade","🔁","Eu, o Paco, já entrei numa rotatória sem saída: cada volta eu passava pelo mesmo lugar, e atrás de mim vinham cópias minhas fazendo o mesmo, até a rua entupir. Um loop de camada 2 é essa rotatória: o mesmo quadro gira para sempre se multiplicando. O Rapid PVST+ é o guarda de trânsito que fecha uma das entradas de propósito — o caminho continua existindo, mas só abre se o principal cair.",
  "Ligar switches em anel cria redundância, mas também loop: quadros de broadcast giram e se multiplicam até derrubar a rede numa tempestade de broadcast. O Rapid PVST+ resolve elegendo um switch raiz (root bridge) e bloqueando portas redundantes, deixando um único caminho ativo por VLAN. Se um link cai, ele recalcula em segundos e libera o caminho reserva.",
  ["🔀 Switch raiz","✅ Caminho ativo","⛔ Porta bloqueada"],
  "Um funcionário liga as duas pontas de um cabo de rede na parede 'para não perder o fio'. Sem proteção, em minutos a rede do andar inteiro fica lenta e cai; com spanning tree bem configurado, a porta extra é bloqueada e o estrago é contido.",
  "Rapid PVST+ mantém um caminho ativo por VLAN e bloqueia os redundantes, evitando tempestades de broadcast e convergindo em segundos quando algo falha.",
  [Q("Por que um loop de camada 2 é tão destrutivo, a ponto de derrubar a rede?",["Porque o loop apaga os endereços IP dos computadores", "Porque os quadros Ethernet não têm tempo de vida (TTL) e o broadcast gira se multiplicando sem parar", "Porque switches em loop desligam sozinhos por segurança"],1,"Diferente do pacote IP, o quadro Ethernet não carrega um contador de saltos. Num loop, cada broadcast é copiado a cada volta, a tabela de MACs fica instável e os links saturam: é a tempestade de broadcast."),
   Q("Numa rede com Rapid PVST+, uma porta em estado de bloqueio (blocking/alternate) significa que…",["A porta está com defeito e deve ser trocada", "O switch inteiro está fora da rede", "Ela está de reserva: não encaminha dados, mas escuta e assume se o caminho ativo cair"],2,"Bloqueada não é quebrada: é a redundância trabalhando. A porta continua recebendo BPDUs para saber que o caminho reserva existe e entra em ação na falha do caminho principal.")])},
 {module:"m6",lesson:L("m6l6","HSRP e VRRP: gateway que não cai","🛟","Eu, o Paco, sempre saio da minha rua pelo mesmo portão: é o endereço que eu decorei como 'saída'. Se o porteiro some, eu fico preso mesmo com outro portão aberto ao lado, porque ninguém me avisou. HSRP e VRRP colocam dois porteiros dividindo o mesmo portão e o mesmo nome: se um cai, o outro assume na hora, e eu continuo saindo pelo endereço de sempre, sem perceber a troca.",
  "HSRP e VRRP são protocolos de redundância de gateway: dois ou mais roteadores compartilham um IP virtual e um MAC virtual, que os computadores usam como gateway padrão. Um deles fica ativo e encaminha o tráfego; o outro fica de reserva, ouvindo mensagens de 'estou vivo' (hellos). Se o ativo cai, a reserva assume o IP virtual em segundos, sem reconfigurar nenhum computador.",
  ["🛟 Roteador ativo","🎭 IP virtual","💤 Roteador reserva"],
  "Num escritório, o roteador principal queima numa sexta à noite. Como havia um segundo roteador em HSRP assumindo o gateway virtual, na segunda-feira ninguém percebeu nada — os computadores continuaram usando o mesmo gateway de sempre.",
  "Gateway virtual compartilhado: um roteador encaminha, o outro vigia. Na falha, a reserva assume o mesmo IP e MAC, e os hosts nem percebem.",
  [Q("Os computadores de uma rede usam 192.168.1.1 como gateway, mas nenhum roteador tem esse IP configurado na interface. Como isso funciona?",["192.168.1.1 é o IP virtual do grupo HSRP/VRRP, assumido pelo roteador ativo", "É um erro de configuração que precisa ser corrigido", "O switch responde pelo gateway usando ARP"],0,"O IP virtual pertence ao grupo, não a uma interface física. Cada roteador tem seu IP real na mesma rede, e o ativo responde pelo IP e MAC virtuais. É isso que permite a troca sem tocar nos computadores."),
   Q("Qual é a diferença de origem entre HSRP e VRRP?",["HSRP é padrão aberto e VRRP é proprietário da Cisco", "HSRP é proprietário da Cisco (ativo/standby) e VRRP é padrão aberto (master/backup)", "Os dois são proprietários, um da Cisco e outro da Juniper"],1,"HSRP nasceu na Cisco e fala em ativo e standby. VRRP é o padrão aberto do IETF, com master e backup, e funciona entre marcas diferentes. O conceito dos dois é o mesmo: gateway virtual redundante.")])},
 {module:"m9",lesson:L("m9l4","SNMP: o vigia da rede","📡","Eu, o Paco, trabalho melhor quando alguém vigia a rua: um vigia passa de tempos em tempos perguntando 'está tudo bem por aqui?' e anotando as respostas, e cada porteiro tem um caderno com tudo o que aconteceu na sua porta. Se algo grave acontece, o porteiro não espera a ronda: ele apita na hora. SNMP é esse sistema de rondas, cadernos e apitos da rede.",
  "SNMP é o protocolo de monitoramento clássico: um gerente (o sistema de monitoramento) consulta agentes que rodam nos equipamentos. Cada agente expõe uma base de informações chamada MIB, onde cada dado — tráfego de uma interface, erros, tempo ligado — tem um endereço numérico chamado OID. O gerente pergunta periodicamente (polling) e o equipamento avisa na hora quando algo importante acontece (trap).",
  ["🖥️ Gerente","❓ GET / 🚨 trap","🔀 Agente + MIB"],
  "O gráfico de tráfego do link da empresa, que o chefe olha toda manhã, geralmente nasce de consultas SNMP a cada cinco minutos. E quando o link cai de madrugada, é um trap SNMP que acorda o plantão antes dos usuários reclamarem.",
  "Gerente consulta, agente responde com dados da MIB; traps avisam eventos na hora. Versão segura de verdade é a v3, com autenticação e criptografia.",
  [Q("Numa rede monitorada por SNMP, quem guarda os contadores de tráfego de uma interface do switch?",["O gerente, que calcula tudo sozinho", "O servidor DNS", "O agente no próprio switch, que expõe esses valores na MIB para o gerente consultar"],2,"O equipamento conta o que passa pelas suas interfaces e o agente publica esses números na MIB, cada um com seu OID. O gerente só pergunta e transforma as respostas em gráficos e alertas."),
   Q("Por que o SNMPv3 é o recomendado, em vez de v1 ou v2c?",["Porque v1/v2c usam uma 'community' enviada em texto aberto, enquanto a v3 tem autenticação e criptografia por usuário", "Porque é mais rápido que as versões antigas", "Porque as versões antigas não funcionam em switches"],0,"Nas versões antigas, a community funciona como uma senha compartilhada trafegando sem criptografia — quem captura o tráfego lê tudo e, se a community for de escrita, pode até alterar o equipamento. A v3 autentica o usuário e pode criptografar a conversa.")])},
 {module:"m10",lesson:L("m10l4","Ansible: configurar todos de uma vez","🤖","Eu, o Paco, já entreguei o mesmo recado em cinquenta casas, uma por uma, repetindo a mesma frase e torcendo para não trocar nenhuma palavra. Com Ansible, eu escrevo o recado uma vez numa receita, digo em quais casas ele vale, e um mensageiro fiel bate em todas as portas fazendo exatamente o combinado — e se a casa já estiver do jeito pedido, ele nem mexe em nada.",
  "Ansible é uma ferramenta de automação que configura muitos equipamentos a partir de um ponto central, o control node, sem instalar agente nos alvos: ele se conecta por SSH ou API. Você descreve o estado desejado em playbooks escritos em YAML, lista os equipamentos num inventário e usa módulos prontos para cada tarefa. Como ele é idempotente, rodar de novo não duplica nada: só muda o que estiver fora do combinado.",
  ["🎛️ Control node","📜 Playbook YAML","🔀 Vários equipamentos"],
  "A empresa decide trocar o servidor NTP e o banner de login de 80 switches. Em vez de entrar um por um no fim de semana, o analista roda um playbook e em minutos todos ficam iguais — com registro do que mudou em cada um.",
  "Ansible: inventário diz onde, playbook diz o quê, módulos executam. Idempotência garante que repetir a receita não bagunça o que já está certo.",
  [Q("O que significa dizer que o Ansible é idempotente?",["Ele roda cada tarefa duas vezes para confirmar", "Rodar o mesmo playbook de novo só altera o que estiver diferente do estado desejado; o resto fica intacto", "Ele apaga a configuração anterior antes de aplicar a nova"],1,"Idempotência é descrever o resultado final, não os passos cegos. Se o equipamento já está como o playbook pede, nada muda — por isso dá para rodar de novo sem medo de duplicar regras ou quebrar o que funciona."),
   Q("Num projeto com Ansible, qual é o papel do inventário?",["Guardar as senhas dos equipamentos", "Registrar os erros de cada execução", "Listar os equipamentos gerenciados, organizados em grupos, para os playbooks saberem onde agir"],2,"O inventário é a lista de alvos: quais switches e roteadores existem, seus endereços e grupos (por exemplo, 'filiais' e 'matriz'). O playbook diz o que fazer; o inventário diz em quem fazer.")])}
];
const NEW_DEEPENING_F1={
 m5l3:{theory:"Virtualizar é separar o sistema do hardware: em vez de um sistema operacional por servidor físico, um software chamado hipervisor reparte processador, memória, disco e rede entre várias máquinas virtuais, cada uma acreditando ser um computador completo, com sistema e IP próprios. O hipervisor tipo 1 roda direto sobre o hardware, sem sistema operacional no meio, e é o padrão em servidores e nuvem — exemplos são VMware ESXi e Microsoft Hyper-V. O tipo 2 roda como um programa dentro do seu Windows ou Linux, como VirtualBox e VMware Workstation: perfeito para estudar e testar, mas com uma camada a mais no caminho.\n\nContainers seguem outra lógica: eles compartilham o núcleo do sistema do host e isolam apenas a aplicação e suas bibliotecas, então sobem em segundos e cabem dezenas no mesmo servidor, ao custo de um isolamento menor que o da VM. Para a rede, o ponto-chave é o switch virtual, o vSwitch: ele conecta as placas virtuais das VMs entre si e à placa física do host, separando o tráfego por VLAN como um switch de verdade — inclusive, duas VMs no mesmo host podem conversar sem o quadro sequer sair da caixa. Isso muda o trabalho de redes: servidores viram arquivos que se copiam e migram, roteadores e firewalls também podem ser virtuais, e um laboratório inteiro cabe no seu notebook. O preço é que o host vira ponto crítico: se ele cai, caem todas as VMs dele, e disputas por processador e rede entre vizinhos virtuais viram um novo tipo de problema para diagnosticar.",deep:[["Hipervisor tipo 1 x tipo 2","Tipo 1 direto no hardware (servidores e nuvem); tipo 2 dentro de um sistema operacional (estudo e testes no seu PC)."],["VM x container","VM tem sistema completo e isolamento forte; container compartilha o sistema do host, é leve e rápido, mas isola menos."],["vSwitch e VLANs","O switch virtual liga as VMs à rede física e separa o tráfego por VLAN, igual a um switch real."],["Host é ponto crítico","Consolidar economiza, mas a falha do host derruba todas as VMs dele: redundância continua necessária."]],mistake:"Achar que container é só uma 'VM pequenininha com sistema próprio' — ele compartilha o sistema do host, e é exatamente daí que vêm sua leveza e seu isolamento menor.",practice:"Instale o VirtualBox, crie uma VM Linux simples e teste os modos de rede: em NAT, veja o IP que ela recebe; em bridge, veja ela pegar IP da sua rede de casa como um aparelho de verdade. Anote a diferença e faça ping da VM para o seu PC nos dois modos.",extra:Q("Duas VMs no mesmo servidor trocam arquivos muito rápido, e o administrador nota que esse tráfego nem aparece no switch físico da sala. Qual é a explicação mais provável?",["As VMs estão usando a internet para conversar", "O vSwitch do host entrega os quadros entre elas internamente, sem sair pela placa física", "O tráfego está sendo bloqueado pelo firewall"],1,"Quando origem e destino moram no mesmo host e na mesma rede virtual, o vSwitch resolve a entrega por dentro. É eficiente, mas significa que esse tráfego fica invisível para quem só monitora a rede física.")},
 m9l3:{theory:"CDP e LLDP resolvem um problema simples e constante: saber o que está ligado do outro lado de cada cabo. Periodicamente, cada equipamento anuncia em camada 2 uma apresentação com nome do aparelho, modelo, versão de sistema, endereço IP de gerência, capacidades (switch, roteador, telefone) e, crucialmente, qual porta dele está falando com qual porta sua. O CDP é proprietário da Cisco e vem ligado por padrão em muitos equipamentos da marca; o LLDP é o padrão aberto IEEE 802.1AB, entendido por praticamente todos os fabricantes, e em equipamentos Cisco pode precisar ser ativado globalmente antes de funcionar. Com um comando como 'show cdp neighbors detail' ou 'show lldp neighbors detail', você recebe esse cartão de visitas completo de cada vizinho direto.\n\nO uso profissional é validar a realidade contra o papel: conferir se o cabeamento foi feito como o projeto mandava, descobrir um switch esquecido ligado numa sala, identificar a porta certa e corrigir diagramas desatualizados. Mas há o outro lado: esses anúncios entregam de bandeja nome, modelo, versão e IP de gerência da infraestrutura para qualquer um que conecte algo na porta — um prato cheio para um invasor. Por isso a boa prática é manter CDP/LLDP nas ligações entre equipamentos de rede, onde ele ajuda a operar, e desligar nas portas de usuário e em qualquer ponto voltado a quem não deveria mapear a sua rede. E lembre do limite: ele só enxerga o vizinho imediato, não atravessa switches nem mostra rotas; o mapa completo se monta consultando equipamento por equipamento.",deep:[["CDP x LLDP","CDP é Cisco e costuma vir ligado; LLDP é padrão aberto IEEE 802.1AB e funciona entre marcas diferentes."],["O que o anúncio mostra","Nome, modelo, versão, IP de gerência, capacidades e o par de portas local/remota de cada vizinho direto."],["Validar documentação","Comparar vizinhos reais com o diagrama revela cabo trocado, equipamento esquecido e erro de projeto."],["Desligar na ponta","Em porta de usuário, o anúncio vaza topologia e dados da infraestrutura: desligue ali, mantenha entre equipamentos."]],mistake:"Esperar que CDP/LLDP mostre a rede inteira ou o caminho até um destino — ele só apresenta quem está do outro lado do cabo, porta a porta.",practice:"Monte (no Packet Tracer ou num laboratório) dois switches e um roteador ligados entre si, rode os comandos de vizinhos CDP e LLDP em cada um e desenhe o mapa só com o que os comandos mostraram. Depois compare com as ligações reais e anote nome, porta local e porta remota de cada vizinho.",extra:Q("O diagrama oficial diz que o switch SW-ANDAR2 liga direto no roteador principal. Ao consultar os vizinhos no SW-ANDAR2, você vê outro switch, o SW-ANDAR3, na porta que deveria ir ao roteador. Qual é a conclusão correta?",["A ligação real difere do diagrama: há um switch no caminho, e a documentação precisa ser corrigida após confirmar o cabeamento", "O comando está errado e deve ser ignorado", "O roteador foi renomeado para SW-ANDAR3"],0,"CDP/LLDP mostra o vizinho físico real daquela porta. Se ele não bate com o desenho, quem está desatualizado é o desenho — confirme o cabo e atualize a documentação antes de qualquer manutenção.")},
 m6l5:{theory:"Redundância em camada 2 é uma faca de dois gumes: caminhos alternativos entre switches protegem contra a queda de um link, mas criam loops — e loop em Ethernet é desastre, porque o quadro não tem tempo de vida. Um broadcast no anel é copiado a cada volta, a tabela de MACs fica pulando de porta em porta, os links saturam e a rede entra em tempestade de broadcast em segundos. O protocolo spanning tree existe para permitir o anel físico mantendo um único caminho lógico ativo: os switches trocam mensagens chamadas BPDUs, elegem um switch raiz (root bridge, o de menor identificador) e cada outro switch escolhe sua melhor porta rumo à raiz, a root port. Em cada trecho, uma porta fica designated, responsável por encaminhar; as portas redundantes restantes entram em bloqueio, sem encaminhar dados.\n\nO Rapid PVST+ é a evolução rápida e por VLAN desse mecanismo: cada VLAN tem sua própria árvore e sua própria raiz, o que permite balancear caminhos entre VLANs, e a convergência usa negociação ativa entre vizinhos em vez de esperar temporizadores, caindo de dezenas de segundos para poucos segundos quando um link falha. Dois ajustes completam: PortFast faz a porta de um computador final começar a encaminhar imediatamente, sem esperar a negociação, e BPDU Guard desliga essa porta se um switch aparecer nela enviando BPDUs — defesa contra o usuário que pluga um switch e fecha um loop. A raiz deve ser escolhida por você, baixando a prioridade do switch central, não deixada ao acaso do menor MAC.",deep:[["Root bridge","O switch raiz é a referência da árvore: eleito pelo menor identificador (prioridade + MAC), deve ser o central, escolhido de propósito."],["Root, designated e blocking","Root port é o melhor caminho até a raiz; designated encaminha em cada trecho; a redundante bloqueia e fica de reserva."],["Rapid = segundos","O RSTP negocia ativamente com o vizinho e converge em segundos, contra dezenas de segundos do spanning tree clássico."],["PortFast + BPDU Guard","PortFast libera a porta do PC na hora; BPDU Guard desliga a porta se um switch indevido aparecer nela."]],mistake:"Tratar porta bloqueada como defeito e 'consertar' religando cabos até ela encaminhar — o bloqueio é justamente o que impede a tempestade; quem precisa de ajuste é o desenho, não a porta.",practice:"No Packet Tracer, monte três switches em triângulo com um PC em cada ponta. Rode 'show spanning-tree', identifique quem é a raiz, quais portas são root/designated e qual ficou bloqueada. Depois desligue o link ativo e observe a porta bloqueada assumir, anotando quanto tempo o ping entre PCs ficou fora.",extra:Q("Um usuário ligou um switch pequeno debaixo da mesa, conectando dois pontos de rede da parede nele, e a rede do andar começou a travar. A porta do switch da empresa tinha PortFast e BPDU Guard. O que deve acontecer?",["Nada, PortFast impede qualquer problema", "A porta entra em err-disable ao receber BPDUs do switch indevido, contendo o loop naquela porta", "O switch da empresa vira a raiz da rede automaticamente"],1,"PortFast acelera a porta do usuário final, e o BPDU Guard é o vigia: se aparecer BPDU ali, é sinal de switch indevido e risco de loop, então a porta é desligada antes que a tempestade se espalhe.")},
 m6l6:{theory:"Todo computador tem um único gateway padrão: se esse roteador cai, a rede local continua viva, mas ninguém sai dela. HSRP e VRRP eliminam esse ponto fraco criando um roteador virtual: dois ou mais roteadores reais, cada um com seu IP na mesma rede, compartilham um IP virtual e um MAC virtual, e é esse endereço virtual que os computadores usam como gateway. Um roteador encaminha o tráfego — ativo no HSRP, master no VRRP — e os demais ficam de reserva (standby/backup), trocando hellos, mensagens de 'estou vivo'. Se os hellos param, a reserva conclui que o ativo caiu e assume o IP e o MAC virtuais em segundos, sem os computadores perceberem.\n\nQuem manda é a prioridade: por padrão vale 100 nos dois protocolos, e vence a maior; em empate, decide o maior IP da interface. O preempt define se um roteador que voltou de uma falha retoma o posto ao recuperar a maior prioridade — no VRRP isso é o comportamento padrão, no HSRP precisa ser ligado. Dá para amarrar a prioridade ao link de saída: se a internet do ativo cai, sua prioridade diminui e a reserva assume. HSRP é proprietário da Cisco; VRRP é o padrão aberto do IETF, entre marcas. Em redes com várias VLANs, um truque comum é criar um grupo por VLAN e alternar quem é o ativo em cada uma, dividindo a carga entre os dois roteadores em vez de deixar um parado.",deep:[["IP e MAC virtuais","Os hosts apontam para o gateway virtual; o roteador ativo responde por ele e a reserva assume os mesmos endereços na falha."],["Prioridade e preempt","Maior prioridade vence (padrão 100). Preempt decide se quem voltou de falha retoma o posto: padrão no VRRP, opcional no HSRP."],["Hellos vigiam a saúde","Mensagens periódicas entre os roteadores detectam a queda do ativo em segundos e disparam a troca."],["HSRP x VRRP","HSRP é Cisco (ativo/standby); VRRP é padrão aberto (master/backup) e mistura marcas na mesma rede."]],mistake:"Configurar o IP virtual também como IP real de uma interface, ou apontar os computadores para o IP real de um dos roteadores — aí a troca automática deixa de proteger justamente quem deveria.",practice:"Desenhe no papel uma rede 192.168.10.0/24 com dois roteadores (IPs reais .2 e .3) e gateway virtual .1. Defina prioridades para o R1 ser o ativo, decida se haverá preempt e escreva o que acontece, passo a passo, quando o R1 desliga e quando ele volta. Se tiver Packet Tracer, monte e teste com ping contínuo de um PC para fora.",extra:Q("Num grupo HSRP, o R1 (prioridade 110) caiu, o R2 (prioridade 100) assumiu e, horas depois, o R1 voltou saudável — mas o R2 continua como ativo. Qual é a explicação mais provável?",["O R1 perdeu a configuração ao desligar", "HSRP nunca devolve o papel de ativo", "O preempt não está configurado no R1, então ele não retoma o posto automaticamente"],2,"Sem preempt, quem assumiu continua ativo mesmo com o roteador de maior prioridade de volta. É um comportamento válido — evita trocas desnecessárias — mas precisa ser uma escolha consciente do projeto.")},
 m9l4:{theory:"SNMP é a linguagem clássica de monitoramento: o gerente coleta, grafica e alerta; um agente roda em cada switch, roteador ou servidor. O agente organiza tudo o que sabe numa base chamada MIB, uma árvore de variáveis em que cada folha tem um endereço numérico único, o OID: tráfego de uma interface, erros, tempo ligado, temperatura. O gerente usa operações de leitura, GET e suas variações de varredura, para perguntar esses valores em intervalos regulares — o polling, tipicamente a cada poucos minutos — e pode usar SET para alterar variáveis permitidas, algo poderoso e perigoso. No sentido contrário, quando acontece um evento importante, como um link cair, o equipamento não espera a próxima ronda: ele envia um trap ao gerente na hora; a variante inform faz o mesmo, mas pede confirmação de recebimento.\n\nA segurança é onde as versões se separam. Nas versões 1 e 2c, o acesso é controlado por uma palavra compartilhada chamada community, que viaja em texto aberto: quem captura o tráfego aprende a 'senha'; a padrão 'public' é conhecida por todos. A versão 3 corrige isso com usuários de verdade, autenticação e criptografia, e é a que deve ser usada. Na operação, polling e trap se completam: o polling constrói o histórico e os gráficos de tendência, mas pode perder um evento rápido entre consultas; o trap avisa na hora, mas sem confirmação pode se perder — daí o inform. Boas práticas: acesso somente leitura sempre que possível, restringir quais IPs podem consultar o agente e trocar qualquer community padrão.",deep:[["Gerente, agente e MIB","O gerente coleta e alerta; o agente no equipamento expõe os dados na MIB, cada variável com seu OID."],["GET, SET, trap e inform","GET lê, SET altera, trap avisa um evento sem confirmação e inform avisa pedindo confirmação."],["Polling x trap","Polling gera histórico e gráficos; trap avisa o evento na hora. Um complementa o outro."],["v1/v2c x v3","Community em texto aberto nas versões antigas; v3 traz autenticação e criptografia por usuário."]],mistake:"Deixar a community padrão 'public' ativa e ainda por cima com permissão de escrita — é entregar a chave de leitura, e às vezes de alteração, do equipamento para qualquer um na rede.",practice:"Num laboratório ou Packet Tracer, ative SNMP somente leitura num switch e anote três OIDs que você consultaria (por exemplo, tráfego de entrada e saída de uma interface e tempo de atividade). Monte uma tabelinha com OID, o que ele mede e de quanto em quanto tempo você faria polling, justificando cada intervalo.",extra:Q("Um link importante caiu e voltou em menos de um minuto, entre dois pollings de cinco minutos, e o gráfico de monitoramento nem registrou o evento. O que faltou nessa estratégia?",["Traps ou informs do equipamento, que avisam o evento no momento em que ele acontece", "Polling mais rápido é a única solução possível", "Um servidor DNS secundário"],0,"Polling enxerga o estado nos instantes da consulta e pode perder eventos curtos. Trap/inform existe para isso: o próprio equipamento avisa a queda na hora, e o inform ainda confirma que o aviso chegou.")},
 m10l4:{theory:"Configurar na mão, um por um, funciona até a rede crescer: aí o mesmo comando em dezenas de switches vira horas — e cada um fica um pouco diferente. O Ansible ataca isso a partir de um ponto central, o control node, que se conecta aos equipamentos gerenciados sem instalar agente neles — em rede, normalmente via SSH usando módulos próprios para cada fabricante. Três peças organizam o trabalho: o inventário lista os equipamentos e os agrupa (matriz, filiais, switches de acesso); o playbook, escrito em YAML legível até para quem não programa, descreve as tarefas na ordem; e os módulos são as ferramentas prontas que sabem executar cada tarefa, como aplicar configuração, coletar informações ou garantir um serviço. Variáveis adaptam o mesmo playbook a cada grupo ou equipamento.\n\nA ideia que separa o Ansible de um script solto é a idempotência: em vez de mandar comandos cegos ('adicione esta linha'), você descreve o estado desejado ('esta linha deve existir'), e a ferramenta só altera o que estiver fora do combinado. Rodar o playbook de novo num equipamento já correto resulta em 'nenhuma mudança', o que torna a automação segura de repetir e auditar pelo relatório de mudanças. Isso não elimina o cuidado profissional: playbook se testa antes em laboratório ou num equipamento só, usa modo de verificação quando disponível, guarda senhas em cofre (Ansible Vault) e fica versionado junto com o inventário, para qualquer mudança ter histórico e volta. Bem usado, 'configurar 80 switches iguais' vira receita revisada, executada em minutos.",deep:[["Control node e inventário","Um ponto central comanda; o inventário lista os equipamentos e grupos que os playbooks vão atingir."],["Playbook em YAML","A receita legível das tarefas, com variáveis para o que muda de um grupo ou equipamento para outro."],["Módulos fazem o trabalho","Ferramentas prontas por tarefa e fabricante, executadas via SSH ou API, sem agente instalado no alvo."],["Idempotência","Descreve o estado desejado e só muda o que estiver fora dele: repetir a receita não duplica nem quebra."]],mistake:"Guardar senha de equipamento em texto aberto dentro do playbook ou do inventário — segredo vai para o cofre (Ansible Vault) e o arquivo versionado guarda só a referência.",practice:"Escreva no papel um mini-projeto: um inventário com três switches fictícios agrupados como 'acesso' e um playbook em YAML (pode ser pseudocódigo fiel ao formato) que garanta o mesmo servidor NTP e o mesmo banner nos três. Ao lado de cada tarefa, anote o que o Ansible relataria na primeira execução e na segunda.",extra:Q("Você roda um playbook que garante o servidor NTP correto em 40 switches. Na primeira vez, 38 aparecem como 'alterados'; na segunda, todos aparecem como 'sem mudança'. Como interpretar esse resultado?",["A segunda execução falhou e precisa ser refeita", "É a idempotência funcionando: depois da primeira aplicação, todos já estavam no estado desejado", "Os switches ignoraram o playbook na segunda vez"],1,"'Sem mudança' na repetição é o sinal de que a rede convergiu para o estado descrito no playbook. É exatamente essa previsibilidade que diferencia automação idempotente de um script que empilha comandos a cada execução.")}
};
const NEW_CHECKPOINTS_F1={
 m5l3:Q("Sem olhar para trás: o que diferencia uma VM de um container?",["O container é sempre mais seguro que a VM", "A VM tem sistema operacional próprio; o container compartilha o sistema do host", "VMs não podem ter endereço IP"],1,"VM carrega um sistema completo sobre hardware virtual; container compartilha o núcleo do host e isola só a aplicação — mais leve, isolamento menor."),
 m6l5:Q("Sem olhar para trás: para que serve a porta bloqueada no Rapid PVST+?",["Ela está quebrada e aguarda troca", "Ela serve só para computadores de usuários", "Ela é o caminho reserva que impede o loop e assume se o caminho ativo cair"],2,"O bloqueio é proposital: mantém um único caminho ativo por VLAN, evitando a tempestade de broadcast, e libera a reserva na falha."),
 m6l6:Q("Sem olhar para trás: o que os computadores usam como gateway num desenho com HSRP ou VRRP?",["Um IP virtual compartilhado pelos roteadores, assumido por quem estiver ativo", "O IP real do roteador mais rápido", "O endereço do switch"],0,"O gateway é o IP virtual do grupo. Na falha do ativo, a reserva assume esse mesmo IP e MAC, e os hosts não precisam mudar nada."),
 m9l3:Q("Sem olhar para trás: CDP e LLDP enxergam o quê, exatamente?",["A rede inteira, de ponta a ponta", "Somente os roteadores da operadora", "Apenas os vizinhos diretamente conectados, porta a porta"],2,"São protocolos de descoberta de camada 2: cada anúncio apresenta quem está do outro lado daquele cabo específico."),
 m9l4:Q("Sem olhar para trás: qual é a diferença entre polling e trap no SNMP?",["Polling só funciona na versão 3 e trap só na versão 1", "Polling é o gerente perguntando de tempos em tempos; trap é o equipamento avisando um evento na hora", "Não há diferença, são sinônimos"],1,"Polling constrói histórico e gráficos; trap/inform avisa o evento no momento em que acontece. Os dois se complementam."),
 m10l4:Q("Sem olhar para trás: rodar o mesmo playbook do Ansible duas vezes seguidas deve…",["Só alterar o que estiver fora do estado desejado — na segunda vez, normalmente nada", "Duplicar todas as configurações", "Apagar a configuração e começar do zero"],0,"Isso é a idempotência: o playbook descreve o estado final, e repetir a receita não bagunça o que já está correto.")
};
const NEW_DIAGRAMS_F1={
 m5l3:{title:"VMs x containers no mesmo host",caption:"VMs levam sistema próprio sobre o hipervisor; containers compartilham o sistema do host — e o vSwitch liga todos à rede.",alt:"Diagrama com dois painéis: à esquerda, duas máquinas virtuais com sistema próprio sobre um hipervisor; à direita, dois containers sobre o sistema compartilhado do host. Embaixo, um switch virtual conecta todos à rede física.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="VMs e containers sobre um host, conectados por switch virtual">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Um servidor, vários sistemas</text>
<rect x="30" y="48" width="280" height="222" rx="12" class="dg-box"/>
<text x="170" y="76" text-anchor="middle" class="dg-text" font-size="17">Máquinas virtuais</text>
<rect x="50" y="90" width="240" height="52" rx="10" class="dg-accent"/>
<text x="170" y="122" text-anchor="middle" class="dg-text" font-size="16">VM 1 · app + SO próprio</text>
<rect x="50" y="152" width="240" height="52" rx="10" class="dg-accent"/>
<text x="170" y="184" text-anchor="middle" class="dg-text" font-size="16">VM 2 · app + SO próprio</text>
<rect x="50" y="214" width="240" height="42" rx="10" class="dg-box2"/>
<text x="170" y="241" text-anchor="middle" class="dg-text" font-size="16">Hipervisor</text>
<rect x="330" y="48" width="280" height="222" rx="12" class="dg-box"/>
<text x="470" y="76" text-anchor="middle" class="dg-text" font-size="17">Containers</text>
<rect x="350" y="90" width="112" height="52" rx="10" class="dg-good"/>
<text x="406" y="122" text-anchor="middle" class="dg-text" font-size="16">App A</text>
<rect x="478" y="90" width="112" height="52" rx="10" class="dg-good"/>
<text x="534" y="122" text-anchor="middle" class="dg-text" font-size="16">App B</text>
<rect x="350" y="152" width="240" height="52" rx="10" class="dg-box2"/>
<text x="470" y="184" text-anchor="middle" class="dg-text" font-size="16">SO do host compartilhado</text>
<rect x="350" y="214" width="240" height="42" rx="10" class="dg-box2"/>
<text x="470" y="241" text-anchor="middle" class="dg-text" font-size="16">Hardware do servidor</text>
<line x1="170" y1="270" x2="170" y2="292" class="dg-line"/>
<line x1="470" y1="270" x2="470" y2="292" class="dg-line"/>
<rect x="30" y="292" width="580" height="48" rx="10" class="dg-accent"/>
<text x="320" y="322" text-anchor="middle" class="dg-text" font-size="16">vSwitch: liga VMs e containers às VLANs e à rede física</text>
</svg>`},
 m9l3:{title:"Vizinhos se apresentando",caption:"Cada equipamento anuncia nome, modelo e porta ao vizinho direto — e a porta do usuário fica sem esse anúncio.",alt:"Diagrama com dois switches e um roteador ligados entre si trocando anúncios CDP e LLDP com nome e porta, e um computador de usuário abaixo com aviso de desligar o protocolo naquela porta.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="Switches e roteador trocando anúncios de vizinhança CDP e LLDP">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Quem está do outro lado do cabo?</text>
<rect x="245" y="46" width="150" height="64" rx="10" class="dg-accent"/>
<text x="320" y="74" text-anchor="middle" class="dg-text" font-size="17">Roteador R1</text>
<text x="320" y="97" text-anchor="middle" class="dg-small" font-size="15">porta Gi0/0</text>
<rect x="40" y="168" width="150" height="72" rx="10" class="dg-box"/>
<text x="115" y="198" text-anchor="middle" class="dg-text" font-size="17">Switch A</text>
<text x="115" y="221" text-anchor="middle" class="dg-small" font-size="15">Gi0/1 · Gi0/2</text>
<rect x="450" y="168" width="150" height="72" rx="10" class="dg-box"/>
<text x="525" y="198" text-anchor="middle" class="dg-text" font-size="17">Switch B</text>
<text x="525" y="221" text-anchor="middle" class="dg-small" font-size="15">porta Gi0/1</text>
<line x1="190" y1="185" x2="262" y2="110" class="dg-line"/>
<line x1="450" y1="185" x2="378" y2="110" class="dg-line"/>
<line x1="190" y1="204" x2="450" y2="204" class="dg-line"/>
<rect x="205" y="168" width="230" height="72" rx="10" class="dg-good"/>
<text x="320" y="196" text-anchor="middle" class="dg-text" font-size="16">CDP/LLDP: “sou o Switch B,</text>
<text x="320" y="220" text-anchor="middle" class="dg-text" font-size="16">modelo X, porta Gi0/1”</text>
<line x1="115" y1="240" x2="115" y2="282" class="dg-dash"/>
<rect x="30" y="282" width="230" height="56" rx="10" class="dg-warn"/>
<text x="145" y="306" text-anchor="middle" class="dg-text" font-size="16">PC do usuário</text>
<text x="145" y="328" text-anchor="middle" class="dg-small" font-size="15">aqui: CDP/LLDP desligado</text>
<text x="450" y="306" text-anchor="middle" class="dg-small" font-size="15">Só vizinho direto,</text>
<text x="450" y="328" text-anchor="middle" class="dg-small" font-size="15">nunca a rede inteira</text>
</svg>`},
 m6l5:{title:"Triângulo sem tempestade",caption:"A raiz organiza a árvore: dois caminhos encaminham e a porta redundante fica bloqueada, de reserva.",alt:"Diagrama em triângulo com um switch raiz no topo e dois switches embaixo. Os enlaces da raiz para cada switch estão ativos e o enlace entre os dois switches de baixo está marcado com um X como porta bloqueada.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="Três switches em triângulo com raiz, caminhos ativos e porta bloqueada">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Um caminho ativo, um de reserva</text>
<rect x="240" y="44" width="160" height="68" rx="10" class="dg-good"/>
<text x="320" y="72" text-anchor="middle" class="dg-text" font-size="17">SW Raiz</text>
<text x="320" y="95" text-anchor="middle" class="dg-small" font-size="15">root bridge</text>
<rect x="60" y="224" width="160" height="68" rx="10" class="dg-box"/>
<text x="140" y="252" text-anchor="middle" class="dg-text" font-size="17">SW2</text>
<text x="140" y="275" text-anchor="middle" class="dg-small" font-size="15">root port p/ raiz</text>
<rect x="420" y="224" width="160" height="68" rx="10" class="dg-box"/>
<text x="500" y="252" text-anchor="middle" class="dg-text" font-size="17">SW3</text>
<text x="500" y="275" text-anchor="middle" class="dg-small" font-size="15">root port p/ raiz</text>
<line x1="255" y1="112" x2="165" y2="224" class="dg-line"/>
<line x1="385" y1="112" x2="475" y2="224" class="dg-line"/>
<text x="168" y="158" text-anchor="middle" class="dg-small" font-size="15">designated</text>
<text x="472" y="158" text-anchor="middle" class="dg-small" font-size="15">designated</text>
<line x1="220" y1="258" x2="420" y2="258" class="dg-dash"/>
<line x1="306" y1="242" x2="334" y2="274" class="dg-warn"/>
<line x1="334" y1="242" x2="306" y2="274" class="dg-warn"/>
<rect x="225" y="282" width="190" height="40" rx="10" class="dg-warn"/>
<text x="320" y="307" text-anchor="middle" class="dg-text" font-size="16">porta bloqueada</text>
<text x="140" y="330" text-anchor="middle" class="dg-small" font-size="15">PC: PortFast</text>
<text x="500" y="330" text-anchor="middle" class="dg-small" font-size="15">+ BPDU Guard</text>
</svg>`},
 m6l6:{title:"Dois roteadores, um gateway",caption:"Os PCs apontam para o IP virtual; o ativo encaminha, a reserva vigia pelos hellos e assume o mesmo endereço na falha.",alt:"Diagrama com dois roteadores no topo, um ativo e um de reserva, trocando hellos. No centro, um IP virtual de gateway, e embaixo dois computadores apontando para esse IP virtual.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="HSRP e VRRP com roteador ativo, reserva e IP virtual de gateway">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Gateway virtual compartilhado</text>
<rect x="50" y="52" width="190" height="76" rx="10" class="dg-good"/>
<text x="145" y="82" text-anchor="middle" class="dg-text" font-size="17">R1 · ativo/master</text>
<text x="145" y="106" text-anchor="middle" class="dg-small" font-size="15">prioridade 110</text>
<rect x="400" y="52" width="190" height="76" rx="10" class="dg-box2"/>
<text x="495" y="82" text-anchor="middle" class="dg-text" font-size="17">R2 · standby/backup</text>
<text x="495" y="106" text-anchor="middle" class="dg-small" font-size="15">prioridade 100</text>
<line x1="240" y1="82" x2="400" y2="82" class="dg-dash"/>
<text x="320" y="70" text-anchor="middle" class="dg-small" font-size="15">hellos: “estou vivo”</text>
<line x1="180" y1="128" x2="270" y2="162" class="dg-line"/>
<line x1="460" y1="128" x2="370" y2="162" class="dg-dash"/>
<rect x="215" y="162" width="210" height="66" rx="10" class="dg-accent"/>
<text x="320" y="190" text-anchor="middle" class="dg-text" font-size="17">IP virtual 192.168.1.1</text>
<text x="320" y="214" text-anchor="middle" class="dg-small" font-size="15">+ MAC virtual = gateway</text>
<line x1="265" y1="228" x2="180" y2="276" class="dg-line"/>
<line x1="375" y1="228" x2="460" y2="276" class="dg-line"/>
<rect x="90" y="276" width="160" height="56" rx="10" class="dg-box"/>
<text x="170" y="310" text-anchor="middle" class="dg-text" font-size="16">PC · gw .1</text>
<rect x="390" y="276" width="160" height="56" rx="10" class="dg-box"/>
<text x="470" y="310" text-anchor="middle" class="dg-text" font-size="16">PC · gw .1</text>
<text x="320" y="262" text-anchor="middle" class="dg-small" font-size="15">R1 cai → R2 assume o mesmo .1</text>
</svg>`},
 m9l4:{title:"Gerente pergunta, agente avisa",caption:"O gerente consulta a MIB com GET de tempos em tempos; o equipamento manda trap/inform na hora do evento.",alt:"Diagrama com um gerente SNMP à esquerda e um switch à direita contendo agente e MIB. Setas mostram GET e SET do gerente para o agente e trap e inform do agente para o gerente.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="SNMP com gerente, agente, MIB, GET e trap">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Monitoramento com SNMP</text>
<rect x="36" y="118" width="180" height="92" rx="10" class="dg-accent"/>
<text x="126" y="154" text-anchor="middle" class="dg-text" font-size="17">Gerente SNMP</text>
<text x="126" y="178" text-anchor="middle" class="dg-small" font-size="15">gráficos e alertas</text>
<rect x="36" y="252" width="180" height="62" rx="10" class="dg-warn"/>
<text x="126" y="278" text-anchor="middle" class="dg-text" font-size="16">Use a v3</text>
<text x="126" y="300" text-anchor="middle" class="dg-small" font-size="15">autenticação + cripto</text>
<rect x="380" y="64" width="224" height="232" rx="12" class="dg-box"/>
<text x="492" y="92" text-anchor="middle" class="dg-text" font-size="17">Switch / roteador</text>
<rect x="402" y="106" width="180" height="58" rx="10" class="dg-good"/>
<text x="492" y="141" text-anchor="middle" class="dg-text" font-size="16">Agente SNMP</text>
<rect x="402" y="182" width="180" height="88" rx="10" class="dg-box2"/>
<text x="492" y="212" text-anchor="middle" class="dg-text" font-size="16">MIB</text>
<text x="492" y="236" text-anchor="middle" class="dg-small" font-size="15">OID: tráfego, erros,</text>
<text x="492" y="256" text-anchor="middle" class="dg-small" font-size="15">tempo ligado…</text>
<line x1="216" y1="140" x2="380" y2="140" class="dg-line"/>
<polygon points="380,140 362,132 362,148" class="dg-accent"/>
<text x="298" y="126" text-anchor="middle" class="dg-small" font-size="15">GET / SET (polling)</text>
<line x1="380" y1="196" x2="216" y2="196" class="dg-dash"/>
<polygon points="216,196 234,188 234,204" class="dg-warn"/>
<text x="298" y="222" text-anchor="middle" class="dg-small" font-size="15">trap/inform: “link caiu!”</text>
</svg>`},
 m10l4:{title:"Uma receita, vários equipamentos",caption:"O control node lê inventário e playbook e aplica a mesma tarefa em todos os equipamentos, mudando só o que estiver fora do combinado.",alt:"Diagrama com playbook YAML e inventário alimentando um control node Ansible à esquerda, que se conecta por SSH a três equipamentos à direita aplicando a mesma tarefa.",svg:`<svg viewBox="0 0 640 360" role="img" aria-label="Ansible com control node, playbook, inventário e vários equipamentos">
<text x="320" y="30" text-anchor="middle" class="dg-title" font-size="19">Automação com Ansible</text>
<rect x="36" y="48" width="196" height="66" rx="10" class="dg-box2"/>
<text x="134" y="76" text-anchor="middle" class="dg-text" font-size="16">Playbook YAML</text>
<text x="134" y="98" text-anchor="middle" class="dg-small" font-size="15">estado desejado</text>
<rect x="36" y="246" width="196" height="66" rx="10" class="dg-box2"/>
<text x="134" y="274" text-anchor="middle" class="dg-text" font-size="16">Inventário</text>
<text x="134" y="296" text-anchor="middle" class="dg-small" font-size="15">onde aplicar</text>
<line x1="134" y1="114" x2="134" y2="142" class="dg-line"/>
<line x1="134" y1="246" x2="134" y2="218" class="dg-line"/>
<rect x="36" y="142" width="196" height="76" rx="10" class="dg-accent"/>
<text x="134" y="174" text-anchor="middle" class="dg-text" font-size="17">Control node</text>
<text x="134" y="198" text-anchor="middle" class="dg-small" font-size="15">Ansible, sem agente</text>
<line x1="232" y1="162" x2="424" y2="84" class="dg-line"/>
<line x1="232" y1="180" x2="424" y2="180" class="dg-line"/>
<line x1="232" y1="198" x2="424" y2="276" class="dg-line"/>
<text x="328" y="150" text-anchor="middle" class="dg-small" font-size="15">SSH + módulos</text>
<rect x="424" y="48" width="180" height="72" rx="10" class="dg-good"/>
<text x="514" y="90" text-anchor="middle" class="dg-text" font-size="16">Switch matriz</text>
<rect x="424" y="144" width="180" height="72" rx="10" class="dg-good"/>
<text x="514" y="186" text-anchor="middle" class="dg-text" font-size="16">Roteador filial</text>
<rect x="424" y="240" width="180" height="72" rx="10" class="dg-good"/>
<text x="514" y="282" text-anchor="middle" class="dg-text" font-size="16">Switch filial</text>
<text x="328" y="338" text-anchor="middle" class="dg-small" font-size="15">Rodar de novo: só muda o que estiver fora do combinado</text>
</svg>`}
};

// Frente 3 — Aprofundar: questões aplicadas, troubleshooting ramificado e diagramas.
// Fragmento para colar no app.js (usa o helper Q já existente). Não é módulo.
// Parte C: o 6º diagrama é m7l2 (canais Wi-Fi), escolhido por desenhar melhor que SDN/BGP.

// ── PARTE A — 4ª questão aplicada por lição (18 lições) ─────────────────────
const EXTRA_QUESTIONS = {
  m2l1: [Q("Num escritório, o PC pinga o gateway e pinga 8.8.8.8, mas nenhum site abre pelo nome. Usando as camadas do OSI, onde você concentra a investigação?",
    ["Camada de aplicação: o DNS, que traduz nomes, é o suspeito — rede e transporte já responderam",
     "Camada física: trocar o cabo e o switch, porque site que não abre é sinal fraco",
     "Camada de rede: trocar o gateway, porque ping em IP externo não prova nada"],
    0,
    "Ping no gateway e num IP externo prova que físico, enlace e rede estão de pé. Se só o nome falha, o problema mora acima: o serviço de DNS (aplicação). Diagnosticar por camada evita trocar cabo à toa.")],

  m3l2: [Q("Um PC 192.168.1.10/25 tenta falar com a impressora 192.168.1.200/25 no mesmo switch, mas o tráfego vai para o gateway em vez de ir direto. Por quê?",
    ["Porque a máscara /25 divide o bloco em duas redes (.0–.127 e .128–.255): para o PC, a impressora está em outra rede",
     "Porque impressoras sempre exigem gateway, mesmo na mesma rede",
     "Porque o DNS ainda não traduziu o nome da impressora"],
    0,
    "Quem decide 'é da minha rede ou não?' é a máscara, não o switch. Com /25, .10 e .200 caem em sub-redes diferentes, então o PC entrega ao gateway. Se a intenção era uma rede só, a máscara planejada provavelmente era /24.")],

  m3l3: [Q("Você precisa de uma sub-rede para um setor com 50 aparelhos, gastando o menor bloco possível. Qual prefixo escolher?",
    ["/27, porque 32 endereços já acomodam 50 aparelhos com folga",
     "/25, porque só ele passa de 50 hosts úteis",
     "/26, porque são 64 endereços e 62 hosts úteis — o menor bloco que comporta os 50"],
    2,
    "Hosts úteis = endereços do bloco menos rede e broadcast. /27 dá 30 úteis (pouco), /26 dá 62 (cabe e sobra pouco), /25 dá 126 (funciona, mas desperdiça metade do bloco). Subnetting bom é o menor bloco que resolve.")],

  m4l3: [Q("Você acessa um servidor por SSH normalmente e o ping responde, mas o site dele em HTTPS não abre. Qual é a hipótese mais forte?",
    ["O ARP falhou: sem MAC, nenhum protocolo funcionaria — mas o SSH funciona",
     "O serviço web ou a porta 443 estão parados/filtrados: a máquina está viva, quem não responde é aquele serviço",
     "O cabo está rompido e só o SSH passa por sorte"],
    1,
    "Ping e SSH provam que o servidor está alcançável e respondendo. Quando só um serviço falha, investigue o serviço e a porta dele (443 no HTTPS): processo parado, firewall filtrando ou certificado/configuração do servidor web.")],

  m5l1: [Q("Uma sala ganhou 10 PCs novos que precisam conversar entre si e também acessar outra sub-rede da empresa. O switch atual tem portas livres. O que falta para a segunda parte funcionar?",
    ["Um hub, para repetir o tráfego para a outra sub-rede",
     "Um access point, porque sub-rede nova exige Wi-Fi",
     "Um roteador (ou switch camada 3): o switch entrega dentro da LAN, quem liga redes diferentes é o roteamento"],
    2,
    "Switch trabalha com MAC dentro da mesma rede; ele não decide caminho entre sub-redes. Para sair da LAN — outra sub-rede ou internet — é preciso roteamento pelo IP, feito por roteador ou switch L3.")],

  m5l2: [Q("Um galpão ligou um PC a 120 metros de cabo Cat6 e a conexão cai e volta o dia todo. Trocou-se o PC e o problema continuou. Qual correção ataca a causa?",
    ["Usar fibra óptica no trecho longo (ou um switch intermediário): par trançado Ethernet é especificado até 100 m de canal",
     "Trocar o DNS do PC, porque quedas intermitentes são sintoma clássico de DNS",
     "Aumentar a potência do Wi-Fi, para compensar o cabo longo"],
    0,
    "Acima de 100 m o sinal no par trançado degrada e o enlace fica instável — nenhum software conserta física. Fibra leva o sinal longe sem esse limite; um switch no meio também regenera o sinal e reinicia a contagem dos 100 m.")],

  m6l1: [Q("Vendas (VLAN 10, 192.168.10.0/24) e Financeiro (VLAN 20, 192.168.20.0/24) estão no mesmo switch, cada um funcionando internamente, mas um não alcança o outro. O que falta?",
    ["Colocar todas as portas em modo trunk, para as VLANs se misturarem",
     "Roteamento entre VLANs: um roteador ou SVIs num switch camada 3, um gateway para cada VLAN",
     "Dar o mesmo endereço MAC aos dois setores"],
    1,
    "VLAN separa de propósito: mesmo switch, redes isoladas. Para conversarem de forma controlada, o tráfego precisa subir para a camada 3 — SVI no switch L3 ou roteador (router-on-a-stick). Trunk nas portas dos PCs quebraria o isolamento sem resolver o roteamento.")],

  m6l2: [Q("Um roteador tem uma rota estática para a filial pelo link principal. O link caiu, existe um link reserva funcionando, mas o tráfego continua tentando o caminho morto. Qual ajuste resolve sem trocar tudo por protocolo dinâmico?",
    ["Baixar a distância administrativa da rota do link principal, para ela ser ainda mais preferida",
     "Adicionar uma rota estática flutuante pelo link reserva, com distância administrativa maior: ela só entra quando a principal some",
     "Apagar a tabela de rotas e deixar o roteador decidir sozinho"],
    1,
    "Rota estática não percebe sozinha que o caminho morreu. A rota flutuante fica de reserva porque tem distância administrativa maior; quando a principal cai da tabela, ela assume. Se a rede crescer e mudar muito, aí um protocolo dinâmico como OSPF passa a valer o esforço.")],

  m6l3: [Q("Todos na empresa navegam normalmente, mas ninguém de fora consegue acessar o servidor interno 192.168.1.50. Por que o PAT que já funciona para navegar não resolve isso?",
    ["Porque o PAT só cria tradução para conexões iniciadas de dentro; acesso de fora exige regra própria (redirecionamento de porta/DNAT) e liberação no firewall",
     "Porque o servidor precisa de um endereço MAC público",
     "Porque navegar usa UDP e servidor usa TCP, e o PAT só traduz UDP"],
    0,
    "Endereço privado não é roteável na internet, e o PAT monta o mapa de portas quando alguém de dentro sai. Quem bate de fora não tem mapa para seguir. Para publicar um serviço, configure o redirecionamento da porta pública para o servidor interno — e só da porta necessária.")],

  m7l1: [Q("No quarto mais distante do roteador, o celular em 5 GHz vive caindo, mas em 2.4 GHz fica estável, embora mais lento no teste de velocidade. Qual é a explicação?",
    ["A banda de 2.4 GHz tem sinal mais forte porque a senha dela é diferente",
     "O celular está com defeito: 5 GHz deveria ser melhor em qualquer lugar da casa",
     "Frequência menor atravessa paredes e alcança mais longe; 5 GHz é mais rápida de perto, mas perde força com distância e obstáculos"],
    2,
    "É o troca-troca clássico do Wi-Fi: 2.4 GHz = alcance e penetração, menos velocidade e mais interferência; 5/6 GHz = velocidade, menos alcance. Longe do AP, estabilidade em 2.4 GHz costuma ganhar de velocidade teórica em 5 GHz.")],

  m7l2: [Q("Dois APs vizinhos em 2.4 GHz, um no canal 3 e outro no canal 5, deixaram o Wi-Fi lento dos dois lados. Qual plano de canais resolve a briga?",
    ["Colocar os dois no canal 4, para dividirem o mesmo canal em paz",
     "Subir a potência dos dois ao máximo, para um gritar mais alto que o outro",
     "Usar canais que não se sobrepõem, como 1 e 6 (ou 6 e 11): em 2.4 GHz, só 1, 6 e 11 não invadem o vizinho"],
    2,
    "Em 2.4 GHz cada canal ocupa largura e invade os vizinhos próximos: 3 e 5 se sobrepõem parcialmente e viram ruído um para o outro. Canais 1, 6 e 11 são os três que não se sobrepõem. Potência máxima só aumenta a área da briga.")],

  m8l1: [Q("Um firewall tem duas regras nesta ordem: 1) negar qualquer tráfego para o servidor; 2) permitir HTTPS (443) para o servidor. O site continua inacessível de fora. Por quê?",
    ["Porque HTTPS precisa de regra de saída, não de entrada",
     "Porque a primeira regra que casa decide: o bloqueio genérico captura o tráfego antes de a liberação do 443 ser lida",
     "Porque firewall não entende números de porta"],
    1,
    "Em ACLs e firewalls, a ordem importa: vale a primeira regra que combina com o pacote. A liberação específica do 443 precisa vir antes do bloqueio genérico — regra certa no lugar errado é regra que nunca age.")],

  m8l2: [Q("As câmeras de segurança (IoT) estão na mesma rede dos PCs do financeiro. Uma câmera comprometida começou a varrer os PCs. Qual medida reduz esse risco de verdade?",
    ["Isolar as câmeras numa VLAN própria, com firewall liberando só o acesso ao gravador: segmentação limita o estrago",
     "Trocar a senha do Wi-Fi por uma mais longa e manter tudo junto",
     "Ativar o NAT, porque endereço privado já impede qualquer varredura interna"],
    0,
    "Quem está na mesma rede enxerga os vizinhos. Segmentar coloca a IoT num compartimento: mesmo comprometida, ela só alcança o que a regra permite. Senha boa ajuda na porta de entrada, mas não limita o movimento de quem já entrou; e NAT não separa tráfego interno.")],

  m9l1: [Q("Um usuário diz 'a internet caiu'. Você testa: ping no gateway responde, ping em 8.8.8.8 responde, ping em um site pelo nome falha. Qual comando ataca direto a hipótese?",
    ["nslookup no nome do site, para ver se o DNS responde e o que ele devolve",
     "ipconfig /release em todos os PCs da empresa",
     "tracert para a impressora da sala ao lado"],
    0,
    "Gateway e IP externo respondendo mostram que o caminho está de pé; falhar só pelo nome aponta para o DNS. O nslookup interroga o servidor de nomes diretamente e separa 'DNS não responde' de 'DNS responde errado'.")],

  m9l2: [Q("Chega o chamado: 'a rede está lenta'. Antes de mexer em qualquer configuração, qual é o primeiro passo de método?",
    ["Reiniciar roteador, switch e AP de uma vez, para limpar qualquer estado ruim",
     "Trocar o canal do Wi-Fi e o DNS ao mesmo tempo e ver se melhora",
     "Delimitar o problema: quem é afetado, desde quando, no cabo ou no Wi-Fi, em quais horários — e medir antes de mudar"],
    2,
    "Sem delimitar, qualquer mudança é chute: você não sabe se melhorou, nem o que causou. Escopo, tempo e uma medição inicial transformam 'lenta' em hipótese testável — e uma mudança por vez mantém a causa visível.")],

  m10l1: [Q("Um site tem balanceador e dois servidores, mas os dois rodam como VMs no mesmo servidor físico, no mesmo rack. O que acontece com a 'alta disponibilidade' se esse servidor físico falhar?",
    ["Nada: o balanceador assume o lugar dos servidores",
     "Os dois caem juntos: redundância no mesmo ponto de falha não é redundância de verdade",
     "Só cai um, porque VMs nunca compartilham destino"],
    1,
    "Alta disponibilidade exige separar os pontos de falha: máquinas, racks, energia e, na nuvem, zonas de disponibilidade diferentes. Duplicar o serviço dentro do mesmo hospedeiro protege contra a VM travar, não contra o hospedeiro cair.")],

  m10l2: [Q("Uma empresa com dois provedores quer anunciar seu próprio bloco de IPs para a internet e controlar por qual provedor o tráfego entra e sai. Qual protocolo faz esse trabalho?",
    ["OSPF, porque ele calcula o caminho mais barato entre a empresa e os provedores",
     "DHCP, porque ele distribui os endereços do bloco para os provedores",
     "BGP, porque ele troca rotas entre sistemas autônomos — é o protocolo que liga as grandes redes da internet"],
    2,
    "Dentro da empresa, OSPF organiza as rotas internas. Entre redes de donos diferentes (sistemas autônomos), quem anuncia prefixos e aplica política de entrada/saída é o BGP. É assim que o mundo aprende por onde entregar pacotes para aquela empresa.")],

  m4l2: [Q("Criaram uma VLAN nova e os PCs dela não recebem IP, embora o servidor DHCP funcione bem nas outras VLANs. Qual é a causa provável e a correção?",
    ["O DNS não conhece a VLAN nova; basta cadastrar o nome dela",
     "O pedido DHCP nasce em broadcast, que não atravessa o roteador: é preciso um relay DHCP (helper) na interface da VLAN apontando para o servidor",
     "Falta colocar as portas dos PCs em trunk para o broadcast passar"],
    1,
    "O cliente DHCP grita em broadcast na própria rede, e broadcast morre na fronteira da VLAN. O relay (ip helper-address) escuta esse grito no gateway da VLAN e o entrega, já endereçado, ao servidor DHCP em outra rede — sem precisar de um servidor por VLAN.")],
};

// ── PARTE B — Cenários de troubleshooting com decisão ramificada ────────────
// Regra para a UI: exatamente uma opção good:true por passo; opção ruim mostra
// o feedback e deixa tentar de novo, sem punição.
const TROUBLE_SCENARIOS = [
  {
    id: "ts1",
    title: "A rede caiu: por onde você começa?",
    lesson: "m9l2",
    intro: "Segunda-feira, 9h: o escritório inteiro reclama que 'a internet caiu'. Mas a impressora de rede imprime e os arquivos do servidor local abrem normalmente. Você é a pessoa chamada para resolver.",
    steps: [
      {
        prompt: "Rede local funcionando, internet não. Qual é o seu primeiro movimento?",
        options: [
          { text: "Reiniciar roteador, switch e modem de uma vez, para limpar o estado de tudo",
            feedback: "Reiniciar tudo apaga as pistas e derruba até o que funciona (a rede local). Se voltar, você não sabe o que era; se não voltar, perdeu tempo e evidência. Primeiro meça, depois mexa.",
            good: false },
          { text: "Testar em escada: ping no gateway, ping num IP externo (8.8.8.8) e ping num nome de site",
            feedback: "Isso é dividir e conquistar por camadas: cada resposta corta metade do problema. Gateway responde = sua rede está de pé; IP externo responde = caminho para fora existe; nome responde = DNS ok. O primeiro que falhar mostra onde cavar.",
            good: true },
          { text: "Trocar o DNS de todos os PCs para um público e ver se resolve",
            feedback: "DNS é uma hipótese, mas trocar em todo mundo antes de testar é chute com efeito colateral. Um ping pelo nome já diria se o DNS é o problema — sem mudar nada em ninguém.",
            good: false },
        ],
      },
      {
        prompt: "Resultado: gateway responde, mas o ping para 8.8.8.8 falha. A rede local está viva; o caminho para fora, não. E agora?",
        options: [
          { text: "Verificar a WAN do roteador: ele tem IP público? O link com a operadora está de pé? A rota padrão existe?",
            feedback: "O problema mora entre o roteador e a operadora. Conferir o status da WAN separa 'meu equipamento' de 'link da operadora' — e é a evidência que o suporte da operadora vai pedir.",
            good: true },
          { text: "Trocar os cabos de rede de todos os PCs, um por um",
            feedback: "Se os PCs falam com o gateway e com a impressora, os cabos deles estão provados. Trocar o que já funciona não aproxima da causa — o gargalo está na saída, não nas pontas.",
            good: false },
          { text: "Reinstalar o navegador de quem reclamou primeiro",
            feedback: "O escritório inteiro está sem internet e o ping externo falha: não é o navegador de uma pessoa. Delimitar o escopo (todos x um só) evita consertar a máquina errada.",
            good: false },
        ],
      },
      {
        prompt: "A WAN está sem IP e a luz de sinal do modem da operadora está apagada. Qual é a conduta certa?",
        options: [
          { text: "Resetar o roteador para as configurações de fábrica e reconfigurar do zero",
            feedback: "O roteador estava funcionando e a rede local prova isso. Reset de fábrica destrói configurações boas e não acende luz de sinal da operadora — você ganha um segundo problema.",
            good: false },
          { text: "Conferir o cabo que chega ao modem, reiniciar só o modem uma vez e, persistindo, abrir chamado na operadora com o que você mediu",
            feedback: "Uma mudança por vez, no equipamento suspeito: cabo e modem. Se o sinal não volta, é infraestrutura da operadora — e você chega ao suporte com evidência ('LAN ok, WAN sem IP, luz de sinal apagada'), o que encurta muito o atendimento.",
            good: true },
          { text: "Esperar em silêncio até voltar, sem avisar ninguém",
            feedback: "Pode até ser queda da operadora, mas silêncio gera chamados duplicados e gente parada sem plano. Avisar o escritório do que já se sabe também faz parte do conserto.",
            good: false },
        ],
      },
      {
        prompt: "A operadora confirma uma falha na região, com previsão de 2 horas. O escritório precisa continuar trabalhando. O que você faz?",
        options: [
          { text: "Comunicar a causa e a previsão, oferecer um plano B (ex.: 4G para o essencial) e, quando o sinal voltar, validar em escada: gateway, IP externo, nome e um site real",
            feedback: "Troubleshooting também é comunicação e validação. E 'a luz acendeu' não é prova de conserto: repetir os testes que falharam, na mesma ordem, confirma que cada camada voltou — inclusive o DNS.",
            good: true },
          { text: "Declarar o problema resolvido assim que a luz do modem acender",
            feedback: "Luz acesa mostra link, não serviço: pode faltar rota, DNS ou autenticação. Quem declara vitória sem testar recebe o chamado de volta em cinco minutos.",
            good: false },
          { text: "Aproveitar a parada para trocar várias configurações da rede de uma vez",
            feedback: "Janela de crise não é hora de mudança em massa: se algo quebrar depois, ninguém sabe se foi a operadora ou a sua alteração. Mudança boa é uma por vez, registrada.",
            good: false },
        ],
      },
    ],
  },
  {
    id: "ts2",
    title: "Um PC com 169.254 e os outros normais",
    lesson: "m4l2",
    intro: "Só um computador do setor ficou sem rede. No ipconfig, o endereço dele é 169.254.37.12, sem gateway. Os colegas ao lado, no mesmo switch, navegam normalmente.",
    steps: [
      {
        prompt: "O que esse endereço 169.254.x.x já te conta, e qual é o primeiro passo?",
        options: [
          { text: "É um IP válido da empresa; basta configurar o gateway manualmente nele",
            feedback: "169.254.0.0/16 é o endereço que o próprio aparelho se dá quando pede IP ao DHCP e ninguém responde (APIPA). Ele não veio da sua rede — é um sintoma, não uma configuração para completar na mão.",
            good: false },
          { text: "O PC pediu IP ao DHCP e não foi atendido; como os vizinhos funcionam, o problema é local a ele — começo comparando: cabo, porta do switch e o que o ipconfig /all mostra",
            feedback: "Leitura certa do sintoma e do escopo: um só afetado aponta para o caminho dele (cabo, porta, cliente DHCP), não para o servidor que atende todo o resto. Comparar com um vizinho que funciona é o atalho do diagnóstico.",
            good: true },
          { text: "O servidor DHCP caiu para a empresa inteira; reinicio o servidor já",
            feedback: "Se o DHCP tivesse caído, os vizinhos também estariam sem IP ao renovar — e quem acabou de ligar estaria igual. Um só afetado pede investigação local antes de mexer no serviço de todos.",
            good: false },
        ],
      },
      {
        prompt: "O ipconfig /all confirma: DHCP ativado, sem gateway, sem DNS. Qual teste separa 'problema físico/porta' de 'problema no PC'?",
        options: [
          { text: "Testar com cabo e porta conhecidos bons (os do vizinho que funciona), mudando uma coisa por vez e observando a luz de link",
            feedback: "Trocar por peças provadas é o teste mais barato que existe: se com o cabo/porta do vizinho ele pega IP, o culpado era o caminho físico; se continuar 169.254, o problema viajou com o PC. Uma troca por vez mantém a conclusão limpa.",
            good: true },
          { text: "Formatar o PC e reinstalar o sistema",
            feedback: "Formatar é a marreta: demora horas, apaga o estado do usuário e, se o problema for um cabo, o PC formatado continua sem IP. Diagnóstico bom começa pelo teste de dois minutos.",
            good: false },
          { text: "Ampliar a faixa de IPs do servidor DHCP imediatamente",
            feedback: "Faixa esgotada é uma hipótese real — mas ela afetaria qualquer aparelho novo, e mexer no servidor antes de testar o caminho local inverte a ordem. Guarde a hipótese; primeiro o teste local, que é rápido e não afeta ninguém.",
            good: false },
        ],
      },
      {
        prompt: "Com cabo e porta do vizinho, o PC continua em 169.254 — e o PC do vizinho, na porta original, pega IP normalmente. O problema está no próprio PC. Próximo passo?",
        options: [
          { text: "Copiar manualmente o IP, máscara e gateway do vizinho para este PC",
            feedback: "Dois aparelhos com o mesmo IP geram conflito e derrubam os dois — você transforma um problema em dois. IP manual, se for o caso, precisa ser um endereço livre e fora da faixa do DHCP, registrado.",
            good: false },
          { text: "Forçar a renovação (ipconfig /release e /renew) e verificar o serviço cliente DHCP e a configuração do adaptador",
            feedback: "O caminho físico está provado e o servidor atende os outros: sobra o cliente. Renovar força um novo pedido DORA; se nem assim, serviço parado, adaptador com configuração quebrada ou filtro local entram na lista — sempre um teste por vez.",
            good: true },
          { text: "Trocar o servidor DNS configurado no PC",
            feedback: "Sem IP válido não há conversa nenhuma, nem com DNS. DNS é camada acima: primeiro o PC precisa de endereço, máscara e gateway; nome vem depois.",
            good: false },
        ],
      },
      {
        prompt: "O /renew falha: 'não foi possível contatar o servidor DHCP'. Como você fecha o diagnóstico com evidência?",
        options: [
          { text: "Olhar o outro lado: logs e faixa do servidor DHCP, e se a porta/VLAN deste PC tem relay para o servidor — procurando o pedido deste MAC",
            feedback: "Agora sim vale olhar o servidor: o pedido deste aparelho chegou lá? Se não chegou, o caminho (VLAN, relay, filtro na porta) engoliu o broadcast; se chegou e não houve oferta, faixa esgotada ou regra no servidor. Evidência dos dois lados fecha o caso sem chute.",
            good: true },
          { text: "Desistir do DHCP e deixar um IP fixo qualquer, sem registrar",
            feedback: "IP fixo sem registro vira o próximo chamado: um dia o DHCP entrega esse endereço a outro aparelho e nasce um conflito misterioso. Atalho que não é anotado cobra juros.",
            good: false },
          { text: "Trocar o switch inteiro do setor",
            feedback: "O switch está atendendo todos os outros, inclusive na porta original deste PC. Trocar equipamento provado bom é gastar dinheiro para continuar sem saber a causa.",
            good: false },
        ],
      },
    ],
  },
  {
    id: "ts3",
    title: "Wi-Fi lento só num quarto",
    lesson: "m7l2",
    intro: "Na sala, perto do roteador, o Wi-Fi voa. No quarto dos fundos, vídeo trava e chamada cai. O plano de internet é o mesmo para a casa toda — e no cabo, o teste de velocidade bate o contratado.",
    steps: [
      {
        prompt: "Antes de comprar qualquer equipamento, qual medição você faz?",
        options: [
          { text: "Comparar no mesmo aparelho: velocidade e força do sinal perto do roteador e no quarto, anotando banda (2.4 ou 5 GHz) em cada lugar",
            feedback: "Medir nos dois pontos separa 'internet lenta' de 'cobertura fraca': se perto voa e longe arrasta, o problema é o caminho do sinal até o quarto, não o plano nem o provedor. Sem esse número, qualquer compra é aposta.",
            good: true },
          { text: "Comprar o repetidor mais potente da loja e instalar no quarto",
            feedback: "Repetidor instalado onde o sinal já chega fraco repete sinal fraco — e ainda corta a velocidade pela metade ao retransmitir. Primeiro descubra onde o sinal morre; o equipamento vem depois, no lugar certo.",
            good: false },
          { text: "Ligar para a operadora e pedir aumento do plano",
            feedback: "No cabo e perto do roteador a velocidade já bate o contratado: o plano entrega. Pagar mais por velocidade que não atravessa a parede do quarto não resolve a chamada que cai.",
            good: false },
        ],
      },
      {
        prompt: "Resultado: na sala, sinal -45 dBm em 5 GHz e velocidade cheia. No quarto, -78 dBm em 5 GHz e velocidade de um décimo. O que isso significa?",
        options: [
          { text: "O quarto está longe e com paredes no caminho: em 5 GHz o sinal chega fraco demais; é problema de cobertura, não de internet",
            feedback: "dBm mais negativo = sinal mais fraco. -78 dBm é o limite do utilizável: o aparelho gasta o tempo retransmitindo. E 5 GHz, rápida de perto, é justamente a banda que mais sofre com distância e parede.",
            good: true },
          { text: "A senha do Wi-Fi está errada no quarto",
            feedback: "Senha errada não conecta em lugar nenhum — e o aparelho conecta, só fica lento. Sintoma de lentidão com sinal fraco aponta para cobertura, não para autenticação.",
            good: false },
          { text: "O DNS está lento só naquele cômodo",
            feedback: "DNS não conhece cômodos: ele responderia igual na sala e no quarto. Quando o sintoma muda com o lugar, desconfie do sinal — física, não configuração de nome.",
            good: false },
        ],
      },
      {
        prompt: "Confirmada a cobertura fraca, qual intervenção ataca a causa com melhor custo-benefício?",
        options: [
          { text: "Subir a potência do roteador ao máximo e trocar para um canal qualquer",
            feedback: "Potência máxima ajuda o roteador a 'gritar' mais longe, mas o celular continua respondendo baixinho — conversa de Wi-Fi é nos dois sentidos. E canal sem medir interferência é troca no escuro.",
            good: false },
          { text: "Aproximar o AP de um ponto central e alto da casa e testar; se não bastar, adicionar um segundo AP cabeado (ou nó mesh no meio do caminho, onde o sinal ainda é bom)",
            feedback: "Posição é o conserto mais barato que existe: AP no centro, alto e longe de obstáculos encurta o caminho para todos. Persistindo o buraco, um segundo ponto de acesso — de preferência cabeado — leva cobertura de verdade, em vez de repetir sinal fraco.",
            good: true },
          { text: "Forçar todos os aparelhos da casa para 5 GHz, que é a banda rápida",
            feedback: "No quarto, 5 GHz é justamente a que chega morrendo. Para o ponto distante, 2.4 GHz estável costuma entregar mais que 5 GHz caindo — velocidade útil ganha de velocidade teórica.",
            good: false },
        ],
      },
      {
        prompt: "Você reposicionou o AP e o quarto melhorou. Como confirmar que resolveu de verdade — e não criar um problema novo?",
        options: [
          { text: "Olhar as barrinhas de sinal no celular e encerrar",
            feedback: "Barrinha é impressão, não medição: ela não mostra velocidade, latência nem interferência. Quem encerra pela barrinha recebe o chamado de volta na primeira videochamada.",
            good: false },
          { text: "Repetir a mesma medição de antes no quarto (sinal, velocidade, uma chamada real) e conferir os canais: em 2.4 GHz, ficar em 1, 6 ou 11 sem brigar com os vizinhos",
            feedback: "Validar com o mesmo teste que mostrou o problema fecha o ciclo com evidência. E conferir o canal evita trocar 'sinal fraco' por 'interferência': em 2.4 GHz, só 1, 6 e 11 não se sobrepõem.",
            good: true },
          { text: "Aproveitar e trocar senha, canal, banda e nome da rede de uma vez",
            feedback: "Quatro mudanças juntas destroem a evidência: se piorar, qual delas foi? Uma mudança por vez, medida antes e depois, é o que separa ajuste de bagunça.",
            good: false },
        ],
      },
    ],
  },
  {
    id: "ts4",
    title: "O site não abre pelo nome, mas abre pelo IP",
    lesson: "m4l2",
    intro: "Um usuário relata: 'a internet caiu'. Você testa e descobre algo curioso — pingando o IP de um site, responde; pelo nome, o navegador diz que não encontrou o servidor. Outros aparelhos da rede estão iguais.",
    steps: [
      {
        prompt: "IP funciona, nome não. Qual é a leitura correta desse sintoma?",
        options: [
          { text: "A conexão caiu de verdade; o ping no IP é um resíduo do cache",
            feedback: "Ping respondendo é tráfego real indo e voltando agora — a estrada está aberta. Se só o nome falha, quem quebrou foi a 'agenda de contatos' que traduz nome em IP: o DNS.",
            good: false },
          { text: "O caminho de rede está de pé e o suspeito é o DNS: falta traduzir nome em endereço",
            feedback: "Esse é um dos sintomas mais limpos do diagnóstico: IP ok + nome falhando = DNS. Você já cortou cabo, Wi-Fi, gateway e operadora da lista sem trocar uma peça.",
            good: true },
          { text: "O site saiu do ar e tirou o nome do ar junto",
            feedback: "Se o site tivesse caído, o IP também não responderia. E vários nomes falhando ao mesmo tempo, em vários aparelhos, aponta para o serviço de nomes da rede — não para um site específico.",
            good: false },
        ],
      },
      {
        prompt: "Como você confirma a hipótese do DNS com evidência, sem mudar nada ainda?",
        options: [
          { text: "Rodar nslookup no nome do site e comparar: o que o DNS configurado responde (ou se nem responde) contra um resolvedor conhecido",
            feedback: "O nslookup interroga o servidor de nomes diretamente. Se o configurado não responde e um resolvedor conhecido responde, você provou onde está a falha — e já sabe o que consertar, sem chute.",
            good: true },
          { text: "Limpar o cache do navegador de todos os usuários",
            feedback: "Vários aparelhos, vários navegadores, mesmo sintoma: cache local não explica. E limpar cache sem testar o DNS é mexer antes de medir.",
            good: false },
          { text: "Editar o arquivo hosts de cada PC com o IP do site",
            feedback: "Isso contorna um site, num PC, até o IP mudar — e esconde a causa para todos os outros nomes. Remendo em cada máquina é o oposto de consertar o serviço compartilhado.",
            good: false },
        ],
      },
      {
        prompt: "O nslookup mostra: o DNS configurado (entregue pelo DHCP) não responde; um resolvedor público responde na hora. Qual é o conserto certo?",
        options: [
          { text: "Corrigir o servidor DNS que o DHCP entrega (ou consertar esse servidor) e testar primeiro num PC, renovando a configuração dele",
            feedback: "Conserto na fonte: todos recebem o DNS pelo DHCP, então corrigir ali resolve para a rede inteira de uma vez. Testar num PC antes de declarar vitória mantém a mudança sob controle — uma de cada vez, com validação.",
            good: true },
          { text: "Trocar o gateway de todos os PCs",
            feedback: "O gateway está provado: o ping para o IP externo atravessou ele. Trocar peça provada boa só adiciona uma variável nova ao problema.",
            good: false },
          { text: "Reiniciar o switch do setor",
            feedback: "O switch está entregando tráfego — o ping prova. Reiniciar o que funciona derruba quem está trabalhando e não conserta servidor de nomes.",
            good: false },
        ],
      },
      {
        prompt: "Depois da correção, como você encerra o caso?",
        options: [
          { text: "Validar no PC de teste e em outro aparelho: nslookup responde, site abre pelo nome, e registrar a causa e a mudança feita",
            feedback: "Mesmo teste que falhou, agora passando, em mais de um aparelho: é isso que transforma 'acho que voltou' em conserto provado. E o registro faz o próximo chamado parecido durar cinco minutos.",
            good: true },
          { text: "Encerrar assim que um site abrir uma vez no seu PC",
            feedback: "Um sucesso isolado pode ser cache ou sorte. Sem repetir o teste original e conferir outro aparelho, você não sabe se consertou a rede ou só o seu caminho.",
            good: false },
          { text: "Aproveitar para trocar também o provedor de DNS de todos os serviços da empresa",
            feedback: "Problema resolvido não é convite para mudança em massa: cada troca nova é um risco novo, sem necessidade. Encerre, registre, e mude o resto com planejamento.",
            good: false },
        ],
      },
    ],
  },
];

// ── PARTE C — Diagramas SVG didáticos ───────────────────────────────────────
// Classes permitidas: dg-box, dg-box2, dg-accent, dg-good, dg-warn, dg-line,
// dg-dash, dg-text, dg-small, dg-title. viewBox 640x360, texto >= 15px.
const EXTRA_DIAGRAMS = {
  m2l3: {
    title: "Encapsulamento: cada camada embrulha a anterior",
    caption: "Ao descer as camadas, cada uma adiciona seu cabeçalho: portas no transporte, IPs na rede, MACs no enlace — e no destino o desembrulho acontece na ordem inversa.",
    alt: "Diagrama em quatro fileiras mostrando dados sendo embrulhados: primeiro só os dados; depois um cabeçalho TCP na frente formando o segmento; depois um cabeçalho IP formando o pacote; por fim um cabeçalho de enlace com MACs formando o quadro, que vira bits no fio.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Encapsulamento camada a camada">
  <text class="dg-title" x="320" y="34" text-anchor="middle" font-size="22">Encapsulamento: embrulho sobre embrulho</text>
  <line class="dg-line" x1="42" y1="58" x2="42" y2="300"/>
  <polygon class="dg-accent" points="34,300 50,300 42,316"/>
  <rect class="dg-box" x="240" y="52" width="180" height="42" rx="8"/>
  <text class="dg-text" x="330" y="79" text-anchor="middle" font-size="17">Dados</text>
  <text class="dg-small" x="470" y="79" font-size="15">Aplicação</text>
  <rect class="dg-accent" x="150" y="108" width="110" height="42" rx="8"/>
  <text class="dg-text" x="205" y="135" text-anchor="middle" font-size="15">TCP·portas</text>
  <rect class="dg-box" x="260" y="108" width="180" height="42" rx="8"/>
  <text class="dg-text" x="350" y="135" text-anchor="middle" font-size="17">Dados</text>
  <text class="dg-small" x="470" y="135" font-size="15">Segmento</text>
  <rect class="dg-box2" x="110" y="164" width="110" height="42" rx="8"/>
  <text class="dg-text" x="165" y="191" text-anchor="middle" font-size="15">IP·endereços</text>
  <rect class="dg-accent" x="220" y="164" width="110" height="42" rx="8"/>
  <text class="dg-text" x="275" y="191" text-anchor="middle" font-size="16">TCP</text>
  <rect class="dg-box" x="330" y="164" width="160" height="42" rx="8"/>
  <text class="dg-text" x="410" y="191" text-anchor="middle" font-size="17">Dados</text>
  <text class="dg-small" x="515" y="191" font-size="15">Pacote</text>
  <rect class="dg-warn" x="70" y="220" width="110" height="42" rx="8"/>
  <text class="dg-text" x="125" y="247" text-anchor="middle" font-size="16">MACs</text>
  <rect class="dg-box2" x="180" y="220" width="110" height="42" rx="8"/>
  <text class="dg-text" x="235" y="247" text-anchor="middle" font-size="16">IP</text>
  <rect class="dg-accent" x="290" y="220" width="110" height="42" rx="8"/>
  <text class="dg-text" x="345" y="247" text-anchor="middle" font-size="16">TCP</text>
  <rect class="dg-box" x="400" y="220" width="150" height="42" rx="8"/>
  <text class="dg-text" x="475" y="247" text-anchor="middle" font-size="17">Dados</text>
  <text class="dg-small" x="565" y="247" font-size="15">Quadro</text>
  <rect class="dg-box2" x="70" y="284" width="480" height="42" rx="8"/>
  <text class="dg-text" x="310" y="311" text-anchor="middle" font-size="17">0 1 0 1 1 0 0 1 · bits no fio ou no ar</text>
</svg>`,
  },

  m3l3: {
    title: "Subnetting: um /24 fatiado em quatro /26",
    caption: "Pegar 2 bits emprestados dos hosts transforma um /24 em quatro sub-redes /26 de 64 endereços cada — 62 hosts úteis por fatia, porque rede e broadcast não vão para aparelhos.",
    alt: "Diagrama mostrando a rede 192.168.1.0/24 como uma barra no topo, dividida em quatro caixas /26: .0, .64, .128 e .192. Cada caixa mostra a faixa de hosts úteis e o endereço de broadcast, com 62 hosts úteis por sub-rede.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Rede /24 dividida em quatro sub-redes /26">
  <text class="dg-title" x="320" y="34" text-anchor="middle" font-size="22">Um /24 fatiado em quatro /26</text>
  <rect class="dg-box" x="30" y="52" width="580" height="48" rx="8"/>
  <text class="dg-text" x="320" y="82" text-anchor="middle" font-size="18">192.168.1.0/24 · 256 endereços</text>
  <line class="dg-line" x1="100" y1="100" x2="100" y2="132"/>
  <line class="dg-line" x1="250" y1="100" x2="250" y2="132"/>
  <line class="dg-line" x1="400" y1="100" x2="400" y2="132"/>
  <line class="dg-line" x1="550" y1="100" x2="550" y2="132"/>
  <rect class="dg-good" x="30" y="134" width="140" height="140" rx="8"/>
  <text class="dg-text" x="100" y="166" text-anchor="middle" font-size="17">.0/26</text>
  <text class="dg-small" x="100" y="198" text-anchor="middle" font-size="15">hosts .1–.62</text>
  <text class="dg-small" x="100" y="228" text-anchor="middle" font-size="15">broadcast .63</text>
  <text class="dg-small" x="100" y="258" text-anchor="middle" font-size="15">62 úteis</text>
  <rect class="dg-accent" x="180" y="134" width="140" height="140" rx="8"/>
  <text class="dg-text" x="250" y="166" text-anchor="middle" font-size="17">.64/26</text>
  <text class="dg-small" x="250" y="198" text-anchor="middle" font-size="15">hosts .65–.126</text>
  <text class="dg-small" x="250" y="228" text-anchor="middle" font-size="15">broadcast .127</text>
  <text class="dg-small" x="250" y="258" text-anchor="middle" font-size="15">62 úteis</text>
  <rect class="dg-box2" x="330" y="134" width="140" height="140" rx="8"/>
  <text class="dg-text" x="400" y="166" text-anchor="middle" font-size="17">.128/26</text>
  <text class="dg-small" x="400" y="198" text-anchor="middle" font-size="15">hosts .129–.190</text>
  <text class="dg-small" x="400" y="228" text-anchor="middle" font-size="15">broadcast .191</text>
  <text class="dg-small" x="400" y="258" text-anchor="middle" font-size="15">62 úteis</text>
  <rect class="dg-warn" x="480" y="134" width="140" height="140" rx="8"/>
  <text class="dg-text" x="550" y="166" text-anchor="middle" font-size="17">.192/26</text>
  <text class="dg-small" x="550" y="198" text-anchor="middle" font-size="15">hosts .193–.254</text>
  <text class="dg-small" x="550" y="228" text-anchor="middle" font-size="15">broadcast .255</text>
  <text class="dg-small" x="550" y="258" text-anchor="middle" font-size="15">62 úteis</text>
  <text class="dg-text" x="320" y="318" text-anchor="middle" font-size="17">Cada fatia: 64 endereços, 62 hosts úteis</text>
  <text class="dg-small" x="320" y="344" text-anchor="middle" font-size="15">O primeiro endereço é a rede; o último, o broadcast</text>
</svg>`,
  },

  m6l1: {
    title: "VLANs: dois condomínios no mesmo switch",
    caption: "Um switch só, duas redes isoladas: portas access pertencem a uma VLAN, o trunk carrega as duas com marcação 802.1Q, e só o roteamento deixa uma VLAN falar com a outra.",
    alt: "Diagrama com um roteador no topo ligado por um trunk 802.1Q a um switch. Embaixo, dois PCs da VLAN 10 à esquerda e dois PCs da VLAN 20 à direita, separados por uma linha tracejada que indica que não conversam diretamente.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Switch com VLAN 10 e VLAN 20 e trunk para o roteador">
  <text class="dg-title" x="320" y="32" text-anchor="middle" font-size="22">VLANs: dois condomínios, um switch</text>
  <rect class="dg-box2" x="245" y="46" width="150" height="46" rx="8"/>
  <text class="dg-text" x="320" y="75" text-anchor="middle" font-size="17">Roteador / L3</text>
  <line class="dg-line" x1="320" y1="92" x2="320" y2="132"/>
  <text class="dg-small" x="332" y="118" font-size="15">trunk 802.1Q · VLAN 10 + 20</text>
  <rect class="dg-box" x="215" y="134" width="210" height="52" rx="8"/>
  <text class="dg-text" x="320" y="167" text-anchor="middle" font-size="18">Switch</text>
  <line class="dg-good" x1="255" y1="186" x2="95" y2="258"/>
  <line class="dg-good" x1="290" y1="186" x2="225" y2="258"/>
  <line class="dg-accent" x1="350" y1="186" x2="415" y2="258"/>
  <line class="dg-accent" x1="385" y1="186" x2="545" y2="258"/>
  <line class="dg-dash" x1="320" y1="204" x2="320" y2="332"/>
  <rect class="dg-good" x="35" y="260" width="120" height="62" rx="8"/>
  <text class="dg-text" x="95" y="288" text-anchor="middle" font-size="16">PC Vendas</text>
  <text class="dg-small" x="95" y="311" text-anchor="middle" font-size="15">VLAN 10</text>
  <rect class="dg-good" x="165" y="260" width="120" height="62" rx="8"/>
  <text class="dg-text" x="225" y="288" text-anchor="middle" font-size="16">PC Vendas</text>
  <text class="dg-small" x="225" y="311" text-anchor="middle" font-size="15">VLAN 10</text>
  <rect class="dg-accent" x="355" y="260" width="120" height="62" rx="8"/>
  <text class="dg-text" x="415" y="288" text-anchor="middle" font-size="16">PC Suporte</text>
  <text class="dg-small" x="415" y="311" text-anchor="middle" font-size="15">VLAN 20</text>
  <rect class="dg-accent" x="485" y="260" width="120" height="62" rx="8"/>
  <text class="dg-text" x="545" y="288" text-anchor="middle" font-size="16">PC Suporte</text>
  <text class="dg-small" x="545" y="311" text-anchor="middle" font-size="15">VLAN 20</text>
  <text class="dg-small" x="320" y="352" text-anchor="middle" font-size="15">Sem roteamento, uma VLAN não alcança a outra</text>
</svg>`,
  },

  m6l3: {
    title: "NAT/PAT: muitos privados, um público",
    caption: "O PAT troca o endereço privado de cada aparelho pelo único IP público do roteador e usa a porta para saber, na volta, de quem é cada resposta.",
    alt: "Diagrama com três aparelhos internos de endereços privados 192.168.1.10, .11 e .12, cada um com sua porta, ligados a um roteador NAT/PAT. Do outro lado, um servidor na internet vê os três com o mesmo IP público 203.0.113.5, diferenciados pelas portas 50001, 50002 e 50003.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="NAT PAT traduzindo vários endereços privados para um público">
  <text class="dg-title" x="320" y="34" text-anchor="middle" font-size="22">NAT/PAT: muitos privados, um público</text>
  <rect class="dg-box" x="25" y="62" width="185" height="52" rx="8"/>
  <text class="dg-text" x="117" y="86" text-anchor="middle" font-size="16">PC</text>
  <text class="dg-small" x="117" y="107" text-anchor="middle" font-size="15">192.168.1.10:50001</text>
  <rect class="dg-box" x="25" y="140" width="185" height="52" rx="8"/>
  <text class="dg-text" x="117" y="164" text-anchor="middle" font-size="16">Celular</text>
  <text class="dg-small" x="117" y="185" text-anchor="middle" font-size="15">192.168.1.11:50002</text>
  <rect class="dg-box" x="25" y="218" width="185" height="52" rx="8"/>
  <text class="dg-text" x="117" y="242" text-anchor="middle" font-size="16">TV</text>
  <text class="dg-small" x="117" y="263" text-anchor="middle" font-size="15">192.168.1.12:50003</text>
  <line class="dg-line" x1="210" y1="88" x2="278" y2="138"/>
  <line class="dg-line" x1="210" y1="166" x2="278" y2="166"/>
  <line class="dg-line" x1="210" y1="244" x2="278" y2="194"/>
  <rect class="dg-accent" x="280" y="116" width="130" height="100" rx="8"/>
  <text class="dg-text" x="345" y="158" text-anchor="middle" font-size="18">Roteador</text>
  <text class="dg-text" x="345" y="186" text-anchor="middle" font-size="17">NAT / PAT</text>
  <line class="dg-good" x1="410" y1="138" x2="498" y2="112"/>
  <line class="dg-good" x1="410" y1="166" x2="498" y2="166"/>
  <line class="dg-good" x1="410" y1="194" x2="498" y2="220"/>
  <text class="dg-small" x="454" y="96" text-anchor="middle" font-size="15">sai como 203.0.113.5</text>
  <text class="dg-small" x="454" y="122" text-anchor="middle" font-size="15">:50001</text>
  <text class="dg-small" x="454" y="158" text-anchor="middle" font-size="15">:50002</text>
  <text class="dg-small" x="454" y="222" text-anchor="middle" font-size="15">:50003</text>
  <rect class="dg-box2" x="500" y="130" width="118" height="72" rx="8"/>
  <text class="dg-text" x="559" y="161" text-anchor="middle" font-size="16">Servidor</text>
  <text class="dg-small" x="559" y="185" text-anchor="middle" font-size="15">na internet</text>
  <text class="dg-text" x="320" y="316" text-anchor="middle" font-size="17">Mesmo IP público; a porta distingue cada conversa</text>
  <text class="dg-small" x="320" y="342" text-anchor="middle" font-size="15">É a porta que diz ao roteador para quem entregar a resposta</text>
</svg>`,
  },

  m8l1: {
    title: "VPN: um túnel cifrado sobre a internet",
    caption: "A VPN cria um túnel criptografado entre você e a rede da empresa: quem espiona no caminho vê pacotes cifrados, sem ler o conteúdo nem o destino final.",
    alt: "Diagrama com um notebook à esquerda, a internet no meio e a rede da empresa à direita. Duas linhas tracejadas formam um túnel que atravessa a internet ligando o notebook ao servidor interno, com o rótulo dados cifrados dentro do túnel.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Túnel VPN criptografado atravessando a internet">
  <text class="dg-title" x="320" y="34" text-anchor="middle" font-size="22">VPN: túnel cifrado sobre a internet</text>
  <rect class="dg-box" x="25" y="128" width="140" height="84" rx="8"/>
  <text class="dg-text" x="95" y="163" text-anchor="middle" font-size="17">Você</text>
  <text class="dg-small" x="95" y="189" text-anchor="middle" font-size="15">casa ou café</text>
  <rect class="dg-warn" x="245" y="104" width="150" height="132" rx="8"/>
  <text class="dg-text" x="320" y="140" text-anchor="middle" font-size="17">Internet</text>
  <text class="dg-small" x="320" y="222" text-anchor="middle" font-size="15">rede pública</text>
  <rect class="dg-good" x="475" y="128" width="140" height="84" rx="8"/>
  <text class="dg-text" x="545" y="163" text-anchor="middle" font-size="17">Empresa</text>
  <text class="dg-small" x="545" y="189" text-anchor="middle" font-size="15">servidor interno</text>
  <line class="dg-dash" x1="165" y1="150" x2="475" y2="150"/>
  <line class="dg-dash" x1="165" y1="192" x2="475" y2="192"/>
  <text class="dg-text" x="320" y="178" text-anchor="middle" font-size="16">dados cifrados</text>
  <text class="dg-small" x="320" y="84" text-anchor="middle" font-size="15">túnel VPN</text>
  <text class="dg-text" x="320" y="292" text-anchor="middle" font-size="17">Quem espiona no caminho só vê pacotes cifrados</text>
  <text class="dg-small" x="320" y="320" text-anchor="middle" font-size="15">A VPN protege o caminho; não torna um site falso verdadeiro</text>
</svg>`,
  },

  m7l2: {
    title: "Canais Wi-Fi em 2.4 GHz: 1, 6 e 11 não brigam",
    caption: "Em 2.4 GHz cada canal invade os vizinhos próximos; só 1, 6 e 11 ficam lado a lado sem se sobrepor, por isso são o plano clássico para APs vizinhos.",
    alt: "Diagrama de espectro com três barras largas nos canais 1, 6 e 11, separadas sem sobreposição. Atrás, duas barras tracejadas nos canais 3 e 8 mostram como canais intermediários invadem os dois vizinhos ao mesmo tempo.",
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Canais 1, 6 e 11 sem sobreposição em 2.4 GHz">
  <text class="dg-title" x="320" y="34" text-anchor="middle" font-size="22">2.4 GHz: canais 1, 6 e 11 não se sobrepõem</text>
  <rect class="dg-dash" x="140" y="86" width="140" height="170" rx="8"/>
  <rect class="dg-dash" x="340" y="86" width="140" height="170" rx="8"/>
  <text class="dg-small" x="210" y="76" text-anchor="middle" font-size="15">canal 3 invade os dois</text>
  <text class="dg-small" x="410" y="76" text-anchor="middle" font-size="15">canal 8 também</text>
  <rect class="dg-good" x="70" y="110" width="140" height="146" rx="8"/>
  <rect class="dg-accent" x="250" y="110" width="140" height="146" rx="8"/>
  <rect class="dg-box2" x="430" y="110" width="140" height="146" rx="8"/>
  <text class="dg-title" x="140" y="192" text-anchor="middle" font-size="30">1</text>
  <text class="dg-title" x="320" y="192" text-anchor="middle" font-size="30">6</text>
  <text class="dg-title" x="500" y="192" text-anchor="middle" font-size="30">11</text>
  <line class="dg-line" x1="45" y1="256" x2="595" y2="256"/>
  <text class="dg-small" x="140" y="282" text-anchor="middle" font-size="15">canal 1</text>
  <text class="dg-small" x="320" y="282" text-anchor="middle" font-size="15">canal 6</text>
  <text class="dg-small" x="500" y="282" text-anchor="middle" font-size="15">canal 11</text>
  <text class="dg-text" x="320" y="320" text-anchor="middle" font-size="17">APs vizinhos: um em cada canal, sem briga pelo ar</text>
</svg>`,
  },
};


/* ---------- Enriquecimento F2 (2026-12-25): imagens e conteúdo bom ----------
   5 aulas novas (ACL, NAT na configuração, segurança L2, ping/IP fixo com
   caso SIP anonimizado, syslog), diagrama em toda aula, 4ª questão nas
   aulas que tinham 3, 3 cenários novos, flashcards/glossário/cheat sheet.
   IDs existentes intactos; questões novas entram no fim de cada quiz. */
const NEW_LESSONS_F2=[
 {module:"m8",lesson:L("m8l4","ACLs: o porteiro com a lista","🚪","Eu sou o Paco, um pacotinho que chega na portaria do roteador achando que basta ter destino certo para entrar. O porteiro nem olha meu sorriso: ele abre uma lista, lê linha por linha, de cima para baixo, e a primeira linha que combina comigo decide meu destino. Se a linha diz 'permit', eu passo; se diz 'deny', volto para casa sem discussão. E o detalhe mais cruel é que, se nenhuma linha combinar comigo, existe uma última linha invisível no fim da lista que me nega do mesmo jeito. Moral da história: numa ACL, não basta estar na lista, importa em que posição da lista eu apareço.","ACL (Access Control List) é uma lista ordenada de regras permit/deny aplicada a uma interface, na entrada (in) ou na saída (out). A ACL padrão filtra só pelo IP de origem; a estendida filtra por origem, destino, protocolo e portas. O roteador testa as regras de cima para baixo, para na primeira que casa, e no fim existe um deny implícito que bloqueia tudo o que não foi permitido.",["🚪 porteiro lendo a lista de cima para baixo","🎯 padrão = só origem | estendida = origem+destino+porta","⛔ fim da lista: deny implícito invisível"],"Uma empresa quer que só a rede de atendimento 192.168.10.0/24 acesse o servidor de telefonia, e que um serviço interno só aceite registro vindo de um IP autorizado específico. Isso é trabalho de ACL: uma whitelist por IP de origem, em que quem não está explicitamente permitido cai no deny implícito, mesmo com usuário e senha corretos.","ACL é lista ordenada: a primeira regra que casa decide, e o que não casa com nada é negado pelo deny implícito. Padrão filtra origem e vai perto do destino; estendida filtra tudo e vai perto da origem.",[
  Q("Numa ACL, um pacote casa com a regra 10 (deny) e também casaria com a regra 20 (permit). O que acontece?",["Ele é permitido, porque o permit sempre vence o deny","Ele é negado, porque a primeira regra que casa decide e a leitura para ali","Ele é permitido se a regra 20 for mais específica"],1,"A leitura é sequencial e para na primeira combinação: casou na regra 10 com deny, o pacote é descartado e a regra 20 nem é consultada. O erro comum é achar que o roteador 'pesa' as regras ou que permit tem prioridade; não tem. Por isso a ordem das linhas é parte do projeto, e regras mais específicas normalmente vêm antes das genéricas."),
  Q("Qual wildcard mask representa a rede 192.168.10.0/24 numa ACL Cisco?",["255.255.255.0","0.0.0.0","0.0.0.255"],2,"Wildcard é o inverso da máscara de sub-rede: onde a máscara tem 255 (parte fixa), o wildcard tem 0 (confere exatamente); onde a máscara tem 0 (parte livre), o wildcard tem 255 (ignora). Para /24, máscara 255.255.255.0 vira wildcard 0.0.0.255. O erro clássico é colar a máscara normal no comando e criar uma regra que não casa com nada do que se queria."),
  Q("Onde aplicar cada tipo de ACL, como regra geral?",["Padrão perto do destino, estendida perto da origem","Padrão perto da origem, estendida perto do destino","Tanto faz, o resultado é idêntico"],0,"A ACL padrão só enxerga a origem, então, se aplicada perto da origem, ela bloquearia aquele emissor para todos os destinos, inclusive os legítimos; perto do destino, ela barra só o acesso ao alvo protegido. A estendida enxerga destino e porta, então pode (e deve) barrar o tráfego indesejado logo na origem, economizando banda no caminho. Inverter isso é um dos erros mais cobrados em prova e mais vistos em rede real.")
 ])},
 {module:"m6",lesson:L("m6l7","NAT/PAT na configuração","🔀","Eu sou o Paco e moro numa rede privada, com endereço 192.168.10.25, que é como um apelido que só vale dentro do meu prédio. Quando quero sair para a internet, o roteador da portaria troca meu crachá por um endereço público de verdade, anota numa tabela quem eu sou por dentro e com qual porta saí, e só assim as respostas conseguem voltar para mim. Como somos dezenas de pacotinhos dividindo um único IP público, o que nos diferencia lá fora é o número da porta que cada um ganhou na troca. Se o porteiro esquecer de anotar a porta, a resposta volta para o prédio, mas ninguém sabe para qual apartamento entregar.","NAT traduz endereços privados em públicos. O NAT estático faz 1 para 1 fixo, o dinâmico usa um pool de IPs públicos, e o PAT (overload) permite que muitos hosts internos compartilhem um único IP público, diferenciados pela porta de origem. A configuração combina uma ACL que define quem pode traduzir com o comando ip nat inside source, marcando interfaces como inside e outside.",["🏠 inside = rede privada | 🌐 outside = internet","🔀 PAT: muitos internos, 1 IP público, portas diferentes","📋 tabela de tradução guarda o caminho de volta"],"Num escritório, 40 computadores da rede 192.168.10.0/24 acessam a internet pelo único IP público 203.0.113.2 do roteador. Cada conexão ganha uma porta externa distinta na tabela de tradução, e é essa combinação IP público + porta que permite ao roteador entregar cada resposta ao computador certo.","PAT é NAT com overload: uma ACL diz quem traduz, as interfaces são marcadas inside/outside e a tabela de tradução, com as portas, garante o retorno. Sem a palavra overload, só um host por vez usaria o IP público.",[
  Q("O que a palavra overload faz no comando de NAT?",["Aumenta a velocidade da tradução","Desliga a ACL que define quem pode traduzir","Ativa o PAT, permitindo que vários hosts internos compartilhem o mesmo IP público usando portas diferentes"],2,"Sem overload, o NAT dinâmico tenta dar um IP público inteiro para cada host interno; com um único IP público, o primeiro host ocupa e os demais ficam sem tradução. O overload liga a tradução por porta (PAT): todos compartilham o IP e se diferenciam pela porta de origem registrada na tabela. Esquecer essa palavrinha é o erro número um de quem configura NAT pela primeira vez."),
  Q("Na configuração, qual interface deve receber o comando ip nat inside?",["A interface voltada para a rede local (LAN)","A interface voltada para a internet (WAN)","Qualquer uma, o roteador descobre sozinho"],0,"Inside é o lado privado e outside é o lado público; o roteador usa essa marcação para saber em que sentido traduzir. Inverter os dois é um erro silencioso e cruel: os comandos são aceitos, nada traduz, e o técnico perde tempo culpando a operadora. O roteador não 'descobre' nada sozinho: quem define os lados é você."),
  Q("Para que serve a ACL usada junto do NAT, como em 'ip nat inside source list 1 ...'?",["Para bloquear o acesso à internet","Para definir quais endereços internos têm permissão de ser traduzidos","Para escolher o IP público de saída"],1,"A ACL aqui não é firewall: ela é o critério de seleção de quem entra na tradução, por exemplo 'access-list 1 permit 192.168.10.0 0.0.0.255'. Se a rede interna não estiver permitida nessa lista, o tráfego simplesmente não é traduzido e morre no roteador, mesmo com inside, outside e overload perfeitos. Muita gente depura o NAT inteiro e esquece de olhar essa listinha.")
 ])},
 {module:"m8",lesson:L("m8l5","Segurança na camada 2","🛡️","Eu sou o Paco e, dentro do switch, sempre confiei que todo mundo na tomada ao lado era gente boa. Até o dia em que um pacotinho impostor se apresentou como servidor DHCP e começou a distribuir endereços errados para a rede inteira, e outro ficou gritando ARP falso para desviar o tráfego dos colegas. Foi aí que o switch ganhou seguranças de portaria: lista de MACs permitidos em cada porta, carimbo de confiança só nas portas certas e expulsão imediata de quem tenta bagunçar a eleição de raiz do STP. Na camada 2, o perigo não vem de longe: ele senta na porta do lado.","A segurança de camada 2 protege o switch contra ataques locais: port security limita quais MACs podem usar cada porta, DHCP snooping só aceita respostas DHCP de portas confiáveis, Dynamic ARP Inspection valida mensagens ARP contra a tabela do snooping, e BPDU Guard desliga portas de acesso que recebam BPDUs de STP. Cada recurso bloqueia um ataque específico, e juntos eles fecham as portas mais exploradas da LAN.",["🔒 port security: MAC certo na porta certa","🎣 DHCP snooping: só porta trust distribui IP","⚡ BPDU Guard: porta de usuário não fala STP"],"Um funcionário liga um roteador doméstico na tomada da mesa para 'melhorar o Wi-Fi'. Sem proteção, esse roteador vira um servidor DHCP rogue e passa a entregar gateway errado para os colegas. Com DHCP snooping, as respostas DHCP dele, vindas de uma porta untrust, são descartadas e a rede nem percebe a tentativa.","Port security controla quem entra pela porta, DHCP snooping controla quem distribui endereços, DAI valida o ARP e BPDU Guard protege o STP. São defesas locais contra ataques que nascem dentro da própria LAN.",[
  Q("O que acontece quando uma porta com port security em modo violation shutdown recebe um MAC não permitido?",["A porta é desligada (err-disabled) até intervenção ou recuperação configurada","O tráfego do MAC intruso é descartado, mas a porta continua ativa para os demais","O switch apenas gera um log e deixa o tráfego passar"],0,"Shutdown é a reação mais dura: a porta entra em err-disabled e só volta com shutdown/no shutdown manual ou com errdisable recovery configurado. O comportamento de descartar só o intruso mantendo a porta viva é o restrict (que também gera log e contador), e o protect descarta em silêncio. Confundir os três modos faz o técnico esperar um comportamento e colher outro em produção."),
  Q("No DHCP snooping, quais portas devem ser marcadas como trust?",["Todas as portas de usuários, para não atrapalhar ninguém","Nenhuma, o snooping funciona sem trust","A porta que leva ao servidor DHCP legítimo (ou ao uplink em direção a ele)"],2,"Trust é o carimbo de 'daqui pode vir resposta DHCP'. Só a porta em direção ao servidor legítimo recebe esse carimbo; todas as portas de acesso ficam untrust por padrão, e qualquer DHCP Offer/Ack vindo delas é descartado, neutralizando o servidor rogue. Marcar porta de usuário como trust anula a proteção exatamente onde o ataque nasce."),
  Q("Para que serve o BPDU Guard combinado com PortFast?",["Para acelerar o DHCP nas portas de acesso","Para desligar a porta de acesso se ela receber um BPDU, impedindo que um switch não autorizado bagunce o STP","Para limitar a quantidade de MACs por porta"],1,"PortFast faz a porta de usuário subir direto para forwarding, sem esperar o STP, o que é ótimo para PC e péssimo se alguém ligar um switch ali. O BPDU Guard é o cinto de segurança: se chegar um BPDU numa porta que deveria ser só de usuário final, a porta é desligada na hora. Limitar MACs é trabalho do port security, não do BPDU Guard.")
 ])},
 {module:"m9",lesson:L("m9l5","Ping que mente: host inacessível e IP fixo","📞","Eu sou o Paco e um dia tentei visitar o endereço autorizado da rede, mas quem me respondeu na porta fui eu mesmo, com um recado estranho: 'host de destino inacessível'. Ninguém do outro lado falou comigo; minha própria máquina percebeu que o destino não existia na rede local e me devolveu o aviso assinado com o meu próprio IP. Aprendi que nem toda resposta de ping é resposta do destino, e que as estatísticas podem contar esse recado como 'recebido', maquiando uma perda total. Ler quem assinou a resposta vale mais do que contar quantas respostas chegaram.","No ping do Windows, 'Resposta de <seu próprio IP>: Host de destino inacessível' significa que a sua máquina não conseguiu entregar o pacote na rede local, geralmente porque o ARP para o destino ficou sem resposta: o IP não existe ou não está ativo naquele segmento. É diferente de timeout (ninguém respondeu nada) e de uma resposta real, que vem do IP de destino e traz TTL. As estatísticas contam o ICMP de erro como pacote recebido, então '0% de perda' pode esconder 100% de fracasso.",["🪞 resposta assinada pelo seu próprio IP = você falando sozinho","⏱️ timeout = silêncio total | ✅ TTL = resposta real do destino","📊 estatística conta erro ICMP como 'recebido'"],"Um softphone SIP de atendimento só registrava a partir de um IP autorizado da rede 192.168.10.0/24, o final .50, por whitelist de origem no servidor. O PC estava com o IP .49, então o ramal não registrava mesmo com usuário e senha certos. O diagnóstico foi conferir o ipconfig, pingar o .50 para ver se estava livre (host inacessível vindo do próprio PC), assumir o .50 como IP fixo e reabrir o softphone, que registrou na hora.","Quem assina a resposta do ping conta a história: seu próprio IP com 'host inacessível' é o destino ausente na rede local, não uma resposta dele. E serviço com whitelist de origem só aceita registro vindo do IP autorizado, por mais certa que esteja a senha.",[
  Q("O ping retorna 'Resposta de 192.168.10.49: Host de destino inacessível' ao pingar 192.168.10.50, sendo .49 o IP da sua própria máquina. O que isso significa?",["O host .50 respondeu recusando a conexão","A sua própria máquina avisou que não conseguiu alcançar o .50 na rede local, provavelmente porque o ARP não teve resposta e o IP está livre ou inativo","O roteador bloqueou o ping por firewall"],1,"Quem assinou a resposta foi o seu próprio IP, ou seja, foi a sua máquina falando consigo mesma: ela tentou resolver o MAC do .50 via ARP, ninguém respondeu, e ela gerou o ICMP 'host inacessível' localmente. Isso indica destino ausente naquele segmento, e não uma recusa do destino. O erro comum é ler 'Resposta de' e concluir que o host está vivo."),
  Q("As estatísticas mostram 4 enviados, 4 recebidos e 0% de perda, mas todas as respostas foram 'host de destino inacessível'. Qual é a leitura correta?",["A conexão está perfeita, 0% de perda","Houve perda parcial, mas aceitável","Nenhum pacote chegou ao destino: o Windows contou os ICMP de erro como 'recebidos', maquiando o fracasso total"],2,"O contador de recebidos soma qualquer resposta ICMP, inclusive mensagens de erro geradas pela própria máquina. Resultado: 0% de perda no papel e 100% de fracasso na prática. Quem lê só a estatística final é enganado; é preciso ler o corpo das respostas e quem as assinou. Resposta de verdade vem do IP de destino e traz tempo e TTL."),
  Q("Um softphone SIP não registra, mesmo com usuário e senha conferidos, num serviço que só aceita registro de um IP autorizado. Qual é a verificação mais provável de resolver?",["Conferir no ipconfig se o PC está realmente com o IP autorizado; se estiver com outro, testar se o autorizado está livre e assumi-lo","Trocar a senha do ramal várias vezes até registrar","Reinstalar o softphone em outro computador qualquer da rede"],0,"Whitelist por IP de origem é uma ACL no servidor: se o registro não vem do IP autorizado, ele é descartado antes mesmo de a senha ser avaliada, então trocar senha não muda nada. O caminho é conferir o IP atual no ipconfig, pingar o IP autorizado para confirmar que está livre, configurar esse IP fixo no PC e reabrir o softphone. Reinstalar em outro PC só repetiria o problema com outro IP não autorizado.")
 ])},
 {module:"m10",lesson:L("m10l5","Syslog: o diário de bordo da rede","📓","Eu sou o Paco e, por muito tempo, achei que quando algo quebrava na rede, ninguém tinha visto nada. Até descobrir o diário de bordo que o roteador escreve sem parar: cada interface que cai, cada login, cada erro ganha uma linha com data, hora e um carimbo de gravidade. Algumas linhas são só fofoca de rotina, outras são grito de emergência, e o número da severidade me diz qual é qual, com a pegadinha de que número menor significa problema maior. Quem sabe ler esse diário não adivinha o que aconteceu: reconstrói a cena com evidência e horário.","Syslog é o sistema de registro de eventos dos equipamentos de rede. Cada mensagem traz timestamp, facility (a origem, como LINK ou SYS), severidade de 0 a 7 e um mnemônico que resume o evento. As mensagens podem ir para o console, para um buffer interno ou para um servidor syslog central, onde viram evidência histórica para troubleshooting e auditoria.",["🕐 timestamp + facility + severidade + mnemônico","🚨 severidade 0 = emergência | 7 = debug","🗄️ console, buffer ou servidor central"],"Às 14h03 os usuários reclamam que a internet caiu. No servidor syslog, a linha das 14h01 mostra a interface WAN mudando para down com severidade 3, e às 14h02 um aviso de perda de rota. Em vez de chutar, o técnico já sabe quando começou, o que caiu primeiro e onde investigar, mesmo que o equipamento já tenha voltado ao normal.","Syslog registra cada evento com horário, origem e severidade de 0 (emergência) a 7 (debug). Guardar esses registros num servidor central transforma troubleshooting em leitura de evidência, não em adivinhação.",[
  Q("Numa mensagem syslog, o que significa uma severidade 0 comparada a uma severidade 7?",["Severidade 0 é a mais grave (emergência) e 7 é a menos grave (debug): número menor, problema maior","Severidade 7 é a mais grave, porque o número é maior","As duas têm a mesma gravidade, muda só a origem"],0,"A escala é invertida em relação à intuição: 0 é emergência, o sistema inutilizável, e 7 é debug, detalhe fino para diagnóstico. Quem lê achando que número maior é pior vai ignorar justamente os gritos de socorro. Um truque de memória em inglês ajuda: Every Awesome Cisco Engineer Will Need Ice-cream Daily, para Emergency, Alert, Critical, Error, Warning, Notification, Informational e Debug."),
  Q("Qual é a vantagem de enviar os logs para um servidor syslog central em vez de guardar só no buffer do equipamento?",["O buffer guarda mais mensagens que o servidor","O histórico sobrevive a reboot do equipamento, pode ser consultado depois e reúne os eventos de vários dispositivos num lugar só","O servidor deixa o equipamento mais rápido"],1,"Buffer é memória volátil e pequena: reiniciou, perdeu; encheu, sobrescreveu o começo da história justamente quando ela importava. O servidor central guarda o histórico com retenção, permite correlacionar eventos de vários equipamentos pela linha do tempo e serve como evidência mesmo se o dispositivo morrer. Velocidade do equipamento não tem relação com isso."),
  Q("Numa mensagem como '%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down', o que o número 3 indica?",["A facility do evento","A quantidade de vezes que o evento ocorreu","A severidade do evento, neste caso Error"],2,"O formato é %FACILITY-SEVERIDADE-MNEMÔNICO: LINK é a facility (a origem, o subsistema de enlace), 3 é a severidade (Error) e UPDOWN é o mnemônico que resume o evento. Ler a mensagem nessa ordem permite bater o olho e saber quem falou, quão grave é e o que aconteceu, antes mesmo de ler o texto completo.")
 ])}
];
const NEW_DEEPENING_F2={
 m8l4:{theory:"A ACL padrão é a mais simples e a mais limitada: ela só conhece o IP de origem do pacote. As numeradas padrão usam os intervalos 1-99 e 1300-1999, enquanto as estendidas usam 100-199 e 2000-2699; já as nomeadas, criadas com 'ip access-list standard NOME' ou 'ip access-list extended NOME', são mais legíveis, permitem editar e remover linhas individuais e são o padrão recomendado em produção. A estendida enxerga origem, destino, protocolo e portas, o que permite regras finas como 'permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443'. Em qualquer tipo, a lógica é a mesma: leitura de cima para baixo, primeira combinação decide, e um deny implícito invisível fecha a lista. Para liberar um host específico, usa-se 'host 192.168.10.50' ou o wildcard 0.0.0.0; para liberar todo mundo, 'any', equivalente a 0.0.0.0 255.255.255.255.\n\nCriar a ACL não basta: ela só passa a valer quando aplicada a uma interface com 'ip access-group NOME in' ou 'out', e só pode existir uma ACL por interface, por direção e por protocolo. A escolha do ponto de aplicação segue a regra de ouro: padrão perto do destino, porque ela só filtra origem e bloquear cedo demais derrubaria tráfego legítimo para outros destinos; estendida perto da origem, porque ela já sabe o destino e a porta, então descarta o lixo na entrada e poupa banda. Um caso clássico de whitelist é o serviço que só aceita registro ou conexão vinda de um IP de origem autorizado: quem vem de outro IP é descartado pela ACL antes de qualquer autenticação, o que explica o sintoma 'senha certa, mas não conecta'. Para depurar, 'show access-lists' mostra as regras e os contadores de matches, que revelam exatamente qual linha está pegando o tráfego, e 'show ip interface' confirma onde a ACL está aplicada.",deep:[["Wildcard sem medo","Wildcard é o inverso da máscara: 0 significa 'confere este octeto' e 255 significa 'ignora'. Rede /24 vira 0.0.0.255, host único vira 0.0.0.0 (ou a palavra host) e 'any' equivale a 0.0.0.0 255.255.255.255. Trocar máscara por wildcard é o erro que faz a regra não casar com nada."],["Ordem é projeto","A primeira regra que casa decide e encerra a leitura. Regras específicas vêm antes das genéricas, e um 'deny' amplo no topo pode sombrear todos os 'permit' abaixo dele. Ao inserir regra nova numa ACL nomeada, use números de sequência para colocá-la na posição certa, não só no fim."],["Deny implícito","No fim de toda ACL existe um 'deny any' invisível. Se você criar uma ACL só com denies e aplicá-la, bloqueia tudo, inclusive o que queria deixar passar. Toda ACL de bloqueio precisa dos permits do tráfego legítimo, ou do 'permit any' consciente no fim."],["Contadores contam a verdade","'Show access-lists' exibe quantos pacotes casaram com cada linha. Se o contador da linha esperada está zerado e o do deny final cresce, o tráfego está caindo no fim da lista: ou a regra está errada, ou está na posição errada, ou a ACL está aplicada na interface ou direção errada."]],mistake:"Criar a ACL e esquecer de aplicá-la com ip access-group, ou aplicar na direção trocada (in em vez de out). A lista existe, parece certa no show, mas não filtra nada, e o técnico conclui que 'ACL não funciona'. Outro clássico: montar uma ACL só de deny para bloquear um host e derrubar a rede inteira no deny implícito.",practice:"Num laboratório, crie uma ACL nomeada estendida chamada PROTEGE-SERVIDOR permitindo TCP da rede 192.168.10.0/24 para o host 192.168.20.10 na porta 443 e negando o restante para esse servidor com log. Aplique na interface de entrada do roteador com 'ip access-group PROTEGE-SERVIDOR in'. Gere tráfego permitido e proibido, depois rode 'show access-lists' e confira os contadores de cada linha, explicando por que cada pacote caiu onde caiu.",extra:Q("Uma ACL aplicada tem apenas a linha 'deny host 192.168.10.66' e, depois de aplicada, toda a rede perdeu acesso ao destino. Por quê?",["Porque deny de host bloqueia a rede inteira automaticamente","Porque o restante do tráfego não casa com nenhuma linha e cai no deny implícito no fim da ACL","Porque ACL padrão não pode ser aplicada em interface"],1,"A linha nega só o host .66, mas todos os outros pacotes não casam com nenhuma regra e encontram o deny implícito invisível no fim. Faltou um 'permit any' depois do deny para liberar o restante. É o erro mais comum de quem monta ACL pensando só em quem bloquear e esquece que a lista precisa dizer também quem pode passar.")},
 m6l7:{theory:"Existem três sabores de NAT. O estático cria um mapeamento fixo de 1 para 1 entre um IP interno e um IP público, ideal para servidores que precisam ser alcançados de fora, com comandos como 'ip nat inside source static 192.168.10.10 203.0.113.10'. O dinâmico usa um pool de IPs públicos e entrega um endereço inteiro para cada host interno enquanto dura a sessão. O PAT, também chamado de NAT overload, é o que vive em praticamente todo escritório e residência: muitos hosts internos compartilham um único IP público, e a diferenciação é feita pela porta de origem, que o roteador reescreve e registra na tabela de tradução. É por isso que 40 computadores navegam ao mesmo tempo atrás de um único endereço público como 203.0.113.2.\n\nA configuração do PAT segue uma receita de quatro ingredientes: marcar a interface da LAN com 'ip nat inside', marcar a interface da WAN com 'ip nat outside', criar uma ACL padrão permitindo a rede interna que pode traduzir, por exemplo 'access-list 1 permit 192.168.10.0 0.0.0.255', e amarrar tudo com 'ip nat inside source list 1 interface GigabitEthernet0/1 overload', usando a interface de saída quando o IP público é dinâmico. A tabela de tradução guarda, para cada fluxo, o endereço interno local, o interno global (IP público mais porta) e o destino, e é ela que permite entregar cada resposta ao host certo. Para depurar, 'show ip nat translations' mostra os mapeamentos ativos, 'show ip nat statistics' mostra contadores e a configuração resumida, e 'clear ip nat translation *' limpa a tabela quando é preciso forçar renegociação.",deep:[["Inside e outside","Inside é o lado privado, outside é o lado público. O roteador traduz na ida do inside para o outside e desfaz na volta. Inverter as marcações é um erro silencioso: os comandos são aceitos, mas nenhuma tradução acontece e a rede fica sem internet."],["A ACL do NAT não é firewall","A lista ligada ao comando ip nat inside source define quem pode ser traduzido. Se a rede interna não estiver permitida nela, o tráfego morre sem tradução, mesmo com todo o resto certo. Sempre confira essa ACL ao depurar um NAT que 'não funciona'."],["Overload é o PAT","Sem a palavra overload, cada host interno consome um IP público inteiro; com um único IP público, só o primeiro host navega. Com overload, todos compartilham o IP e se diferenciam pela porta registrada na tabela de tradução."],["Lendo a tabela","Em 'show ip nat translations', compare Inside local (o IP privado real) com Inside global (o IP público e a porta vistos de fora). Se a tabela está vazia com usuários tentando navegar, o problema está antes: ACL, inside/outside ou rota padrão."]],mistake:"Esquecer a palavra overload e deixar só o primeiro computador da rede navegar, ou inverter ip nat inside e ip nat outside. Nos dois casos a configuração 'parece' completa, e o sintoma engana: um host funciona ou nenhum funciona, sem mensagem de erro apontando a causa.",practice:"Configure o PAT completo num roteador de laboratório: LAN 192.168.10.0/24 na GigabitEthernet0/0 com ip nat inside, WAN com o IP público 203.0.113.2 na GigabitEthernet0/1 com ip nat outside, access-list 1 permitindo a rede interna e o comando 'ip nat inside source list 1 interface GigabitEthernet0/1 overload'. Gere tráfego de dois hosts internos, rode 'show ip nat translations' e identifique como o mesmo IP público aparece com portas diferentes para cada host. Depois remova o overload e observe o que muda.",extra:Q("Num escritório com PAT, só o primeiro computador que abre o navegador consegue acessar a internet; os demais não. Qual é a causa mais provável?",["Faltou a palavra overload, então o único IP público fica ocupado por um host e os outros não têm endereço para traduzir","A ACL do NAT permite só um host por vez","O servidor DHCP está distribuindo IPs repetidos"],0,"Sem overload, o NAT dinâmico entrega o IP público inteiro ao primeiro host, e não sobra endereço para os demais. Com overload, o PAT compartilha o IP usando portas diferentes e todos navegam. A ACL define quem pode traduzir, mas não limita a um host por vez, e IPs repetidos gerariam conflito local, não esse sintoma ordenado de 'só o primeiro navega'.")},
 m8l5:{theory:"O port security é o controle de identidade física da porta: ele limita quantos MACs podem aparecer nela e quais são aceitos, com 'switchport port-security maximum' e endereços configurados manualmente ou aprendidos com sticky, que grava o MAC aprendido na configuração. Quando um MAC não autorizado aparece, a reação depende do modo de violação: protect descarta o tráfego do intruso em silêncio, restrict descarta e gera log e contador, e shutdown, o padrão, desliga a porta em err-disabled até intervenção. É a defesa contra alguém ligar um equipamento qualquer, ou um switch clandestino, numa tomada da rede. Já o DHCP snooping ataca outro clássico: ele classifica as portas em trust, por onde podem vir respostas DHCP legítimas, e untrust, onde qualquer DHCP Offer ou Ack é descartado, neutralizando o servidor DHCP rogue. De quebra, o snooping monta uma tabela de vínculos com IP, MAC, porta e VLAN de cada cliente legítimo.\n\nEssa tabela alimenta o Dynamic ARP Inspection, o DAI, que valida cada mensagem ARP recebida em portas untrust comparando IP e MAC anunciados com o vínculo conhecido; ARP forjado, típico de ataque man-in-the-middle por ARP spoofing, é descartado e registrado. Fechando o conjunto, o PortFast faz portas de acesso subirem direto para forwarding, sem esperar os timers do STP, o que é ótimo para estações e perigoso se um switch for ligado ali; o BPDU Guard é a proteção correspondente, desligando a porta se ela receber um BPDU, sinal de que há um switch não autorizado tentando participar da eleição de raiz. Para operar, os comandos de verificação são 'show port-security interface', 'show ip dhcp snooping binding', 'show ip arp inspection' e 'show spanning-tree summary', além dos logs de violação que cada recurso gera.",deep:[["Sticky com cuidado","O sticky aprende o primeiro MAC e o fixa na configuração, o que é prático, mas trava a porta para aquele equipamento: trocar o PC de mesa exige limpar o MAC aprendido. Em ambientes com muita rotatividade, maximum maior ou envelhecimento (aging) evitam chamados desnecessários."],["Trust é exceção","No DHCP snooping e no DAI, trust vai só nas portas de uplink e em direção aos servidores legítimos. Porta de usuário é untrust por padrão, e é exatamente essa assimetria que bloqueia o rogue: resposta DHCP ou ARP forjado vindo de porta comum não passa."],["Cada um bloqueia um ataque","Port security barra equipamento não autorizado na porta; DHCP snooping barra servidor DHCP falso; DAI barra ARP forjado e o man-in-the-middle dele; BPDU Guard barra switch clandestino bagunçando o STP. Nenhum substitui o outro, eles se complementam."],["Err-disabled não é defeito","Porta desligada por violação de port security ou BPDU Guard aparece como err-disabled e não volta sozinha, salvo com errdisable recovery configurado. Antes de reativar com shutdown/no shutdown, descubra o que foi ligado ali, ou a porta cai de novo no minuto seguinte."]],mistake:"Ativar DHCP snooping e esquecer de marcar a porta do servidor legítimo como trust, derrubando a distribuição de IPs da rede inteira, ou ligar PortFast em porta de uplink sem BPDU Guard. Segurança de camada 2 mal aplicada vira a própria causa do incidente.",practice:"Num switch de laboratório, configure uma porta de acesso com port security maximum 1, sticky e violation restrict; conecte um PC, confira com 'show port-security interface' o MAC aprendido, depois troque o equipamento e observe o log de violação. Em seguida ative o DHCP snooping na VLAN, marque só o uplink como trust, ligue um roteador doméstico numa porta de acesso e verifique, com 'show ip dhcp snooping binding' e os logs, que as respostas dele foram descartadas.",extra:Q("Um funcionário ligou um roteador doméstico na rede e alguns colegas passaram a receber gateway errado. Qual recurso teria impedido isso na origem?",["Port security com maximum 2","BPDU Guard na porta do funcionário","DHCP snooping, descartando as respostas DHCP vindas da porta untrust do funcionário"],2,"O problema é um servidor DHCP rogue distribuindo configuração errada, e quem bloqueia isso é o DHCP snooping: respostas DHCP só são aceitas de portas trust, e a porta do funcionário é untrust, então os Offers dele são descartados. Port security limitaria MACs, mas o roteador poderia ser o único MAC da porta e mesmo assim envenenar a rede; BPDU Guard trata de STP, não de DHCP.")},
 m9l5:{theory:"O ping do Windows tem três desfechos que precisam ser lidos com calma. Na resposta real, quem assina é o IP de destino e a linha traz tempo em milissegundos e TTL, provando que o pacote foi e voltou. No timeout, ninguém responde nada dentro do prazo, o que pode significar destino desligado, firewall descartando ICMP ou rota quebrada no caminho. E no 'host de destino inacessível' assinado pelo seu próprio IP, a história é outra: a sua máquina tentou entregar o pacote na rede local, precisou do MAC do destino, mandou um ARP perguntando quem tem aquele IP e ninguém respondeu; sem MAC, ela mesma gera o ICMP de erro e assina com o próprio endereço. Ou seja, o destino não recusou nada: ele simplesmente não existe ou não está ativo naquele segmento. A pegadinha final está nas estatísticas, que contam esse ICMP de erro como pacote recebido, exibindo 0% de perda numa comunicação que fracassou por completo.\n\nEsse diagnóstico fino é a ferramenta certa para lidar com IP fixo. Antes de assumir manualmente um endereço, pingue o IP pretendido: 'host inacessível' vindo da sua própria máquina é um bom sinal de que ele está livre naquele segmento, enquanto uma resposta real com TTL denuncia que já existe dono, e assumir mesmo assim criaria conflito de IP, com dois equipamentos disputando o mesmo endereço e derrubando um ao outro de forma intermitente. Sempre que possível, prefira reserva no DHCP, que entrega sempre o mesmo IP ao mesmo MAC sem risco de colisão com a faixa dinâmica; IP fixo manual exige documentar o endereço fora do pool ou reservado. O caso clássico que junta tudo é o serviço com whitelist de origem, como um softphone SIP que só registra a partir de um IP autorizado: o PC estava com outro endereço, o registro era descartado pela ACL do servidor antes da senha ser avaliada, e a solução foi conferir o ipconfig, testar o IP autorizado com ping, assumi-lo e reabrir o softphone.",deep:[["Quem assinou a resposta","Leia o IP depois de 'Resposta de'. Se for o seu próprio endereço, foi a sua máquina falando sozinha por falha local de entrega, geralmente ARP sem resposta. Se for o IP de destino com TTL, houve comunicação real de ida e volta."],["Estatística que maquia","O contador de recebidos soma respostas ICMP de erro, então '0% de perda' pode esconder fracasso total. Nunca conclua pelo resumo: leia o corpo das quatro respostas e quem assinou cada uma."],["Testar antes de assumir","Pingar o IP pretendido antes de configurá-lo evita conflito: host inacessível sugere endereço livre no segmento; resposta com TTL prova que há dono. Depois de assumir, um ping para o gateway e um arp -a ajudam a confirmar que a rede enxerga o novo endereço."],["Whitelist não é senha","Serviço que só aceita origem autorizada descarta a tentativa antes da autenticação. Usuário e senha certos com IP errado produzem o sintoma enganoso de 'não registra', e a correção é de rede, não de credencial."]],mistake:"Ler 'Resposta de' e as estatísticas de 0% de perda e concluir que o host está vivo, quando quem respondeu foi a própria máquina com host inacessível. O outro erro irmão é assumir um IP fixo sem testar se está livre e criar um conflito que derruba dois equipamentos de forma intermitente e difícil de rastrear.",practice:"Na rede 192.168.10.0/24, rode ipconfig e anote seu IP atual. Pingue um endereço sabidamente livre, como 192.168.10.50 se ninguém o usa, e observe o 'host de destino inacessível' assinado pelo seu próprio IP e as estatísticas mostrando 0% de perda. Depois pingue o gateway e compare a resposta real com TTL. Por fim, rode arp -a e veja quais MACs sua máquina conhece, ligando a ausência do .50 na tabela à falha de ARP que gerou o erro.",extra:Q("Ao pingar 192.168.10.50 a partir do PC 192.168.10.49, as quatro respostas são 'Resposta de 192.168.10.49: Host de destino inacessível' e a estatística mostra 0% de perda. Qual conclusão está certa?",["O host .50 está ativo e respondendo rápido","Há perda parcial disfarçada pelo TTL","O .50 não respondeu nada: a própria máquina gerou o erro por não resolver o ARP, e a estatística contou os erros como recebidos"],2,"Quem assinou foi o .49, o próprio PC, então o .50 não participou da conversa: o ARP ficou sem resposta, o destino está ausente ou inativo no segmento e o Windows contou os ICMP de erro como recebidos, gerando o 0% de perda enganoso. Resposta de host ativo viria assinada pelo .50 e traria tempo e TTL.")},
 m10l5:{theory:"Cada mensagem syslog segue um formato que, depois de aprendido, se lê de relance: timestamp, facility, severidade e mnemônico, como em '%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down'. A facility indica o subsistema que gerou o evento, como LINK para enlaces, SYS para o sistema, OSPF para o protocolo de roteamento ou SEC_LOGIN para acessos. A severidade vai de 0 a 7 na escala invertida que todo profissional precisa decorar: 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notification, 6 Informational e 7 Debug, com o truque de memória em inglês 'Every Awesome Cisco Engineer Will Need Ice-cream Daily'. O mnemônico resume o evento em uma palavra, e o texto que segue traz o detalhe. Número menor significa problema maior, e filtrar por severidade é como separar o grito de socorro da conversa de rotina.\n\nAs mensagens podem ir para três destinos principais: o console, útil em bancada mas barulhento em produção; o buffer interno, consultável com 'show logging' mas volátil e limitado, perdendo tudo no reboot e sobrescrevendo o passado quando enche; e um servidor syslog central, configurado com 'logging host' e o nível desejado com 'logging trap', que guarda o histórico de todos os equipamentos com retenção e permite reconstruir incidentes pela linha do tempo mesmo depois que o equipamento voltou ao normal ou morreu. É esse registro que transforma troubleshooting em leitura de evidência: em vez de perguntar 'o que aconteceu?', o técnico lê quando a interface caiu, qual evento veio primeiro e o que mudou logo antes, correlacionando equipamentos diferentes pelo relógio. Para isso funcionar, o relógio dos dispositivos precisa estar sincronizado, normalmente via NTP, ou a linha do tempo vira ficção.",deep:[["Escala invertida","Severidade 0 é emergência e 7 é debug: quanto menor o número, maior o problema. Ao configurar o nível enviado ao servidor, você escolhe o teto de detalhe: 'logging trap warnings' manda de 0 a 4 e descarta o ruído informacional."],["Facility é a origem","LINK, SYS, OSPF, SEC_LOGIN: a facility diz qual subsistema falou. Filtrar logs por facility é o atalho para achar, por exemplo, só os eventos de login ou só os de roteamento no meio de milhares de linhas."],["Buffer não é arquivo","O buffer interno some no reboot e sobrescreve as mensagens antigas quando enche, justamente apagando o começo do incidente. Histórico de verdade mora no servidor syslog central, com retenção e backup."],["Relógio é evidência","Log sem horário confiável não prova sequência de eventos. Sincronize os equipamentos com NTP e ative timestamps detalhados com 'service timestamps log datetime msec' para correlacionar o que aconteceu em vários dispositivos."]],mistake:"Guardar log só no buffer do equipamento e descobrir, depois do reboot que 'resolveu' o problema, que toda a evidência do incidente evaporou junto. O erro irmão é ler a severidade ao contrário e tratar um nível 0 como detalhe menor.",practice:"Num roteador de laboratório, ative 'service timestamps log datetime msec', configure 'logging buffered 64000' e derrube e levante uma interface com shutdown e no shutdown. Rode 'show logging' e identifique nas mensagens geradas o timestamp, a facility, a severidade e o mnemônico de cada linha. Depois configure um servidor syslog com 'logging host' e 'logging trap informational', repita o teste e confirme as mesmas mensagens chegando ao servidor.",extra:Q("Depois de um reboot que normalizou o equipamento, o técnico roda 'show logging' e não encontra nada do incidente da madrugada. Por quê?",["As mensagens estavam só no buffer interno, que é volátil e foi apagado no reboot; sem servidor syslog central, o histórico se perdeu","O syslog só registra eventos durante o horário comercial","A severidade dos eventos era alta demais para ser registrada"],0,"O buffer é memória volátil: reiniciou, apagou, e ainda por cima ele sobrescreve mensagens antigas quando enche. Sem envio para um servidor syslog central, não existe histórico do incidente para analisar. Severidade alta, aliás, é justamente a que mais é registrada, não o contrário.")}
};
const NEW_CHECKPOINTS_F2={
 m8l4:Q("Pause e lembre: um pacote casa com um deny na regra 10 e casaria com um permit na regra 20. O que acontece?",["Ele passa, porque o permit mais abaixo salva","Ele é barrado: a primeira regra que casa decide, e a leitura para ali","O roteador soma as duas regras e decide pela maioria"],1,"ACL é lida de cima para baixo e a primeira regra que casa decide. E o pacote que não casa com nenhuma cai no deny implícito do fim da lista."),
 m6l7:Q("Pause e lembre: o que a palavra overload muda no NAT?",["Permite vários PCs da LAN dividirem um único IP público, separados pela porta","Aumenta a velocidade da interface outside","Dispensa a ACL que define quem traduz"],0,"Sem overload, um IP público atende um PC só. Com overload (PAT), a porta diferencia cada conversa na tabela de tradução."),
 m8l5:Q("Pause e lembre: qual recurso bloqueia o servidor DHCP falso numa porta de usuário?",["Dynamic ARP Inspection","DHCP snooping, com portas trust só onde o servidor legítimo mora","PortFast"],1,"DHCP snooping só aceita respostas DHCP de portas trust. O DAI valida o ARP usando a tabela que o snooping montou."),
 m9l5:Q("Pause e lembre: o ping mostra 0% de perda, mas quem respondeu foi o seu próprio IP dizendo 'host inacessível'. O destino existe?",["Sim, respondeu rápido demais para ver","Não: ninguém mora naquele IP; quem avisou foi a sua própria máquina","Sim, mas está com o firewall ligado"],1,"A estatística conta o ICMP de erro como resposta recebida. A assinatura importa: resposta do seu próprio IP = destino vazio na rede local."),
 m10l5:Q("Pause e lembre: severidade 2 e severidade 6 no syslog — qual pede ação imediata?",["A 6, porque o número é maior","A 2: quanto menor o número, maior o incêndio","As duas são iguais, muda só a facility"],1,"Severidade vai de 0 (emergência) a 7 (debug). Número menor, problema maior.")
};

const NEW_TROUBLE_F2=[
 {id:"ts5",title:"Softphone SIP não registra: o IP de origem autorizado",lesson:"m9l5",intro:"O softphone SIP do atendimento não registra, mesmo com usuário e senha conferidos e corretos. A internet navega, a rede local responde e outros sistemas internos abrem normalmente. O supervisor avisa: o servidor SIP só aceita registro vindo de um IP de origem autorizado, uma espécie de lista VIP na porta — quem chega de outro endereço nem é ouvido, por mais certa que esteja a senha.",steps:[
   {prompt:"Antes de mexer em qualquer configuração, qual é a primeira conferência que separa 'problema de senha' de 'problema de origem'?",options:[
     {text:"Reinstalar o softphone e digitar usuário e senha de novo, com calma",feedback:"Tentador, mas inútil aqui: a senha já foi conferida e o sintoma combina com bloqueio por origem. Reinstalar não muda o endereço de onde você chega, e troubleshooting bom testa a hipótese mais provável antes de repetir o que já foi verificado.",good:false},
     {text:"Rodar ipconfig, anotar o IPv4 atual da máquina e comparar com o IP autorizado que o supervisor informou",feedback:"Isso. O ipconfig mostra de onde você está chegando: a máquina está em 192.168.10.49, mas o IP autorizado no servidor SIP é 192.168.10.50. É como ter a senha certa da festa, mas estar na porta errada: a whitelist/ACL do servidor só escuta quem vem do .50, então o registro nem começa. Método: confirme primeiro a sua identidade na rede (IP atual) e compare com a identidade esperada, antes de culpar credenciais.",good:true},
     {text:"Desligar o firewall do Windows e o antivírus para 'liberar' o registro",feedback:"Perigoso e sem fundamento: a rede local e a internet funcionam, e nada indica bloqueio local. Desligar proteções no escuro cria um problema de segurança sem testar hipótese nenhuma — e o servidor continuaria ignorando um IP não autorizado.",good:false}]},
   {prompt:"Você pinga o IP autorizado, 192.168.10.50, para saber se ele está livre. O resultado mostra respostas de 'Host de destino inacessível' vindas de 192.168.10.49, e as estatísticas dizem 0% de perda. Como interpretar?",options:[
     {text:"0% de perda significa que o .50 respondeu e está ocupado por outra máquina; não dá para usar",feedback:"Essa é a armadilha clássica do ping. As estatísticas contam respostas recebidas, mas quem respondeu não foi o .50: foi a sua própria máquina (.49) avisando que não encontrou o destino. Ler só a porcentagem sem olhar QUEM respondeu leva à conclusão oposta da realidade.",good:false},
     {text:"O .50 está ocupado, porque qualquer resposta ao ping prova que há um host vivo naquele endereço",feedback:"Não: nem toda 'resposta' vem do destino. 'Host de destino inacessível' é um aviso de erro (ICMP) gerado por quem tentou entregar e falhou — neste caso, o seu próprio PC. Resposta de verdade de um host vivo vem com tempo em ms e TTL, por exemplo 'Resposta de 192.168.10.50: bytes=32 tempo=1ms TTL=128'.",good:false},
     {text:"Quem respondeu foi o meu próprio PC (.49) dizendo que o destino está inacessível: o .50 está livre. Se viesse resposta real com TTL, estaria ocupado e eu não deveria assumir o endereço",feedback:"Leitura perfeita, e é o coração deste cenário. O ping fez ARP procurando o dono do .50, ninguém respondeu, e a própria máquina gerou o 'host de destino inacessível' — por isso as estatísticas mostram 0% de perda mesmo sem existir host lá. IP livre confirmado. Se a resposta fosse real, com TTL, significaria outra máquina usando o .50: assumir o endereço causaria conflito de IP e derrubaria os dois. Método: no ping, sempre confira quem respondeu, não só a estatística final.",good:true}]},
   {prompt:"O .50 está livre e é o IP autorizado. Qual é o fechamento correto do atendimento?",options:[
     {text:"Configurar IP fixo 192.168.10.50 na máquina, mantendo a mesma máscara, gateway e DNS que o ipconfig mostrou, reabrir o softphone para ele registrar do novo endereço e avisar/registrar a mudança para a equipe",feedback:"Fechamento completo. Trocar só o endereço e manter máscara, gateway e DNS evita criar um segundo problema (sem gateway, some a internet; sem DNS, somem os nomes). Reabrir o softphone força um novo registro já partindo do .50 autorizado. E registrar/avisar importa: IP fixo assumido sem documentação vira o mistério do próximo técnico — alguém pode entregar esse endereço a outra máquina e gerar conflito. Troubleshooting profissional termina com o serviço funcionando e a mudança documentada.",good:true},
     {text:"Colocar o IP .50 e deixar máscara, gateway e DNS em branco ou automáticos, porque o que importa é só o endereço",feedback:"Meio conserto que vira outro chamado: sem gateway correto a máquina não sai da rede local, e sem DNS ela não resolve nomes. Ao fixar IP manualmente, você assume a responsabilidade por todos os campos que o DHCP entregava juntos — copie máscara, gateway e DNS do ipconfig.",good:false},
     {text:"Pedir ao supervisor para liberar também o .49 na whitelist, assim ninguém precisa mudar nada",feedback:"Até poderia funcionar um dia, mas inverte a lógica: a whitelist existe justamente para só um endereço conhecido poder registrar ramal — afrouxar a regra para acomodar o endereço errado enfraquece a segurança e depende de terceiros, enquanto a correção certa (assumir o IP autorizado, que está livre) está na sua mão agora.",good:false}]}
 ]},
 {id:"ts6",title:"Depois da ACL nova, um setor perdeu o servidor",lesson:"m8l4",intro:"Você aplicou uma ACL nova no roteador para proteger o servidor de arquivos. Minutos depois, o setor financeiro liga: ninguém mais acessa o servidor, embora a internet continue funcionando. A ACL foi a última mudança feita — e em troubleshooting, a última mudança é a primeira suspeita.",steps:[
   {prompt:"Qual é o primeiro comando para entender o que a ACL está fazendo de verdade, em vez de adivinhar?",options:[
     {text:"show access-lists, observando os contadores de match de cada regra",feedback:"Isso. O show access-lists mostra quantos pacotes casaram com cada linha (matches). Se o contador do deny ou do deny implícito está subindo quando o financeiro tenta acessar, você tem prova de onde o tráfego está morrendo. É a diferença entre ler a receita e ver o que realmente saiu do forno: a ACL escrita pode parecer certa, mas os contadores contam o comportamento real.",good:true},
     {text:"Remover a ACL inteira da interface para 'voltar ao normal' e pensar depois",feedback:"Resolve o sintoma destruindo a proteção e a evidência. Remover a ACL pode até ser o rollback de emergência se tudo parou, mas como primeiro passo você perde os contadores que mostrariam a causa — e deixa o servidor exposto sem saber por quanto tempo. Primeiro diagnostique; rollback é plano B consciente, não reflexo.",good:false},
     {text:"Reiniciar o roteador para a ACL 'pegar' a configuração nova",feedback:"ACL não precisa de reboot: ela vale no instante em que é aplicada. Reiniciar derruba a rede inteira, apaga os contadores de match que eram sua melhor pista e não corrige regra errada nenhuma — o roteador volta com a mesma ACL problemática.",good:false}]},
   {prompt:"Os contadores mostram o tráfego do financeiro caindo no fim da ACL. Quais causas você investiga na leitura das regras?",options:[
     {text:"Só o deny implícito: se caiu no fim, é porque faltou um permit, e as outras regras estão necessariamente certas",feedback:"O deny implícito é um suspeito forte — toda ACL termina com um 'nega tudo' invisível, e tráfego que não casa com nenhum permit morre ali. Mas parar nele é preguiça diagnóstica: pode existir um permit para o financeiro que nunca é alcançado por causa da ordem, ou com wildcard errado, e aí só acrescentar outro permit no fim não resolve a causa raiz.",good:false},
     {text:"Quatro suspeitos: deny implícito (faltou permit para o setor), ordem das regras (um deny genérico acima captura o tráfego antes do permit), wildcard errado (máscara invertida casando a rede errada) e ACL aplicada na interface ou direção errada (in/out trocados)",feedback:"Checklist completo de quem já sofreu com ACL. A ACL é lida de cima para baixo e para no primeiro match: um deny amplo no topo torna o permit de baixo letra morta. Wildcard é o inverso da máscara — trocar 0.0.0.255 por 0.0.255.0 muda completamente quem casa. E aplicar em 'in' quando o tráfego relevante passa em 'out' (ou na interface vizinha) faz a ACL filtrar o fluxo errado. Some o deny implícito no fim e você tem os quatro modos clássicos de uma ACL nova derrubar um setor.",good:true},
     {text:"O problema é o servidor: se a ACL está aplicada, ela só bloqueia o que foi mandado bloquear",feedback:"Confundir intenção com comportamento. A ACL bloqueia o que as regras, na ordem e com os wildcards escritos, mandam bloquear — que pode ser bem diferente do que você quis dizer. O servidor não mudou; quem mudou foi o filtro no caminho.",good:false}]},
   {prompt:"Você achou a causa: um deny genérico acima do permit do financeiro. Como corrigir sem derrubar o resto da rede?",options:[
     {text:"Apagar a ACL e reescrever tudo do zero em horário de pico, torcendo para digitar certo desta vez",feedback:"Reescrever tudo sob pressão é como o problema nasceu. Além do risco de novo erro, durante a reescrita o servidor fica sem proteção ou a rede sem acesso. Correção cirúrgica e testada vence reescrita heroica.",good:false},
     {text:"Inserir/mover a regra permit específica do financeiro para acima do deny genérico, testar o acesso de um host do setor, conferir os contadores de novo e só então considerar resolvido — mantendo o restante da ACL intacto",feedback:"Método profissional: mudança mínima, na causa exata, com teste controlado. Regra específica acima da genérica é o princípio de ordem das ACLs. Testar de um host do financeiro confirma o conserto sem expor todo mundo a uma segunda falha, e reler os contadores prova que o tráfego agora casa no permit certo. Se algo der errado, você sabe exatamente qual linha desfazer.",good:true},
     {text:"Adicionar um permit ip any any no topo da ACL para liberar todo mundo de uma vez",feedback:"Isso 'resolve' o financeiro liberando o planeta inteiro — a ACL vira enfeite e o servidor fica aberto para qualquer origem, anulando o motivo de ela existir. Permit any any no topo é o botão de pânico que troca um problema de acesso por um problema de segurança.",good:false}]}
 ]},
 {id:"ts7",title:"Ping no gateway funciona, mas ninguém navega após o NAT",lesson:"m6l7",intro:"Você configurou NAT no roteador de borda para a LAN navegar. Resultado: os PCs pingam o gateway normalmente, mas nenhum site abre. A rede local está viva; a tradução para a internet é que não está acontecendo — ou está acontecendo pela metade.",steps:[
   {prompt:"Qual comando entrega a pista mais direta sobre se o NAT está traduzindo alguma coisa?",options:[
     {text:"show ip nat translations — se estiver vazio enquanto os PCs tentam navegar, nenhuma tradução está sendo criada",feedback:"A pista de ouro. A tabela de traduções é o 'livro de registros' do NAT: cada conexão traduzida vira uma linha ali. Tabela vazia com usuários tentando navegar prova que o tráfego nem está sendo traduzido — o problema está na configuração do NAT (ou no caminho até ele), não nos sites nem no DNS. Diagnóstico bom começa separando 'não traduz' de 'traduz mas falha depois'.",good:true},
     {text:"show vlan brief, para conferir as VLANs dos PCs",feedback:"Os PCs pingam o gateway, então VLAN e acesso local já se provaram funcionando. Voltar para a camada 2 quando a evidência aponta para a borda é andar para trás no método: siga o sintoma — local ok, internet não — e investigue a fronteira, que é o NAT.",good:false},
     {text:"Trocar o DNS dos PCs para 8.8.8.8 e testar de novo",feedback:"DNS errado quebra nomes, mas aqui nem a tradução existe — e trocar DNS no escuro mistura duas variáveis. Antes de mexer em cliente, confirme no roteador se há tradução; se a tabela está vazia, DNS nenhum salva.",good:false}]},
   {prompt:"A tabela de traduções está vazia. Quais erros de configuração de NAT explicam 'nenhuma tradução criada'?",options:[
     {text:"Apenas a falta do overload: sem PAT, o NAT nunca traduz nada",feedback:"Falta de overload é um erro real, mas não é o único — e nem sempre zera a tabela: sem overload, o NAT dinâmico traduz até acabar o pool de endereços, então algumas traduções apareceriam. Tabela totalmente vazia pede olhar o conjunto: interfaces, ACL e rota.",good:false},
     {text:"O provedor bloqueou o NAT e é preciso contratar IP fixo para navegar",feedback:"NAT/PAT é justamente o mecanismo normal de compartilhar um IP público — provedor nenhum 'bloqueia' a sua tradução interna. Culpar o provedor sem checar a própria configuração é pular o diagnóstico: a tabela vazia é um fato local, gerado pela sua configuração.",good:false},
     {text:"Quatro clássicos: ip nat inside/outside invertidos ou esquecidos nas interfaces; ACL do NAT que não casa a rede da LAN (rede ou wildcard errados); falta do overload (PAT) quando há um só IP público para muitos PCs; e falta de rota padrão apontando para o provedor",feedback:"Checklist completo. Sem marcar inside na LAN e outside na WAN (ou com os dois trocados), o roteador não sabe o que traduzir. A ACL do NAT define QUEM pode ser traduzido: se ela aponta para outra rede ou o wildcard está errado, nenhum PC casa e nada traduz. Com um único IP público e vários PCs, sem overload (PAT, que usa portas para diferenciar as conexões) o endereço acaba no primeiro usuário. E sem rota padrão, mesmo traduzido o pacote não sabe para onde ir. Quatro parafusos, qualquer um solto para a navegação.",good:true}]},
   {prompt:"Você conferiu e achou: a ACL do NAT estava casando a rede errada. Como validar a correção com método?",options:[
     {text:"Corrigir a ACL, gerar tráfego de um PC de teste, confirmar linhas novas em show ip nat translations e só então liberar para todos",feedback:"Validação em camadas: corrigiu uma variável só, gerou tráfego controlado e viu a prova na tabela de traduções — o PC de teste aparece traduzido para o IP público com sua porta. Isso separa 'acho que arrumei' de 'provei que traduz'. Se ainda falhasse, o próximo suspeito seria rota padrão ou DNS, um de cada vez.",good:true},
     {text:"Corrigir a ACL, o overload e a rota padrão ao mesmo tempo, para garantir",feedback:"Se funcionar, você não saberá o que estava quebrado; se quebrar mais, não saberá qual mudança piorou. Mexer em três variáveis juntas destrói o aprendizado e o controle — em rede, uma mudança por vez, com teste entre elas.",good:false},
     {text:"Pedir para todos os usuários reiniciarem os PCs e tentarem navegar ao mesmo tempo",feedback:"Isso transforma a rede inteira em cobaia e gera uma enxurrada de relatos contraditórios. Teste com um host, prove na tabela de traduções, depois libere: o resto da empresa não precisa participar do seu diagnóstico.",good:false}]}
 ]}
];

const EXTRA_QUESTIONS_F2={
 m1l1:[Q("Uma clínica tem 12 computadores ligados a um switch, compartilhando impressora e prontuários em um servidor local. Um técnico diz que isso 'não é uma rede de verdade, porque não tem internet'. Ele está certo?",["Não: rede é o conjunto de dispositivos interligados trocando dados e compartilhando recursos; a internet é apenas a maior das redes, não um requisito","Sim: rede, por definição, é o acesso à internet","Sim: sem roteador para a internet, os computadores estão apenas ligados na tomada"],0,"Rede é interligação com troca de dados e compartilhamento de recursos — impressora e servidor local já cumprem isso. Confundir 'rede' com 'internet' é como confundir 'estrada' com 'rodovia federal': a internet é uma rede específica (a rede das redes), mas a LAN da clínica é rede completa mesmo isolada do mundo.")],
 m1l2:[Q("Uma empresa liga a matriz à filial em outra cidade por um link contratado da operadora, e dentro de cada prédio os PCs se conectam por cabos a switches. Como classificar cada trecho?",["Tudo é LAN, porque é a mesma empresa","O trecho entre cidades é PAN, porque liga poucos equipamentos","O trecho entre cidades é WAN (grande distância, infraestrutura de terceiros) e dentro de cada prédio é LAN"],2,"A classificação é por abrangência geográfica e infraestrutura, não pelo dono. Dentro do prédio: LAN. Entre cidades, usando a rede da operadora: WAN. PAN é a rede pessoal de curtíssimo alcance (relógio, fone Bluetooth) — nada a ver com link entre filiais.")],
 m1l3:[Q("O portal interno de RH da empresa só abre de dentro do escritório ou via VPN, mas o site público da empresa abre de qualquer lugar. Por que a diferença?",["O portal de RH está quebrado e deveria abrir para todos","O portal vive na intranet (rede privada da empresa, acesso restrito), enquanto o site público está na internet (rede pública global)","A VPN serve para deixar a internet mais rápida"],1,"Intranet usa as mesmas tecnologias da internet (navegador, HTTP), mas com acesso fechado à organização — é a 'internet particular' da empresa. A VPN cria um túnel seguro que faz o notebook em casa parecer estar dentro dessa intranet. Não é defeito: é exatamente a proteção desejada para dados de RH.")],
 m1l4:[Q("Num escritório, todos os PCs ligam em um único switch central. Um dia esse switch queima e a rede inteira para, embora todos os PCs estejam bons. Que característica da topologia estrela explica isso?",["Na estrela, tudo passa pelo equipamento central: ele é o ponto único de falha — se ele cai, ninguém se fala","Na estrela, cada PC depende do vizinho, e um PC desligado para todos","Na estrela, os cabos formam um anel e o sinal não completa a volta"],0,"Na topologia estrela (a padrão hoje, com switch no centro), a falha de um PC afeta só ele, mas a falha do centro derruba todos — é o preço da simplicidade. Quem depende do vizinho é a topologia em barramento/anel antiga. Por isso redes críticas duplicam o switch central.")],
 m2l2:[Q("Você digita o endereço de um site e a página carrega. No modelo TCP/IP, quem cuida de endereçar e rotear os pacotes entre redes diferentes até o servidor?",["A camada de Aplicação, porque é onde o navegador trabalha","A camada de Acesso à Rede, porque é ela que encosta no cabo","A camada de Internet, com o IP — ela entrega pacotes de rede em rede, sem garantir ordem nem entrega"],2,"No TCP/IP, a camada de Internet (IP) é o 'correio entre cidades': endereça e roteia pacotes entre redes, no modo melhor esforço. Garantir entrega e ordem é trabalho do TCP, na camada de Transporte. A Aplicação (HTTP) nem sabe por quantos roteadores o pacote passou — separação de funções é o coração do modelo em camadas.")],
 m2l3:[Q("Ao enviar um e-mail, os dados descem pelas camadas e cada uma acrescenta seu cabeçalho. No destino, o processo inverso acontece. Como se chamam esses dois movimentos?",["Compressão no envio e descompressão no recebimento","Encapsulamento no envio (cada camada 'embrulha' os dados) e desencapsulamento no recebimento","Criptografia no envio e descriptografia no recebimento"],1,"Encapsular é como colocar a carta num envelope, o envelope numa caixa, a caixa num caminhão: cada camada adiciona seu cabeçalho de controle. No destino, cada camada abre sua embalagem e entrega o conteúdo à camada de cima. Não é compressão nem criptografia — é organização para cada camada conversar com sua correspondente do outro lado.")],
 m3l1:[Q("O notebook de casa mostra IP 192.168.0.15 e um site de 'qual é meu IP' mostra 187.45.10.20. Por que dois endereços diferentes para a mesma máquina?",["192.168.0.15 é endereço privado, válido só dentro de casa; na internet a máquina aparece com o IP público do roteador, graças ao NAT","Um deles é IPv6 disfarçado","O site está errado: o IP verdadeiro é sempre o que o ipconfig mostra"],0,"Endereços privados (192.168.x.x, 10.x.x.x, 172.16–31.x.x) não são roteáveis na internet — são reutilizados em milhões de casas ao mesmo tempo. Quem fala com o mundo é o roteador, com seu IP público, traduzindo via NAT. Os dois números estão certos; cada um vale no seu território.")],
 m4l1:[Q("Uma chamada de vídeo ao vivo e o download de um arquivo de instalação disputam a rede. Por que a chamada usa UDP e o download usa TCP?",["Porque UDP é mais novo e substituiu o TCP em tudo","Porque TCP só funciona para arquivos pequenos","Na chamada, um quadro perdido vale menos que um quadro atrasado: UDP entrega rápido sem retransmitir. No download, cada byte importa: TCP garante entrega completa e em ordem"],2,"TCP é o carteiro que pede assinatura: confirma, retransmite e ordena — perfeito para arquivo, péssimo para conversa ao vivo, onde retransmitir o 'alô' de 2 segundos atrás só trava a fala. UDP é o megafone: manda e segue o jogo. A escolha depende do que dói mais: perder um pedaço ou esperar por ele.")],
 m4l4:[Q("A empresa trocou o servidor de e-mail e precisa que as mensagens passem a chegar no servidor novo. Qual registro DNS deve ser alterado?",["O registro A do site, porque e-mail e site são a mesma coisa","O registro MX do domínio, que aponta para o servidor responsável por receber e-mails","O registro CNAME do www"],1,"Cada registro DNS tem seu emprego: A aponta nome para IPv4, CNAME cria apelido, e MX (Mail Exchange) diz ao mundo 'e-mail deste domínio entrega aqui'. Mexer no A do site não muda o destino das mensagens — e pode derrubar o site de quebra. Diagnosticar DNS é saber qual registro manda em qual serviço.")],
 m5l3:[Q("Um servidor físico antigo roda um único sistema usando 10% da CPU. A equipe migra esse sistema e mais três servidores para máquinas virtuais num único host potente. Qual é o ganho central da virtualização aqui?",["Consolidar vários servidores lógicos num hardware só, aproveitando recursos ociosos e isolando cada sistema na sua VM","As VMs eliminam a necessidade de sistema operacional","VMs deixam a rede imune a falhas de hardware"],0,"Virtualização é fatiar um hardware forte em vários computadores lógicos isolados, cada um com seu sistema — acaba o desperdício de quatro máquinas ligadas para usar 10% cada. Mas atenção ao erro comum: se o host físico cai, todas as VMs caem juntas; por isso ambientes sérios usam cluster e migração de VMs entre hosts.")],
 m6l4:[Q("Numa rede só IPv6, dois roteadores precisam trocar rotas dinamicamente com OSPF. O que muda em relação ao OSPF do IPv4?",["Nada: o OSPFv2 atende IPv4 e IPv6 ao mesmo tempo","OSPF não existe para IPv6; só rotas estáticas funcionam","Usa-se o OSPFv3, feito para IPv6: ele roda sobre IPv6, usa endereços link-local para vizinhança e separa a topologia do endereçamento"],2,"OSPFv3 é a versão do protocolo para IPv6: os roteadores formam vizinhança usando endereços link-local (fe80::) e os anúncios carregam prefixos IPv6. Não é o OSPFv2 'com endereços maiores' — é outra versão do protocolo, que pode até rodar em paralelo com o v2 numa rede dual-stack.")],
 m6l5:[Q("Dois switches ligados por dois cabos em paralelo para 'dobrar a velocidade' fazem a rede travar em segundos, com LEDs piscando sem parar. O que aconteceu e qual protocolo evita isso?",["Os cabos entraram em curto; o protocolo é o DHCP","Criou-se um loop de camada 2: quadros de broadcast circulam infinitamente (tempestade de broadcast). O Rapid PVST+ (STP) bloqueia logicamente um dos caminhos e o libera se o outro cair","O problema é falta de IP nos switches; o protocolo é o OSPF"],1,"Ethernet não tem TTL: um quadro em loop gira para sempre e se multiplica, saturando tudo. O STP/Rapid PVST+ existe para isso: ele elege um caminho ativo e bloqueia o redundante, mantendo-o de reserva. Para somar velocidade de verdade, o caminho é EtherChannel (agregar os links como um só), não ligar cabos soltos em paralelo.")],
 m6l6:[Q("Dois roteadores atendem como gateway da LAN usando HSRP, com IP virtual 192.168.10.1 configurado nos PCs. O roteador ativo queima. O que os PCs percebem?",["Quase nada: o roteador standby assume o mesmo IP virtual .1 (e o MAC virtual), e os PCs continuam usando o gateway de sempre","Precisam trocar o gateway manualmente para o IP do outro roteador","A rede para até o roteador queimado ser consertado, porque o gateway é único"],0,"A graça do HSRP/VRRP é o gateway virtual: os PCs apontam para um IP que não pertence a nenhum roteador específico, e sim ao 'cargo'. Se o ativo cai, o reserva assume o cargo com o mesmo IP e MAC virtuais — ninguém reconfigura nada. Redundância boa é a que o usuário nem nota.")],
 m8l3:[Q("Uma empresa quer centralizar o login dos técnicos nos roteadores e registrar cada comando digitado por cada um. Entre TACACS+ e RADIUS, qual atende melhor a esse requisito?",["RADIUS, porque ele registra comando a comando por padrão","Nenhum: login em roteador só pode ser local","TACACS+, porque separa autenticação, autorização e contabilidade (AAA) e permite autorizar e auditar comando a comando; RADIUS é mais voltado a acesso de usuários à rede"],2,"Os dois fazem AAA, mas com vocações diferentes: RADIUS nasceu para controlar acesso de usuários (Wi-Fi, VPN) e junta autenticação+autorização; TACACS+ nasceu para administração de equipamentos, separa as três funções e audita cada comando — é a câmera de segurança da CLI. Para 'quem digitou o quê no roteador', TACACS+ é a ferramenta certa.")],
 m9l3:[Q("Você chega a um rack sem documentação e precisa descobrir a qual switch e porta o roteador está ligado, sem seguir cabo por cabo. Qual recurso resolve isso em segundos?",["Pingar o roteador até ele responder","show cdp neighbors (ou show lldp neighbors): o equipamento lista os vizinhos diretamente conectados, com nome, porta local e porta remota","show ip route, que lista todos os cabos da rede"],1,"CDP (Cisco) e LLDP (padrão aberto) são os 'crachás' que equipamentos de rede trocam com os vizinhos diretos: nome, modelo, IP e portas dos dois lados. Um comando e o mapa físico aparece — é a primeira ferramenta de quem herda rede sem documentação. Rota IP não diz nada sobre cabo e porta.")],
 m9l4:[Q("A equipe quer ser avisada automaticamente quando a interface de um roteador cair, e também coletar gráficos de uso de banda ao longo do dia. Como o SNMP atende aos dois pedidos?",["Com traps: o equipamento avisa o gerente na hora do evento (interface caiu). E com consultas periódicas (polling/GET) o gerente coleta contadores e monta os gráficos","Não atende: SNMP só serve para configurar IP","Basta ligar o SNMP que os gráficos aparecem sozinhos no roteador"],0,"SNMP tem dois sentidos: o gerente pergunta (polling, para coletar contadores e gerar gráficos) e o equipamento avisa (trap, para eventos urgentes como interface down). Quem guarda histórico e desenha gráfico é o sistema de monitoramento, não o roteador. Confundir os dois sentidos é o erro clássico de prova e de prática.")],
 m10l3:[Q("Um sistema de IA de operações aprende o padrão normal de tráfego da empresa e alerta quando um servidor passa a enviar dados de madrugada num volume nunca visto. Isso é exemplo de quê?",["A IA substituindo o firewall e bloqueando tudo sozinha","Um vírus disfarçado de monitoramento","Detecção de anomalia: a IA compara o comportamento atual com a linha de base aprendida e sinaliza desvios para investigação humana"],2,"IA em operações brilha em reconhecer padrão e apontar o fora do padrão em volumes que humano nenhum revisaria na mão — o alerta de madrugada pode ser backup novo ou vazamento de dados, e quem decide é a equipe. Ela não aposenta firewall nem bom senso: é um vigia incansável que chama o responsável, não um juiz automático.")],
 m10l4:[Q("Precisam configurar a mesma VLAN e o mesmo banner em 80 switches. Com Ansible, qual é a forma certa de trabalhar?",["Entrar em cada switch por SSH e colar os comandos 80 vezes, com cuidado","Descrever o estado desejado num playbook (YAML) e deixar o Ansible aplicar via SSH nos 80, de forma idempotente: rodar de novo não duplica nem quebra o que já está certo","Instalar um agente pesado em cada switch para ele se autoconfigurar"],1,"Ansible é automação sem agente: ele conecta por SSH e aplica o playbook, que descreve o estado desejado, não uma lista cega de comandos. Idempotência é a palavra-chave: rodar duas vezes leva ao mesmo resultado, sem duplicar configuração. Colar comando 80 vezes é justamente o trabalho manual e propenso a erro que a automação elimina.")]
};

const FLASHCARDS=[
 {front:"Numa ACL, o que acontece com o pacote que não casa com nenhuma regra escrita?",back:"Cai no deny implícito: o 'nega tudo' invisível no fim de toda ACL. Se algo deve passar, precisa de permit explícito.",lesson:"m8l4"},
 {front:"Com um único IP público e 30 PCs navegando, o que o overload (PAT) usa para diferenciar as conexões?",back:"As portas de origem: cada conexão interna ganha uma porta única no IP público, e a tabela de traduções sabe para quem devolver cada resposta.",lesson:"m6l7"},
 {front:"O que o Port Security faz numa porta de switch e o que acontece se um MAC não autorizado conectar?",back:"Limita quais/quantos MACs podem usar a porta. Na violação, a ação configurada dispara: proteger, restringir (com log) ou desligar a porta (shutdown).",lesson:"m8l5"},
 {front:"Pingou um IP e quem respondeu 'host de destino inacessível' foi o seu próprio PC, com 0% de perda. O destino está ocupado ou livre?",back:"Livre. Quem respondeu foi a sua máquina avisando que ninguém atendeu ao ARP. Host ocupado responde de verdade, com tempo em ms e TTL. Sempre confira QUEM respondeu.",lesson:"m9l5"},
 {front:"No syslog, o que significam os níveis de severidade de 0 a 7?",back:"0 é o mais grave (emergência, sistema inutilizável) e 7 o mais leve (debug). Quanto menor o número, mais sério o evento.",lesson:"m9l4"},
 {front:"Qual a diferença entre porta de acesso e porta trunk num switch?",back:"Acesso pertence a uma única VLAN e liga o dispositivo final. Trunk carrega várias VLANs entre switches/roteador, marcando cada quadro com sua VLAN (802.1Q).",lesson:"m6l5"},
 {front:"O OSPF escolhe caminho por qual critério, e o que é o custo de um enlace?",back:"Pelo menor custo total até o destino, calculado a partir da largura de banda: enlace mais rápido tem custo menor. É protocolo link-state: cada roteador monta o mapa da área.",lesson:"m6l4"},
 {front:"Para que serve o STP se ele 'desliga' um dos cabos entre switches?",back:"Ele bloqueia logicamente o caminho redundante para impedir loop de camada 2 (tempestade de broadcast) e o libera automaticamente se o caminho ativo cair. Redundância sem loop.",lesson:"m6l5"},
 {front:"No HSRP, qual IP os PCs configuram como gateway e por quê?",back:"O IP virtual compartilhado pelos roteadores do grupo. Se o ativo cair, o standby assume o mesmo IP (e MAC) virtual e ninguém reconfigura nada.",lesson:"m6l6"},
 {front:"Qual registro DNS diz para onde entregar o e-mail de um domínio, e qual aponta um nome para IPv4?",back:"MX aponta o servidor de e-mail do domínio. A aponta nome para endereço IPv4 (AAAA faz o mesmo para IPv6).",lesson:"m4l4"},
 {front:"Além do IP, o que o DHCP entrega ao cliente na concessão (lease)?",back:"Máscara, gateway padrão, servidores DNS e o tempo de concessão — o pacote completo para a máquina funcionar na rede sem configuração manual.",lesson:"m3l1"},
 {front:"Rede 192.168.10.0/26: quantos hosts utilizáveis e qual é a máscara?",back:"/26 deixa 6 bits de host: 2^6 - 2 = 62 hosts utilizáveis. Máscara 255.255.255.192.",lesson:"m3l1"},
 {front:"Quando escolher UDP em vez de TCP?",back:"Quando atraso dói mais que perda: voz, vídeo ao vivo, jogos, consultas rápidas como DNS. TCP fica para o que exige entrega completa e em ordem: arquivos, web, e-mail.",lesson:"m4l1"},
 {front:"Quais são as três funções do AAA e qual protocolo audita comando a comando em roteadores?",back:"Autenticação (quem é), Autorização (o que pode) e Contabilidade/Auditoria (o que fez). TACACS+ separa as três e audita cada comando; RADIUS foca acesso de usuários.",lesson:"m8l3"},
 {front:"No SNMP, qual a diferença entre polling e trap?",back:"Polling: o gerente pergunta periodicamente (contadores, gráficos). Trap: o equipamento avisa o gerente na hora de um evento, como interface que caiu.",lesson:"m9l4"},
 {front:"O que significa dizer que um playbook Ansible é idempotente?",back:"Rodar de novo leva ao mesmo estado final, sem duplicar nem quebrar o que já está correto. Descreve-se o estado desejado, não passos cegos.",lesson:"m10l4"},
 {front:"CDP e LLDP servem para quê, e qual a diferença entre eles?",back:"Descobrir vizinhos diretamente conectados (nome, porta local e remota). CDP é proprietário Cisco; LLDP é o padrão aberto, multivendor.",lesson:"m9l3"},
 {front:"Dois APs vizinhos no mesmo canal de 2,4 GHz causam o quê, e quais canais não se sobrepõem?",back:"Interferência e disputa pelo meio, derrubando desempenho. Na faixa de 2,4 GHz, os canais clássicos sem sobreposição são 1, 6 e 11.",lesson:"m1l2"},
 {front:"O que é um endereço IPv6 link-local e para que ele serve?",back:"Endereço fe80::/10, válido só no enlace local, gerado automaticamente. Serve para vizinhança e protocolos como OSPFv3 conversarem sem depender de endereço global.",lesson:"m3l1"},
 {front:"Rota estática ou protocolo dinâmico: quando cada um faz sentido?",back:"Estática: rede pequena, caminho único, previsibilidade total (ex.: rota padrão para o provedor). Dinâmico (OSPF etc.): redes maiores, vários caminhos, precisa reagir a falhas sozinho.",lesson:"m6l4"},
 {front:"Um switch e um roteador atuam em quais camadas do OSI, e com qual endereço cada um decide?",back:"Switch: camada 2, decide pelo MAC. Roteador: camada 3, decide pelo IP. É por isso que switch não separa redes e roteador não enxerga MAC de outra rede.",lesson:"m2l2"},
 {front:"Qual a diferença entre hipervisor tipo 1 e tipo 2?",back:"Tipo 1 roda direto no hardware (bare-metal, ex.: ESXi, Hyper-V Server) — padrão em datacenter. Tipo 2 roda sobre um sistema operacional comum (ex.: VirtualBox) — típico em desktop e laboratório.",lesson:"m5l3"},
 {front:"O que uma VPN faz, em uma frase, e o que ela NÃO garante sozinha?",back:"Cria um túnel criptografado sobre rede pública, fazendo o remoto parecer estar dentro da rede privada. Não garante que o dispositivo do usuário esteja limpo nem substitui autenticação forte.",lesson:"m1l3"},
 {front:"Qual é o primeiro passo de método quando 'parou de funcionar' logo após uma mudança?",back:"Suspeitar da última mudança: o que foi alterado, quando e por quem. Depois, testar em camadas (físico, IP local, gateway, DNS, aplicação) isolando uma variável por vez.",lesson:"m9l5"}
];

const GLOSSARY=[
 {term:"ACL",def:"Lista de regras de permitir/negar aplicada a uma interface, lida de cima para baixo até o primeiro match. É o porteiro com uma lista na mão: quem não está na lista de permitidos cai no deny implícito."},
 {term:"Deny implícito",def:"O 'nega tudo' invisível no fim de toda ACL. Pacote que não casou com nenhum permit é descartado, mesmo sem regra escrita para isso."},
 {term:"Wildcard",def:"Máscara invertida usada em ACLs e OSPF: 0 significa 'este bit precisa bater' e 1 significa 'tanto faz'. É o avesso da máscara de sub-rede — e fonte clássica de erro."},
 {term:"NAT/PAT",def:"Tradução de endereços privados para públicos na borda da rede. No PAT (overload), vários PCs dividem um IP público diferenciados pela porta de origem, como ramais atrás de um número só."},
 {term:"VLAN",def:"Rede lógica dentro do switch físico: separa departamentos como se fossem switches diferentes, mesmo dividindo o mesmo equipamento e cabos."},
 {term:"Trunk",def:"Enlace que carrega várias VLANs entre switches (ou switch e roteador), marcando cada quadro com o número da sua VLAN pelo padrão 802.1Q."},
 {term:"OSPF",def:"Protocolo de roteamento dinâmico link-state: cada roteador conhece o mapa da área e calcula o caminho de menor custo, baseado na largura de banda dos enlaces."},
 {term:"STP",def:"Protocolo que impede loops de camada 2 bloqueando logicamente caminhos redundantes entre switches e liberando-os se o caminho ativo falhar."},
 {term:"HSRP",def:"Protocolo Cisco de redundância de gateway: dois roteadores dividem um IP virtual, e se o ativo cair, o reserva assume sem os PCs perceberem. O padrão aberto equivalente é o VRRP."},
 {term:"DNS",def:"O catálogo telefônico da internet: traduz nomes legíveis (site.com) em endereços IP, com registros especializados como A, AAAA, MX e CNAME."},
 {term:"DHCP",def:"Serviço que entrega automaticamente IP, máscara, gateway e DNS aos dispositivos que entram na rede, por um tempo de concessão chamado lease."},
 {term:"Gateway padrão",def:"O roteador para onde a máquina manda tudo que não é da sua rede local. É a porta de saída do prédio: sem ele, você só conversa com quem está dentro."},
 {term:"TCP",def:"Protocolo de transporte confiável: confirma recebimento, retransmite perdas e entrega em ordem. O carteiro que pede assinatura."},
 {term:"UDP",def:"Protocolo de transporte rápido e sem garantias: envia e segue em frente, sem confirmação nem retransmissão. Ideal quando atraso dói mais que perda."},
 {term:"AAA",def:"Autenticação, Autorização e Auditoria: quem é você, o que você pode fazer e o registro do que você fez. Base do controle de acesso administrativo com TACACS+ ou RADIUS."},
 {term:"SNMP",def:"Protocolo de monitoramento: o gerente coleta contadores por polling para gráficos e recebe traps do equipamento quando algo importante acontece."},
 {term:"Syslog",def:"Sistema de registro de eventos dos equipamentos, com níveis de severidade de 0 (emergência) a 7 (debug), enviados a um servidor central de logs."},
 {term:"Ansible",def:"Ferramenta de automação sem agente que aplica configurações descritas em playbooks YAML via SSH, de forma idempotente: repetir não duplica nem quebra."},
 {term:"LLDP",def:"Protocolo padrão aberto para descobrir vizinhos diretamente conectados: nome, modelo e portas dos dois lados do cabo. O CDP é o equivalente proprietário da Cisco."},
 {term:"VPN",def:"Túnel criptografado sobre rede pública que faz um dispositivo remoto parecer estar dentro da rede privada da empresa, com sigilo no caminho."},
 {term:"Firewall",def:"Barreira que filtra tráfego entre redes segundo regras de segurança, decidindo o que entra, o que sai e o que é descartado em silêncio."},
 {term:"Latência",def:"Tempo que um pacote leva para ir e voltar (o 'ping' em ms). Latência alta é a sensação de atraso mesmo com banda sobrando."},
 {term:"Jitter",def:"Variação da latência entre pacotes seguidos. Voz e vídeo sofrem mais com jitter alto (picotes) do que com latência constante moderada."},
 {term:"Sub-rede",def:"Fatia de uma rede IP maior, criada ao emprestar bits de host para a máscara. Organiza endereços, contém broadcast e separa setores com regras próprias."}
];

const CHEAT_SHEET=[
 {group:"Diagnóstico no PC",items:[
   {cmd:"ipconfig /all",what:"Mostra IP, máscara, gateway, DNS e MAC da máquina. Primeiro comando de qualquer chamado: confirma a identidade dela na rede."},
   {cmd:"ping 192.168.10.1",what:"Testa alcance até o gateway. Resposta com TTL prova caminho vivo; 'host de destino inacessível' vindo do seu próprio IP indica destino livre ou inalcançável."},
   {cmd:"ping 8.8.8.8",what:"Testa saída para a internet sem depender de nome. Se responde mas site não abre, o suspeito passa a ser o DNS."},
   {cmd:"nslookup site.com",what:"Pergunta ao DNS qual IP corresponde ao nome. Separa problema de resolução de problema de conectividade."},
   {cmd:"tracert 8.8.8.8",what:"Mostra salto a salto o caminho até o destino e onde ele para de responder. Localiza em qual trecho a rota quebra."},
   {cmd:"arp -a",what:"Lista os MACs conhecidos na rede local. Ajuda a confirmar quem realmente ocupa um IP vizinho."},
   {cmd:"netstat -ano",what:"Mostra conexões e portas em uso, com o PID do processo. Útil para ver se um serviço está escutando ou conectado."}
 ]},
 {group:"IOS show",items:[
   {cmd:"show ip interface brief",what:"Resumo de todas as interfaces: IP, estado físico e de protocolo. O raio-X rápido do equipamento."},
   {cmd:"show ip route",what:"Tabela de rotas: o que o roteador conhece e por onde manda cada destino. Confira a rota padrão (0.0.0.0/0)."},
   {cmd:"show access-lists",what:"ACLs com contadores de match por regra. Mostra onde o tráfego está casando — ou morrendo no deny implícito."},
   {cmd:"show ip nat translations",what:"Tabela de traduções NAT ativas. Vazia com usuários tentando navegar = NAT não está traduzindo."},
   {cmd:"show cdp neighbors detail",what:"Vizinhos diretamente conectados, com nome, IP e portas dos dois lados. Mapa físico sem seguir cabo."},
   {cmd:"show vlan brief",what:"VLANs existentes e quais portas de acesso pertencem a cada uma."},
   {cmd:"show spanning-tree",what:"Estado do STP: raiz eleita e portas bloqueadas. Confirma que o caminho redundante está de reserva, não em loop."}
 ]},
 {group:"IOS configuração",items:[
   {cmd:"enable",what:"Entra no modo privilegiado, onde moram os comandos show completos e o acesso à configuração."},
   {cmd:"configure terminal",what:"Entra no modo de configuração global, de onde se ajusta o equipamento inteiro."},
   {cmd:"interface gigabitEthernet0/1",what:"Seleciona a interface a configurar. Quase tudo de porta começa aqui."},
   {cmd:"ip address 192.168.10.1 255.255.255.0",what:"Define IP e máscara da interface. Sem isso, a porta não participa da rede IP."},
   {cmd:"no shutdown",what:"Liga a interface. Interface nova nasce desligada administrativamente — esquecer este comando é clássico."},
   {cmd:"ip route 0.0.0.0 0.0.0.0 192.168.10.254",what:"Cria a rota padrão apontando para o próximo salto (provedor ou roteador vizinho). Sem ela, nada sai para destinos desconhecidos."},
   {cmd:"copy running-config startup-config",what:"Salva a configuração em execução para sobreviver ao reboot. Configurar e não salvar é perder tudo na próxima queda de energia."}
 ]},
 {group:"Segurança/NAT",items:[
   {cmd:"access-list 10 permit 192.168.10.0 0.0.0.255",what:"ACL padrão permitindo a rede .10 inteira (wildcard invertido). Lembre: o que não casa com permit cai no deny implícito."},
   {cmd:"ip access-group 10 in",what:"Aplica a ACL 10 na entrada da interface. Direção importa: in filtra o que chega, out o que sai por ela."},
   {cmd:"ip nat inside",what:"Marca a interface da LAN como lado interno do NAT. Sem inside/outside corretos, nada traduz."},
   {cmd:"ip nat outside",what:"Marca a interface da WAN/provedor como lado externo do NAT. Invertida com a inside, a navegação para."},
   {cmd:"ip nat inside source list 10 interface gigabitEthernet0/0 overload",what:"NAT com PAT: traduz quem casa na ACL 10 para o IP da interface externa, usando portas para atender muitos PCs com um IP só."},
   {cmd:"switchport port-security maximum 2",what:"Limita a porta a no máximo 2 MACs. Combinado ao modo de violação, barra dispositivo estranho plugado na rede."},
   {cmd:"username tecnico privilege 15 secret SENHA_FORTE",what:"Cria usuário local administrativo com senha protegida. Base para login individual e auditoria, em vez de senha compartilhada."},
   {cmd:"service password-encryption",what:"Ofusca senhas em texto claro na configuração exibida. Não é criptografia forte, mas evita senha legível num print de tela."}
 ]}
];

/* ---------- Diagramas F2 (2026-12-25): toda aula com um visual forte ----------
   SVG original gerado por três moldes (fluxo, comparação, pilha) a partir de
   especificações de conteúdo por aula. Classes dg-* já existem no styles.css
   e respondem ao modo noturno; texto grande o bastante para celular. */
function dgEsc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function dgText(x,y,txt,cls,size){
  const lines=String(txt).split("\n");
  return lines.map((ln,i)=>`<text x="${x}" y="${y+i*(size+3)}" text-anchor="middle" class="${cls}" font-size="${size}">${dgEsc(ln)}</text>`).join("");
}
function dgBox(x,y,w,h,cls,label,sub){
  const cx=x+w/2;
  const labelLines=String(label).split("\n").length;
  const longest=Math.max(...String(label).split("\n").map(l=>l.length));
  const labelSize=longest>16?13.5:longest>13?14.5:16;
  const subSize=sub&&sub.length>19?12:sub&&sub.length>16?13:14;
  const startY=sub?y+h/2-(labelLines*10)-2:y+h/2-(labelLines-1)*10+6;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="${cls}"/>`
    +dgText(cx,startY,label,"dg-text",labelSize)
    +(sub?dgText(cx,startY+labelLines*19+4,sub,"dg-small",subSize):"");
}
function dgArrow(x1,y1,x2,y2){
  const dir=x2>=x1?1:-1;
  return `<line x1="${x1}" y1="${y1}" x2="${x2-dir*8}" y2="${y2}" class="dg-line"/>`
    +`<polygon points="${x2},${y2} ${x2-dir*10},${y2-6} ${x2-dir*10},${y2+6}" class="dg-accent"/>`;
}
function dgFlow(spec){
  const n=spec.nodes.length, gap=34, totalW=600, w=(totalW-gap*(n-1))/n, y=92, h=118;
  let out="";
  spec.nodes.forEach((node,i)=>{
    const x=20+i*(w+gap);
    out+=dgBox(x,y,w,h,node[2]||"dg-box",node[0],node[1]);
    if(i<n-1) out+=dgArrow(x+w+4,y+h/2,x+w+gap-4,y+h/2);
  });
  return out;
}
function dgCompare(spec){
  const panel=(x,data,cls)=>{
    let out=`<rect x="${x}" y="56" width="292" height="196" rx="12" class="dg-box"/>`
      +dgText(x+146,88,data[0],"dg-text",17);
    data.slice(1).forEach((row,i)=>{
      out+=dgBox(x+16,102+i*48,260,40,i%2? "dg-box2":cls,row,"");
    });
    return out;
  };
  return panel(20,spec.left,"dg-accent")+panel(328,spec.right,"dg-good");
}
function dgStack(spec){
  const n=spec.rows.length, h=n>5?34:44, gap=8, total=n*h+(n-1)*gap, y0=62+(196-total)/2;
  return spec.rows.map((row,i)=>{
    const y=y0+i*(h+gap);
    return dgBox(70,y,340,h,row[2]||"dg-box",row[0],"")
      +(row[1]?`<text x="428" y="${y+h/2+5}" class="dg-small" font-size="14">${dgEsc(row[1])}</text>`:"");
  }).join("");
}
function dgBuild(spec){
  const body=spec.type==="flow"?dgFlow(spec):spec.type==="compare"?dgCompare(spec):dgStack(spec);
  const note=spec.note?dgBox(20,272,600,62,"dg-box2",spec.note,""):"";
  return {title:spec.title,caption:spec.caption,alt:spec.alt,
    svg:`<svg viewBox="0 0 640 360" role="img" aria-label="${dgEsc(spec.alt)}">`
      +dgText(320,36,spec.title,"dg-title",19)+body+note+`</svg>`};
}
const DIAGRAM_SPECS_F2={
 m1l1:{type:"flow",title:"Rede é conversa entre aparelhos",caption:"Um aparelho só é ilha; rede é o caminho que leva a mensagem de um ao outro, com regras combinadas.",alt:"Diagrama em fluxo: computador, switch, roteador e servidor ligados por setas, mostrando a mensagem atravessando a rede.",nodes:[["💻 Computador","quem pede","dg-box"],["🔀 Switch","entrega na LAN","dg-accent"],["🚦 Roteador","troca de rede","dg-accent"],["🖥️ Servidor","quem responde","dg-good"]],note:"Rede = aparelhos + caminho + regras (protocolos)"},
 m1l2:{type:"compare",title:"LAN, WAN, MAN e PAN",caption:"A diferença é o tamanho do território: do bolso (PAN) ao planeta (WAN), passando pela sala (LAN) e pela cidade (MAN).",alt:"Comparação entre redes pequenas, PAN e LAN, e redes grandes, MAN e WAN, com exemplos de cada uma.",left:["Perto de você","PAN · relógio e fone","LAN · casa e escritório","Um dono só, cabo curto"],right:["Longe de você","MAN · campus e cidade","WAN · internet, filiais","Operadora no meio"] ,note:"Quanto maior a rede, mais gente e equipamento no caminho"},
 m1l3:{type:"compare",title:"Internet x intranet",caption:"A internet é a rua pública; a intranet é o corredor interno da empresa, com a mesma tecnologia e acesso controlado.",alt:"Comparação entre internet pública, aberta a todos, e intranet privada de uma empresa, protegida por login e firewall.",left:["🌐 Internet","Pública, de todo mundo","Sites, e-mail, nuvem","Sem dono único"],right:["🏢 Intranet","Privada, só da empresa","Sistemas internos","Login + firewall na porta"],note:"Mesma tecnologia web; muda quem pode entrar"},
 m1l4:{type:"compare",title:"Topologias e cliente-servidor",caption:"Estrela concentra no switch e isola falhas; malha cria caminhos reservas. E quem pede é cliente, quem atende é servidor.",alt:"Comparação entre topologia em estrela, com switch central, e em malha, com vários caminhos, lembrando os papéis de cliente e servidor.",left:["⭐ Estrela","Tudo passa pelo switch","Um cabo cai, um PC cai","É a LAN de hoje"],right:["🕸️ Malha","Vários caminhos","Um link cai, desvia","Backbone e Wi-Fi mesh"],note:"Cliente pede · servidor atende · os dois são papéis, não caixas"},
 m2l1:{type:"stack",title:"As 7 camadas do OSI",caption:"Cada camada resolve um problema e conversa com a mesma camada do outro lado; diagnosticar é descobrir em qual camada o problema mora.",alt:"Pilha das sete camadas do modelo OSI, da aplicação no topo até a física na base, com um exemplo de cada uma.",rows:[["7 · Aplicação","HTTP, DNS, e-mail","dg-good"],["6 · Apresentação","criptografia, formato","dg-box"],["5 · Sessão","abrir e manter diálogo","dg-box"],["4 · Transporte","TCP/UDP, portas","dg-accent"],["3 · Rede","IP, roteamento","dg-accent"],["2 · Enlace","MAC, switch, VLAN","dg-box2"],["1 · Física","cabo, sinal, Wi-Fi","dg-warn"]],note:"De cima para baixo ao enviar; de baixo para cima ao receber"},
 m2l2:{type:"stack",title:"TCP/IP: as 4 camadas da prática",caption:"A internet real roda em quatro camadas; o OSI é o mapa de estudo, o TCP/IP é o território.",alt:"Pilha das quatro camadas TCP/IP com exemplos de protocolos em cada uma.",rows:[["Aplicação","HTTP, DNS, DHCP, SSH","dg-good"],["Transporte","TCP confiável · UDP rápido","dg-accent"],["Internet","IP, ICMP, roteamento","dg-accent"],["Acesso à rede","Ethernet, Wi-Fi, ARP","dg-box2"]],note:"Cada camada usa o serviço da de baixo e serve a de cima"},
 m3l1:{type:"compare",title:"IPv4, IPv6, público e privado",caption:"IPv4 é o endereço curto que acabou; IPv6 é o longo que sobra. Privado mora dentro de casa, público aparece na internet.",alt:"Comparação entre IPv4 e IPv6 e entre endereços privados de rede local e públicos de internet.",left:["IPv4 · 192.168.1.10","32 bits, 4 números","Privado: 10, 172.16, 192.168","Acabou: NAT segura as pontas"],right:["IPv6 · 2001:db8::1","128 bits, hexadecimal","Endereço para todo aparelho","Sem NAT, direto ao ponto"],note:"Privado não roteia na internet; quem sai é o IP público"},
 m3l2:{type:"flow",title:"Máscara decide, gateway leva",caption:"A máscara diz se o destino é vizinho ou estrangeiro; se for estrangeiro, o pacote vai para o gateway, a porta de saída.",alt:"Fluxo de decisão: o PC compara o destino com a máscara, entrega direto se for da mesma rede ou manda ao gateway se for de outra.",nodes:[["💻 PC","192.168.1.10/24","dg-box"],["🎭 Máscara","mesma rede?","dg-accent"],["✅ Sim: direto","ARP + entrega local","dg-good"],["🚪 Não: gateway","192.168.1.1 roteia","dg-warn"]],note:"Gateway errado = rede local ok, internet morta"},
 m4l1:{type:"compare",title:"TCP x UDP",caption:"TCP é carta registrada com confirmação; UDP é bilhete jogado pela janela — rápido, sem garantia, perfeito para voz e jogo.",alt:"Comparação entre TCP, confiável e ordenado, e UDP, rápido e sem confirmação, com exemplos de uso.",left:["🤝 TCP","Aperto de mão, ACK, ordem","Reenvia o que se perdeu","Web, e-mail, arquivos"],right:["🚀 UDP","Sem aperto de mão","Perdeu, segue o jogo","Voz, vídeo, DNS, jogos"],note:"Confiabilidade custa tempo; tempo real não pode esperar"},
 m4l2:{type:"compare",title:"DNS traduz, DHCP entrega",caption:"DNS é a agenda que vira nome em número; DHCP é a recepção que entrega IP, máscara, gateway e DNS a quem chega.",alt:"Comparação entre DNS, que traduz nomes em endereços, e DHCP, que configura o aparelho automaticamente ao conectar.",left:["📒 DNS","nome → IP","Cache acelera a resposta","Falhou: site não abre"],right:["🏨 DHCP · DORA","Discover, Offer","Request, Ack","Falhou: IP 169.254"],note:"Os dois quebram em silêncio: sintoma parecido, causa diferente"},
 m4l3:{type:"stack",title:"Protocolos e suas portas",caption:"A porta é o número do apartamento: o IP leva ao prédio, a porta entrega no serviço certo.",alt:"Lista de protocolos comuns com suas portas: HTTPS 443, HTTP 80, SSH 22, DNS 53 e ICMP sem porta.",rows:[["HTTPS · 443","site seguro, criptografado","dg-good"],["HTTP · 80","site sem criptografia","dg-box"],["SSH · 22","terminal remoto seguro","dg-accent"],["DNS · 53","nomes viram números","dg-accent"],["ICMP","ping: sem porta, é aviso","dg-warn"]],note:"IP + porta = endereço completo do serviço"},
 m4l4:{type:"stack",title:"Registros DNS: cada um, um trabalho",caption:"A e AAAA apontam para IP, CNAME aponta para outro nome, MX entrega e-mail e PTR faz o caminho inverso.",alt:"Lista dos registros DNS principais: A, AAAA, CNAME, MX, NS e PTR, com a função de cada um.",rows:[["A / AAAA","nome → IPv4 / IPv6","dg-good"],["CNAME","apelido → outro nome","dg-box"],["MX","para onde vai o e-mail","dg-accent"],["NS","quem manda no domínio","dg-box"],["PTR","IP → nome (inverso)","dg-box2"]],note:"E-mail que some quase sempre é MX ou PTR errado"},
 m5l1:{type:"flow",title:"Hub, switch e roteador",caption:"Hub grita para todos, switch entrega pelo MAC só a quem deve, roteador troca de rede pelo IP.",alt:"Fluxo comparando hub que repete para todos, switch que entrega pelo endereço MAC e roteador que liga redes pelo IP.",nodes:[["📢 Hub","repete p/ todos","dg-warn"],["🔀 Switch","MAC, só ao dono","dg-accent"],["🚦 Roteador","IP, outra rede","dg-good"],["🌐 Internet","próxima rede","dg-box"]],note:"Camada 1 repete · camada 2 entrega · camada 3 roteia"},
 m5l2:{type:"compare",title:"Firewall, AP e cabeamento",caption:"Firewall decide quem passa, o AP abre a porta do Wi-Fi e o cabo bem feito sustenta tudo — até 100 metros no par trançado.",alt:"Comparação entre firewall que filtra tráfego, ponto de acesso Wi-Fi e cabeamento estruturado com seu limite de distância.",left:["🧱 Firewall","Regra: passa ou barra","Por IP, porta e aplicação","A fronteira da rede"],right:["📶 AP + cabo","AP = ponte Wi-Fi/cabo","Cat6 até 100 m de canal","Longe? Fibra óptica"],note:"Sinal fraco e queda intermitente moram na camada física"},
 m6l2:{type:"flow",title:"Tabela de rotas: o mapa do roteador",caption:"Para cada destino, a tabela guarda o próximo salto; rota mais específica vence, e a padrão pega o resto.",alt:"Fluxo mostrando um pacote chegando ao roteador, consultando a tabela de rotas e saindo pelo próximo salto.",nodes:[["📦 Pacote","destino 10.0.2.5","dg-box"],["🗺️ Tabela","rede → próximo salto","dg-accent"],["🎯 Mais específica","/24 vence /16","dg-good"],["🚪 Rota padrão","0.0.0.0/0: o resto","dg-box2"]],note:"Estática é manual; dinâmica (OSPF) se recalcula sozinha"},
 m6l4:{type:"flow",title:"OSPFv3: vizinhos IPv6 se conhecem",caption:"Hellos pelo endereço link-local formam a adjacência, todos compartilham o mesmo mapa e o custo escolhe o caminho.",alt:"Fluxo do OSPFv3: hellos entre vizinhos IPv6, adjacência, banco de dados do mapa e escolha do caminho de menor custo.",nodes:[["👋 Hello","via fe80:: link-local","dg-box"],["🤝 Adjacência","DR/BDR organizam","dg-accent"],["🗺️ LSDB","mesmo mapa p/ todos","dg-accent"],["🏆 Menor custo","Dijkstra decide","dg-good"]],note:"Ativa na interface: ipv6 ospf 1 area 0"},
 m7l1:{type:"compare",title:"Bandas Wi-Fi: alcance x velocidade",caption:"2,4 GHz vai longe e atravessa parede, mas é lento e disputado; 5 e 6 GHz são rápidos e curtos.",alt:"Comparação entre as bandas Wi-Fi de 2,4 GHz, de maior alcance, e 5 e 6 GHz, mais rápidas e de menor alcance.",left:["🐢 2,4 GHz","Longe, atravessa parede","Poucos canais, muita briga","IoT e casa grande"],right:["🚀 5 / 6 GHz","Perto, muito rápido","Muitos canais livres","Vídeo, jogo, trabalho"],note:"Wi-Fi lento no quarto longe quase sempre é banda e distância"},
 m8l2:{type:"stack",title:"Defesa em profundidade",caption:"Nenhuma barreira sozinha segura tudo: camadas de proteção fazem o invasor tropeçar várias vezes.",alt:"Pilha de camadas de defesa: pessoas treinadas, firewall, segmentação, atualizações e backup.",rows:[["Pessoas","senha forte, desconfiar de link","dg-good"],["Perímetro","firewall, VPN, filtro","dg-accent"],["Segmentação","VLANs isolam o estrago","dg-accent"],["Atualizações","corrigir a falha conhecida","dg-box"],["Backup","a última linha: voltar atrás","dg-warn"]],note:"Se uma camada falha, a próxima ainda está de pé"},
 m8l3:{type:"flow",title:"AAA: quem é, o que pode, o que fez",caption:"Autenticação confirma a identidade, autorização define o limite e auditoria registra tudo — TACACS+ ou RADIUS no meio.",alt:"Fluxo do AAA: usuário se autentica, recebe autorização conforme o perfil e cada ação fica registrada.",nodes:[["🪪 Autenticação","quem é você?","dg-box"],["🔑 Autorização","o que pode fazer?","dg-accent"],["📝 Auditoria","o que você fez?","dg-good"],["🖥️ Servidor AAA","TACACS+ / RADIUS","dg-box2"]],note:"TACACS+ separa os três As; RADIUS junta autenticação+autorização"},
 m9l1:{type:"flow",title:"A escada do ping",caption:"Ping em escada corta o problema ao meio a cada degrau: gateway, IP externo, nome — o primeiro que falha mostra onde cavar.",alt:"Escada de testes de ping: primeiro o gateway, depois um IP externo, depois um nome de site.",nodes:[["1 · Gateway","minha rede vive?","dg-box"],["2 · IP externo","saio p/ internet?","dg-accent"],["3 · Nome","DNS traduz?","dg-good"],["🎯 Diagnóstico","primeira falha manda","dg-warn"]],note:"Um teste por vez, do perto para o longe"},
 m9l2:{type:"stack",title:"Método de diagnóstico",caption:"Método vence chute: delimitar, levantar hipótese, testar uma mudança por vez e registrar o que foi aprendido.",alt:"Pilha dos passos do método de diagnóstico de rede, de delimitar o problema até documentar a solução.",rows:[["1 · Delimitar","um ou todos? desde quando?","dg-box"],["2 · Hipótese","causa provável por camada","dg-accent"],["3 · Testar","uma mudança por vez","dg-accent"],["4 · Confirmar","o sintoma sumiu de verdade?","dg-good"],["5 · Documentar","o próximo agradece","dg-box2"]],note:"Reiniciar tudo apaga as pistas antes de lê-las"},
 m10l1:{type:"compare",title:"Nuvem x servidor próprio",caption:"Nuvem aluga escala e transfere a manutenção; servidor próprio dá controle total e a conta de luz junto.",alt:"Comparação entre computação em nuvem, alugada e escalável, e infraestrutura própria, com controle e manutenção locais.",left:["☁️ Nuvem","Paga pelo uso, escala rápido","Alta disponibilidade pronta","Depende da internet"],right:["🏠 Próprio","Controle total dos dados","Custo fixo, manutenção sua","Escalar demora e custa"],note:"Alta disponibilidade = sem ponto único de falha"},
 m10l2:{type:"compare",title:"SDN separa cérebro e músculo",caption:"No SDN, um controlador central decide os caminhos e os equipamentos só executam — a rede vira software programável.",alt:"Comparação entre rede tradicional, com decisão em cada equipamento, e SDN, com controlador central programando os equipamentos.",left:["🧠 Tradicional","Cada caixa decide sozinha","Configurar uma a uma","Erro humano repetido"],right:["🎛️ SDN","Controlador decide tudo","API programa a rede","Mudança em segundos"],note:"Plano de controle decide · plano de dados encaminha"},
 m10l3:{type:"flow",title:"IA nas operações, com supervisão",caption:"A IA observa, sugere e até executa o rotineiro — mas quem aprova mudança crítica continua sendo gente.",alt:"Fluxo de IA em operações de rede: coleta de dados, análise, sugestão de ação e aprovação humana antes de executar.",nodes:[["📡 Coleta","logs, SNMP, tráfego","dg-box"],["🧠 Análise","padrão e anomalia","dg-accent"],["💡 Sugestão","causa provável","dg-accent"],["🧑 Aprovação","humano decide","dg-good"]],note:"Automatizar o rotineiro; supervisionar o crítico"},
 m8l4:{type:"flow",title:"ACL: o porteiro com a lista",caption:"O pacote é comparado regra a regra, na ordem; a primeira que casa decide — e o que não casa com nenhuma cai no deny implícito.",alt:"Fluxo de um pacote passando por uma ACL: regras de permit e deny em ordem e o deny implícito no fim da lista.",nodes:[["📦 Pacote","origem e destino","dg-box"],["📋 Regras em ordem","1ª que casa decide","dg-accent"],["✅ Permit","passa","dg-good"],["⛔ Deny implícito","resto é barrado","dg-warn"]],note:"Whitelist: só passa quem está na lista"},
 m6l7:{type:"flow",title:"NAT/PAT: muitos saem por um IP",caption:"Inside é a rede de dentro, outside é a rua; o PAT troca IP e porta e anota na tabela para a resposta voltar ao dono.",alt:"Fluxo do NAT: PC da rede interna, roteador traduzindo endereço e porta, e a internet vendo só o IP público.",nodes:[["💻 Inside","192.168.10.5:51000","dg-box"],["🔁 Roteador NAT","traduz e anota","dg-accent"],["🌐 Outside","203.0.113.2:51000","dg-good"],["↩️ Resposta","tabela devolve ao dono","dg-box2"]],note:"Overload = vários PCs dividindo um IP público"},
 m8l5:{type:"compare",title:"Golpes e defesas da camada 2",caption:"Na camada 2 o ataque é local e rápido: DHCP falso, ARP envenenado e MAC demais — cada um tem sua defesa no switch.",alt:"Comparação entre ataques de camada 2, como DHCP falso e ARP spoofing, e defesas como DHCP snooping, DAI e port security.",left:["🎭 Ataques","DHCP falso distribui IP","ARP spoofing desvia tráfego","Switch de invasor na porta"],right:["🛡️ Defesas","DHCP snooping + trust","DAI confere o ARP","Port security + BPDU Guard"],note:"Porta de usuário é fronteira: trate como tal"},
 m9l5:{type:"compare",title:"Três respostas do ping",caption:"Resposta com TTL é o destino vivo; host inacessível respondido pelo seu próprio IP é o destino que não existe; timeout é silêncio.",alt:"Comparação entre ping com resposta e TTL, host de destino inacessível respondido pela própria máquina e timeout com cem por cento de perda.",left:["✅ Destino vivo","Resposta de 192.168.10.50","bytes=32 tempo=1ms TTL=128","Alguém mora nesse IP"],right:["⚠️ IP vazio","Resposta do seu próprio IP","Host de destino inacessível","Ninguém mora aí: livre"],note:"Estatística diz 0% de perda, mas quem respondeu foi você"},
 m10l5:{type:"stack",title:"Severidades do syslog: 0 a 7",caption:"Zero é emergência total, sete é depuração: quanto menor o número, maior o incêndio.",alt:"Pilha das severidades do syslog de zero, emergência, até sete, depuração, com exemplos.",rows:[["0-2 · Emergência/Alerta/Crítico","sistema inutilizável","dg-warn"],["3 · Erro","algo quebrou","dg-warn"],["4 · Aviso","pode virar problema","dg-box"],["5-6 · Notificação/Informação","rotina registrada","dg-accent"],["7 · Debug","detalhe para investigar","dg-box2"]],note:"Facility diz quem falou; severidade diz o tamanho do problema"}
};
const DIAGRAMS_F2={};
for(const [id,spec] of Object.entries(DIAGRAM_SPECS_F2)) DIAGRAMS_F2[id]=dgBuild(spec);

/* ---------- Integração do conteúdo novo (2026-12-20) ----------
   Frente 1: 6 lições das lacunas CCNA anexadas ao fim dos módulos certos
   (IDs novos; progresso antigo intacto — aula concluída continua
   desbloqueada). Frente 3: 4ª questão em 18 lições (índice 3, sem mexer
   nos índices 0-2 já revisados), cenários e diagramas. */
NEW_LESSONS_F1.forEach(({module,lesson})=>{
  const mod=MODULES.find(m=>m.id===module);
  if(mod) mod.lessons.push(lesson);
  const d=NEW_DEEPENING_F1[lesson.id];
  if(d){
    lesson.theory=d.theory; lesson.deep=d.deep;
    lesson.mistake=d.mistake; lesson.practice=d.practice;
    lesson.quiz=[...lesson.quiz,d.extra];
  }
});
Object.assign(DEEPENING,NEW_DEEPENING_F1);
Object.assign(CHECKPOINTS,NEW_CHECKPOINTS_F1);
Object.assign(LESSON_DIAGRAMS,NEW_DIAGRAMS_F1,EXTRA_DIAGRAMS);
/* F2: mesmo padrão da F1 — aulas anexadas ao fim dos módulos certos. */
NEW_LESSONS_F2.forEach(({module,lesson})=>{
  const mod=MODULES.find(m=>m.id===module);
  if(mod) mod.lessons.push(lesson);
  const d=NEW_DEEPENING_F2[lesson.id];
  if(d){
    lesson.theory=d.theory; lesson.deep=d.deep;
    lesson.mistake=d.mistake; lesson.practice=d.practice;
    lesson.quiz=[...lesson.quiz,d.extra];
  }
});
Object.assign(DEEPENING,NEW_DEEPENING_F2);
Object.assign(CHECKPOINTS,NEW_CHECKPOINTS_F2);
Object.assign(LESSON_DIAGRAMS,DIAGRAMS_F2);
TROUBLE_SCENARIOS.push(...NEW_TROUBLE_F2);
for(const [lessonId,questions] of Object.entries({...EXTRA_QUESTIONS,...EXTRA_QUESTIONS_F2})){
  const lesson=MODULES.flatMap(m=>m.lessons).find(l=>l.id===lessonId);
  if(lesson) lesson.quiz.push(...questions);
}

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
  {code:"1.2",title:"Hypervisors, máquinas virtuais e containers",status:"covered",lessons:["m5l3"],note:"Aula própria com diagrama: hypervisor tipo 1/2, VM x container e vSwitch."},
  {code:"1.3",title:"Endereçamento e subnetting IPv4 (público e privado)",status:"covered",lessons:["m3l1","m3l2","m3l3"],note:"Conceito, CIDR e treinador de subnetting com prática."},
  {code:"1.4",title:"Endereçamento IPv6 e dimensionamento de prefixo",status:"partial",lessons:["m3l1","m10l2"],note:"Base de IPv6 e SLAAC; falta EUI-64 modificado e prática de prefixos."},
  {code:"1.5",title:"Princípios de wireless (bandas, RF, segurança, interferência)",status:"covered",lessons:["m7l1","m7l2"],note:"Bandas, canais, interferência e WPA2/WPA3 cobertos."},
  {code:"1.6",title:"Conectividade de clientes cabeados e wireless",status:"partial",lessons:["m9l1","m9l5","m9l2"],note:"Ping/ipconfig com leitura fina e caso SIP; faltam comandos wireless por sistema operacional."},
  {code:"1.7",title:"DHCPv4: cliente, servidor e relay",status:"partial",lessons:["m4l2"],note:"Conceito e cena DORA; falta configuração em IOS e relay."}
 ]},
 {id:"d2",code:"2.0",title:"Switching e Acesso à Rede",en:"Switching and Network Access",weight:25,modules:["m2","m5","m6","m9"],topics:[
  {code:"2.1",title:"Conectividade switch-switch e switch-roteador (trunk, LACP, SVI)",status:"partial",lessons:["m6l1","m5l1"],note:"VLAN e trunk 802.1Q; faltam EtherChannel/LACP e SVI na prática."},
  {code:"2.2",title:"Portas de acesso: VLAN, PoE, port-channel e LACP",status:"partial",lessons:["m6l1"],note:"Porta access e VLAN; PoE e LACP ainda não aparecem."},
  {code:"2.3",title:"Validar documentação com CDP e LLDP",status:"covered",lessons:["m9l3"],note:"Aula própria + prática de show cdp neighbors no terminal IOS."},
  {code:"2.4",title:"Diagnosticar camadas 2/3 com show, ping e captura",status:"covered",lessons:["m9l1","m9l2"],note:"Ping, traceroute, método e comandos show no terminal IOS; captura de pacotes fica como leitura complementar."},
  {code:"2.5",title:"Rapid PVST+ (spanning tree)",status:"partial",lessons:["m6l5"],note:"Aula própria com diagrama de raiz e portas; falta prática de configuração do STP."}
 ]},
 {id:"d3",code:"3.0",title:"Roteamento IP",en:"IP Routing",weight:20,modules:["m2","m6"],topics:[
  {code:"3.1",title:"Interpretar a tabela de rotas e o próximo salto",status:"covered",lessons:["m6l2","m6l4"],note:"Protocolo, prefixo, distância administrativa, métrica e rota padrão."},
  {code:"3.2",title:"Roteamento estático IPv4 e IPv6",status:"covered",lessons:["m6l2"],note:"Conceito + missão de rota estática configurada e conferida no terminal IOS."},
  {code:"3.3",title:"OSPFv2 (IPv4) e OSPFv3 (IPv6), área única",status:"partial",lessons:["m6l2","m6l4"],note:"Adjacência, DR/BDR, Router ID e OSPFv3; falta laboratório de comandos."},
  {code:"3.4",title:"Redundância de primeiro salto (HSRP e VRRP)",status:"partial",lessons:["m6l6"],note:"Aula própria com diagrama de gateway virtual; falta prática de configuração."}
 ]},
 {id:"d4",code:"4.0",title:"Serviços e Segurança de Rede",en:"Network Services and Security",weight:20,modules:["m4","m5","m6","m8"],topics:[
  {code:"4.1",title:"Usuários locais e AAA com TACACS+ e RADIUS",status:"partial",lessons:["m8l3"],note:"Conceito e escolha do protocolo; falta prática de configuração."},
  {code:"4.2",title:"Transferência segura de arquivos (SFTP/SCP)",status:"partial",lessons:["m4l3"],note:"Mencionado com SSH/FTP; falta o fluxo de backup e atualização."},
  {code:"4.3",title:"NAT/PAT em roteadores",status:"covered",lessons:["m6l3","m6l7"],note:"Conceito + aula de configuração e missão PAT com overload no terminal IOS."},
  {code:"4.4",title:"Diagnosticar registros DNS (A, AAAA, CNAME, MX, NS, PTR)",status:"covered",lessons:["m4l2","m4l4"],note:"Todos os registros nomeados, com diagnóstico por sintoma."},
  {code:"4.5",title:"VPN IPsec de acesso remoto e site a site",status:"partial",lessons:["m8l1"],note:"VPN e criptografia em conceito; falta IPsec e modos de transporte."},
  {code:"4.6",title:"ACLs IPv4 (padrão, estendida, numerada e nomeada)",status:"covered",lessons:["m8l4"],note:"Aula própria (wildcard, ordem, deny implícito, whitelist) + missão ACL no terminal IOS e cenário de ACL que bloqueou demais."},
  {code:"4.7",title:"Segurança de camada 2 (snooping, DAI, port security…)",status:"partial",lessons:["m8l5","m8l2"],note:"Aula própria de port security, DHCP snooping e DAI + missão port-security; falta praticar snooping/DAI em comandos."}
 ]},
 {id:"d5",code:"5.0",title:"IA, Operações e Gerenciamento de Rede",en:"AI, and Network Operations and Management",weight:10,modules:["m9","m10"],topics:[
  {code:"5.1",title:"Papel da IA agêntica nas operações",status:"covered",lessons:["m10l3"],note:"Agentes, supervisão humana e limites da automação."},
  {code:"5.2",title:"Escolher prompt para IA generativa com segurança",status:"covered",lessons:["m10l3"],note:"Classificação de dados, persona, instruções e formato de saída."},
  {code:"5.3",title:"Abordagens de gerenciamento (dispositivo, nuvem, controlador, IaC)",status:"partial",lessons:["m10l1","m10l2"],note:"Cloud e SDN presentes; falta comparar os modelos de gestão."},
  {code:"5.4",title:"Função do SNMP nas operações",status:"covered",lessons:["m9l4"],note:"Aula própria: gerente, agente, MIB/OID, polling, trap e SNMPv3."},
  {code:"5.5",title:"Automação com Ansible executando comandos",status:"partial",lessons:["m10l4"],note:"Aula própria de inventário, playbook e idempotência; falta executar um playbook de verdade."},
  {code:"5.6",title:"Interpretar syslog: conteúdo, severidade e facilities",status:"partial",lessons:["m10l5","m9l2"],note:"Aula própria de formato, severidades 0-7 e facilities; falta prática de leitura de logs reais."}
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
  iosDone:{}, scenarioDone:{},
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
  for(const field of ["iosDone","scenarioDone"]){
    if(isPlainObject(raw[field])){
      for(const id of Object.keys(raw[field]).slice(0,100)){
        if(/^[a-z0-9-]{1,40}$/.test(id) && raw[field][id]===true) out[field][id]=true;
      }
    }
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
/* Cenas F2 (2026-12-25): ACL filtrando, NAT traduzindo e tag de VLAN. */
Object.assign(PACO_SCENES,{
  m8l4:{
    title:"O porteiro da ACL",
    nodes:[
      {id:"pc",label:"PC da LAN",emoji:"💻",x:80,y:150},
      {id:"acl",label:"ACL no roteador",emoji:"🧱",x:300,y:70},
      {id:"server",label:"Servidor",emoji:"🖥️",x:560,y:150},
      {id:"guest",label:"Visitante",emoji:"🧳",x:300,y:185}
    ],
    steps:[
      {at:"pc",dur:4200,text:"Sou um pacote da rede autorizada, 192.168.10.5, querendo falar com o servidor. Na porta do roteador tem um porteiro: a ACL."},
      {from:"pc",to:"acl",dur:4400,text:"O porteiro lê a lista de cima para baixo: a primeira regra que casa comigo decide meu destino. Regra 10: permit 192.168.10.0/24."},
      {from:"acl",to:"server",dur:4400,text:"Casei com o permit! Passo direto para o servidor. Quem está na whitelist nem percebe o porteiro."},
      {from:"guest",to:"acl",dur:4400,text:"Agora vem um pacote de outra rede, 192.168.99.7, com usuário e senha certos. Ele também bate na porta da ACL."},
      {at:"acl",dur:4600,text:"Nenhuma regra casa com ele... e no fim de toda ACL mora o deny implícito: o que não foi permitido é barrado, em silêncio."},
      {from:"acl",to:"guest",dur:4400,text:"Barrado! Não é senha errada: é o endereço de origem que não está na lista. ACL confere de onde você vem, não só quem você é. 🧱"}
    ]
  },
  m6l7:{
    title:"NAT: trocando de roupa na porta",
    nodes:[
      {id:"pc",label:"PC 192.168.10.5",emoji:"💻",x:90,y:150},
      {id:"router",label:"Roteador NAT",emoji:"🔁",x:335,y:70},
      {id:"site",label:"Site na internet",emoji:"🌐",x:580,y:150}
    ],
    steps:[
      {at:"pc",dur:4200,text:"Meu endereço é privado, 192.168.10.5, porta 51000. Na internet ninguém sabe responder para esse endereço — ele só existe aqui dentro."},
      {from:"pc",to:"router",dur:4400,text:"Chego ao roteador pela interface inside, o lado de dentro. Ele confere a ACL: minha rede pode traduzir? Pode!"},
      {at:"router",dur:4600,text:"Ele troca meu remetente pelo IP público dele, 203.0.113.2, mantendo uma porta para me reconhecer — e anota tudo na tabela de tradução. Isso é o PAT, o overload."},
      {from:"router",to:"site",dur:4400,text:"Saio pela interface outside vestido de IP público. Para o site, quem pediu foi o roteador — ele nem sabe que eu existo."},
      {from:"site",to:"router",dur:4400,text:"A resposta volta para 203.0.113.2 na porta anotada. O roteador consulta a tabela: essa porta é do PC 192.168.10.5!"},
      {from:"router",to:"pc",dur:4400,text:"Ele desfaz a troca e me entrega a resposta em casa. Vários PCs, um IP público, zero confusão — graças à tabela. 🔁"}
    ]
  },
  m6l1:{
    title:"A etiqueta da VLAN no trunk",
    nodes:[
      {id:"pc",label:"PC Vendas",emoji:"💻",x:80,y:150},
      {id:"sw1",label:"Switch A",emoji:"🔀",x:270,y:70},
      {id:"sw2",label:"Switch B",emoji:"🔀",x:460,y:150},
      {id:"dest",label:"PC Vendas 2",emoji:"💻",x:600,y:70}
    ],
    steps:[
      {at:"pc",dur:4200,text:"Estou na VLAN 10, a de Vendas, ligado numa porta access. Para mim, VLAN nem existe: eu só mando o quadro e pronto."},
      {from:"pc",to:"sw1",dur:4400,text:"O Switch A recebe meu quadro sem etiqueta e sabe, pela porta, que sou da VLAN 10. Mas o caminho até o outro switch é um trunk, compartilhado."},
      {at:"sw1",dur:4600,text:"No trunk, quadros de várias VLANs viajam pelo mesmo cabo. Para não misturar, o switch cola uma etiqueta 802.1Q no meu quadro: VLAN 10."},
      {from:"sw1",to:"sw2",dur:4400,text:"Viajo etiquetado pelo trunk. O Switch B lê a etiqueta e sabe: este pacote é de Vendas, não do Financeiro."},
      {from:"sw2",to:"dest",dur:4400,text:"Na porta access de saída, a etiqueta é arrancada e chego limpo ao outro PC de Vendas. Ele nem fica sabendo da viagem."},
      {at:"dest",dur:4400,text:"É assim que um cabo só carrega várias redes isoladas: a etiqueta 802.1Q é o crachá de cada VLAN no trunk. 🏷️"}
    ]
  }
});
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
      const dg=LESSON_DIAGRAMS[lesson.id];
      const diagramCard=dg?`<article class="card step" style="margin-bottom:1rem"><h2>${icon('eye')} Visualizar — ${esc(dg.title)}</h2>
        <figure class="lesson-diagram">${dg.svg}<figcaption>${esc(dg.caption)}</figcaption></figure></article>`:"";
      body=(scenes.length?scenes.map(sc=>`<article class="card step" style="margin-bottom:1rem"><h2>${icon('eye')} Visualizar — ${esc(sc.title)}</h2>${sceneHTML(sc)}</article>`).join(""):"")
      +(diagramCard || (scenes.length?"":`<article class="card step"><h2>${icon('eye')} Visualizar</h2>
      <div class="diagram">${lesson.visual.map((v,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<span class="box">${esc(v)}</span>`).join("")}</div>
      <p class="muted">Imagine eu, o pacotinho, atravessando cada etapa dessa imagem.</p></article>`));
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
        <div class="speech">${answers.every((a,i)=>a===lesson.quiz[i].answer)?"Perfeito! Você mandou bem demais!":answers.filter((a,i)=>a===lesson.quiz[i].answer).length>=Math.ceil(lesson.quiz.length*2/3)?"Muito bem! O que você errou volta hoje na Revisão, para fixar.":`Quase lá! Para concluir a aula, acerte pelo menos ${Math.ceil(lesson.quiz.length*2/3)} de ${lesson.quiz.length}. Reveja as explicações e tente de novo — as erradas já entraram na Revisão de hoje.`}</div></div>`:""}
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
      if(first && score<Math.ceil(lesson.quiz.length*2/3)){
        save();
        toast(`Para concluir, acerte pelo menos ${Math.ceil(lesson.quiz.length*2/3)} de ${lesson.quiz.length}. Você consegue!`);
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
  </section>
  <section id="ios-terminal" style="margin-top:1rem" aria-label="Terminal IOS simulado">${iosTerminalHTML()}</section>
  ${scenarioHTML()}
  ${practiceHTML()}`;
  paintPacos();
  bindIosTerminal($("#ios-terminal"));
  bindScenarios($("#app"));
  bindPractice($("#app"));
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

/* ---------- Cenários de troubleshooting (decisão ramificada) ----------
   Cada cenário: situação real, passos de diagnóstico com opções.
   Opção boa avança; opção ruim explica o porquê e deixa tentar de novo
   sem punir — o método (camadas, uma mudança por vez) é o conteúdo. */
let scenarioState={id:null,step:0,feedback:null,done:false};
function scenarioHTML(){
  const cur=TROUBLE_SCENARIOS.find(sc=>sc.id===scenarioState.id);
  return `<section class="card" style="margin-top:1rem" aria-label="Cenários de troubleshooting">
    <h2>${icon('search')} Cenários: a rede caiu, e agora?</h2>
    <p class="muted">Diagnóstico de verdade, passo a passo. Escolha o próximo teste — errar aqui é grátis e ensina o método.</p>
    <div class="scenario-grid">
    ${TROUBLE_SCENARIOS.map(sc=>`<article class="card">
      <h3>${esc(sc.title)} ${state.scenarioDone[sc.id]?"✅":""}</h3>
      <p class="muted">${esc(sc.intro)}</p>
      <button type="button" class="btn ${scenarioState.id===sc.id?"btn-ghost":"btn-blue"}" data-scenario="${sc.id}">${state.scenarioDone[sc.id]?"Jogar de novo":"Começar cenário"}</button>
    </article>`).join("")}
    </div>
    <div id="scenario-stage" style="margin-top:1rem" aria-live="polite">${cur?scenarioStageHTML(cur):""}</div>
  </section>`;
}
function scenarioStageHTML(sc){
  if(scenarioState.done){
    return `<div class="feedback good"><b>🎉 Cenário resolvido!</b> Você diagnosticou com método: hipótese, teste, evidência. ${state.scenarioDone[sc.id]?"":""}</div>
    <p><button type="button" class="btn btn-ghost" data-scenario-close="1">Fechar cenário</button></p>`;
  }
  const step=sc.steps[scenarioState.step];
  if(!step) return "";
  const order=step.options.map((o,i)=>i);
  return `<article class="card">
    <h3>${esc(sc.title)} — passo ${scenarioState.step+1} de ${sc.steps.length}</h3>
    <p class="lesson-text"><b>${esc(step.prompt)}</b></p>
    <div role="group" aria-label="Opções de diagnóstico">
    ${order.map(i=>`<button type="button" class="option" data-scenario-opt="${i}">${esc(step.options[i].text)}</button>`).join("")}
    </div>
    ${scenarioState.feedback?`<div class="feedback ${scenarioState.feedback.good?"good":"bad"}">${scenarioState.feedback.good?"✅":"💡"} ${esc(scenarioState.feedback.text)}</div>`:""}
  </article>`;
}
function bindScenarios(root){
  if(!root) return;
  $$("[data-scenario]",root).forEach(btn=>btn.onclick=()=>{
    scenarioState={id:btn.dataset.scenario,step:0,feedback:null,done:false};
    renderLab();
    const stage=$("#scenario-stage"); if(stage) stage.scrollIntoView({block:"center",behavior:scrollBehavior()});
  });
  const close=$("[data-scenario-close]",root);
  if(close) close.onclick=()=>{ scenarioState={id:null,step:0,feedback:null,done:false}; renderLab(); };
  $$("[data-scenario-opt]",root).forEach(btn=>btn.onclick=()=>{
    const sc=TROUBLE_SCENARIOS.find(x=>x.id===scenarioState.id);
    if(!sc) return;
    const step=sc.steps[scenarioState.step];
    const opt=step && step.options[Number(btn.dataset.scenarioOpt)];
    if(!opt) return;
    if(opt.good){
      scenarioState.feedback={good:true,text:opt.feedback};
      if(scenarioState.step>=sc.steps.length-1){
        scenarioState.done=true;
        if(!state.scenarioDone[sc.id]){
          state.scenarioDone[sc.id]=true;
          missionsToday().lab=true;
          const granted=awardXP("lab",15);
          toast(granted?`🎉 Cenário resolvido! +${granted} XP`:"🎉 Cenário resolvido!");
          confetti();
        }
        save();
      }else{
        scenarioState.step++;
      }
    }else{
      scenarioState.feedback={good:false,text:opt.feedback+" Tente outra opção."};
    }
    renderLab();
    const stage=$("#scenario-stage"); if(stage) stage.scrollIntoView({block:"center",behavior:scrollBehavior()});
  });
}

/* ---------- Prática rápida: flashcards, cheat sheet e glossário ----------
   Recuperação ativa sem XP (para não virar farm): o cartão mostra a
   pergunta, o aluno tenta lembrar antes de virar. Cheat sheet e glossário
   são referência rápida offline, dentro do laboratório. */
let flashState={idx:0,flipped:false,order:null};
function flashOrder(){
  if(!flashState.order || flashState.order.length!==FLASHCARDS.length){
    flashState.order=FLASHCARDS.map((_,i)=>i);
  }
  return flashState.order;
}
function practiceHTML(){
  const order=flashOrder();
  const card=FLASHCARDS[order[flashState.idx % order.length]];
  const lesson=card && lessonById[card.lesson];
  return `<section class="card" style="margin-top:1rem" aria-label="Prática rápida e referência">
    <h2>${icon('zap')} Prática rápida e referência</h2>
    <p class="muted">Flashcards de recuperação ativa: tente responder de cabeça antes de virar o cartão. É o mesmo músculo da revisão inteligente, sem pressa e sem XP.</p>
    <article class="flashcard" aria-live="polite">
      <p class="flashcard-count">Cartão ${flashState.idx+1} de ${FLASHCARDS.length}${lesson?` · ${esc(lesson.title)}`:""}</p>
      <p class="flashcard-front">${esc(card.front)}</p>
      ${flashState.flipped?`<p class="flashcard-back">${esc(card.back)}</p>`:`<p class="muted">Pense na resposta… depois vire.</p>`}
      <p class="flashcard-actions">
        <button type="button" class="btn btn-blue" data-flash-flip="1">${flashState.flipped?"Esconder resposta":"Virar cartão"}</button>
        <button type="button" class="btn btn-ghost" data-flash-prev="1">← Anterior</button>
        <button type="button" class="btn btn-ghost" data-flash-next="1">Próximo →</button>
        <button type="button" class="btn btn-ghost" data-flash-shuffle="1">Embaralhar</button>
        ${lesson?`<button type="button" class="btn btn-ghost" data-flash-lesson="${lesson.id}">Abrir a aula</button>`:""}
      </p>
    </article>
    <details class="practice-details">
      <summary>📋 Cheat sheet de comandos</summary>
      ${CHEAT_SHEET.map(g=>`<h3>${esc(g.group)}</h3>
      <ul class="cheat-list">${g.items.map(it=>`<li><code>${esc(it.cmd)}</code><span>${esc(it.what)}</span></li>`).join("")}</ul>`).join("")}
    </details>
    <details class="practice-details">
      <summary>📖 Glossário rápido</summary>
      <dl class="glossary">${GLOSSARY.map(g=>`<div><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join("")}</dl>
    </details>
  </section>`;
}
function bindPractice(root){
  if(!root) return;
  const rerender=()=>{ renderLab(); const el=$("[aria-label='Prática rápida e referência']"); if(el) el.scrollIntoView({block:"center",behavior:scrollBehavior()}); };
  const flip=$("[data-flash-flip]",root);
  if(flip) flip.onclick=()=>{ flashState.flipped=!flashState.flipped; rerender(); };
  const next=$("[data-flash-next]",root);
  if(next) next.onclick=()=>{ flashState.idx=(flashState.idx+1)%FLASHCARDS.length; flashState.flipped=false; rerender(); };
  const prev=$("[data-flash-prev]",root);
  if(prev) prev.onclick=()=>{ flashState.idx=(flashState.idx-1+FLASHCARDS.length)%FLASHCARDS.length; flashState.flipped=false; rerender(); };
  const shuf=$("[data-flash-shuffle]",root);
  if(shuf) shuf.onclick=()=>{ flashState.order=shuffled(FLASHCARDS.map((_,i)=>i)); flashState.idx=0; flashState.flipped=false; rerender(); };
  const open=$("[data-flash-lesson]",root);
  if(open) open.onclick=()=>openLesson(open.dataset.flashLesson);
}

/* ============================================================================
   FRENTE 2 — Terminal IOS simulado com missões (seção do Laboratório)
   ----------------------------------------------------------------------------
   Desenho:
   - Motor PURO e testável (createIosDevice / iosExec / iosPrompt /
     IOS_MISSIONS / IOS_CHECKS / applyIosMissionSetup): nenhum acesso a DOM,
     localStorage ou helpers do app. Roda em Node sem navegador.
     iosExec(dev, linha) muta `dev` e devolve {output, ok, hint?}.
     Erro nunca é beco sem saída: comando desconhecido, modo errado e
     IP/máscara inválidos sempre devolvem uma dica do próximo passo.
   - Missões declarativas: cada step tem `check` (nome de uma função pura em
     IOS_CHECKS, que lê só o estado do dispositivo). A UI usa os checks para
     pintar o progresso; a conclusão é "todos os checks verdadeiros".
     Algumas missões têm `setup` (preset aplicado por applyIosMissionSetup)
     para o cenário fazer sentido (ex.: diagnóstico já nasce com IP e rota).
   - UI fina por cima: iosTerminalHTML() devolve o HTML da seção e
     bindIosTerminal(root) liga os eventos. `root` é o elemento CONTÊINER da
     seção (ex.: <section id="ios-terminal">); ao redesenhar, só o innerHTML
     desse contêiner é trocado — o resto do laboratório fica intacto.
     Integração sugerida no renderLab():
        <section id="ios-terminal">${iosTerminalHTML()}</section>
        bindIosTerminal(document.querySelector("#ios-terminal"));
     Estado da UI em `iosState` (missão atual, dispositivo, histórico).
     Concluir missão grava state.iosDone[id]=true + save() e dá
     awardXP("lab",15) só na primeira conclusão.
   - CSS (definido fora daqui): ios-screen, ios-line, ios-input-row,
     ios-steps, ios-step-done. Reusa card/btn/btn-blue/btn-ghost/chip/
     muted/pill do app.
   ============================================================================ */

/* ------------------------------- Missões --------------------------------- */

const IOS_MISSIONS = [
  {
    id: "ios1",
    title: "Primeiros comandos show",
    lesson: "m9l1",
    device: "router",
    setup: "show",
    brief: "Entre no modo privilegiado e inspecione o roteador: veja as interfaces e a versão do IOS. Comandos show são os olhos do técnico — não alteram nada.",
    steps: [
      { goal: "Entrar no modo privilegiado com enable", hint: "Digite enable (pode abreviar: en). O prompt muda de > para #.", check: "enteredPriv" },
      { goal: "Ver as interfaces com show ip interface brief", hint: "Digite show ip interface brief (ou sh ip int br). Repare em IP, Status e Protocol.", check: "shownIpBrief" },
      { goal: "Ver a versão do IOS com show version", hint: "Digite show version (ou sh ver).", check: "shownVersion" }
    ]
  },
  {
    id: "ios2",
    title: "Dar nome ao roteador e salvar",
    lesson: "m5l1",
    device: "router",
    setup: null,
    brief: "Um roteador sem nome vira bagunça na rede. Entre no modo de configuração, troque o hostname para PACO-R1 e salve a configuração para ela sobreviver ao reinício.",
    steps: [
      { goal: "Entrar no modo privilegiado e depois em configure terminal", hint: "enable e depois configure terminal (ou conf t). O prompt vira (config)#.", check: "enteredConfig" },
      { goal: "Trocar o nome com hostname PACO-R1", hint: "Dentro de (config)#: hostname PACO-R1. Veja o prompt mudar na hora.", check: "hostnameChanged" },
      { goal: "Voltar ao modo privilegiado e salvar com write memory", hint: "end para sair da configuração, depois write memory (ou copy running-config startup-config).", check: "savedConfig" }
    ]
  },
  {
    id: "ios3",
    title: "Configurar IP numa interface",
    lesson: "m3l2",
    device: "router",
    setup: null,
    brief: "Coloque o endereço 192.168.1.1/24 na GigabitEthernet0/0 e ligue a interface. Interface de roteador nasce desligada (shutdown) — esquecer o no shutdown é o erro clássico.",
    steps: [
      { goal: "Entrar em configure terminal", hint: "enable, depois configure terminal (conf t).", check: "enteredConfig" },
      { goal: "Entrar na interface com interface gigabitethernet0/0", hint: "interface gigabitethernet0/0 (ou int gi0/0). O prompt vira (config-if)#.", check: "enteredInterfaceGi00" },
      { goal: "Definir o IP: ip address 192.168.1.1 255.255.255.0", hint: "ip address seguido do IP e da máscara. /24 = 255.255.255.0.", check: "ipConfiguredGi00" },
      { goal: "Ligar a interface com no shutdown", hint: "no shutdown (ou no shut). Sem isso, Status fica administratively down.", check: "interfaceGi00Up" },
      { goal: "Conferir com show ip interface brief", hint: "end para sair e show ip interface brief. Status e Protocol devem estar up/up.", check: "verifiedIpBrief" }
    ]
  },
  {
    id: "ios4",
    title: "Criar VLAN e porta em access (switch)",
    lesson: "m6l1",
    device: "switch",
    setup: null,
    brief: "No switch, crie a VLAN 10 chamada ALUNOS e coloque a porta GigabitEthernet0/1 nela em modo access — o jeito de separar a rede dos alunos do resto.",
    steps: [
      { goal: "Entrar em configure terminal", hint: "enable, depois configure terminal (conf t).", check: "enteredConfig" },
      { goal: "Criar a VLAN 10 e nomeá-la: vlan 10, depois name ALUNOS", hint: "vlan 10 entra em (config-vlan)#; lá dentro, name ALUNOS. exit para voltar.", check: "vlan10Named" },
      { goal: "Entrar na porta com interface gigabitethernet0/1", hint: "interface gigabitethernet0/1 (ou int gi0/1).", check: "enteredInterfaceGi01" },
      { goal: "Colocar a porta em access na VLAN 10", hint: "switchport mode access e depois switchport access vlan 10.", check: "portAccessVlan10" },
      { goal: "Conferir com show vlan brief", hint: "end para sair e show vlan brief. A porta deve aparecer na VLAN 10.", check: "verifiedVlanBrief" }
    ]
  },
  {
    id: "ios5",
    title: "Rota estática",
    lesson: "m6l2",
    device: "router",
    setup: "route",
    brief: "O roteador já tem IP na rede local (192.168.1.1/24). Ensine o caminho para a rede 10.0.2.0/24 apontando para o próximo salto 192.168.1.254 e confira na tabela de rotas.",
    steps: [
      { goal: "Entrar em configure terminal", hint: "enable, depois configure terminal (conf t).", check: "enteredConfig" },
      { goal: "Criar a rota: ip route 10.0.2.0 255.255.255.0 192.168.1.254", hint: "ip route <rede destino> <máscara> <próximo salto>. O próximo salto precisa estar numa rede que o roteador já conhece.", check: "staticRouteCreated" },
      { goal: "Conferir com show ip route", hint: "end para sair e show ip route. Procure a linha com S (static) para 10.0.2.0/24.", check: "verifiedRouteTable" }
    ]
  },
  {
    id: "ios6",
    title: "Diagnosticar: ping, traceroute e CDP",
    lesson: "m9l1",
    device: "router",
    setup: "diag",
    brief: "Cenário pronto: interface configurada e rota padrão no lugar. Teste a conectividade com ping, descubra o caminho com traceroute e veja quem está conectado com show cdp neighbors.",
    steps: [
      { goal: "Testar a rede local: ping 192.168.1.10", hint: "ping 192.168.1.10. Sucesso = !!!!! (5 respostas). Falha = .....", check: "pingOk" },
      { goal: "Ver o caminho até a internet: traceroute 8.8.8.8", hint: "traceroute 8.8.8.8 mostra salto a salto até o destino.", check: "tracerouteOk" },
      { goal: "Descobrir vizinhos: show cdp neighbors", hint: "show cdp neighbors lista os aparelhos Cisco ligados diretamente.", check: "shownCdp" }
    ]
  },
  {
    id: "ios7",
    title: "ACL: só a rede autorizada passa",
    lesson: "m8l4",
    device: "router",
    setup: "acl",
    brief: "A interface local já está no ar (192.168.10.1/24). Crie a ACL 10 permitindo só a rede 192.168.10.0/24 (wildcard 0.0.0.255) e aplique na entrada da GigabitEthernet0/0. Lembre: o que não casa com nenhuma regra cai no deny implícito.",
    steps: [
      { goal: "Entrar em configure terminal", hint: "enable, depois configure terminal (conf t).", check: "enteredConfig" },
      { goal: "Criar a regra: access-list 10 permit 192.168.10.0 0.0.0.255", hint: "Wildcard é o inverso da máscara: /24 vira 0.0.0.255. access-list 10 permit 192.168.10.0 0.0.0.255", check: "acl10Created" },
      { goal: "Aplicar na interface: int gi0/0, depois ip access-group 10 in", hint: "interface gigabitethernet0/0 e dentro dela: ip access-group 10 in (in = tráfego entrando).", check: "aclAppliedIn" },
      { goal: "Conferir com show access-lists", hint: "end para sair e show access-lists. Veja a regra e os contadores de match.", check: "verifiedAcl" }
    ]
  },
  {
    id: "ios8",
    title: "NAT/PAT: a LAN inteira sai por um IP",
    lesson: "m6l7",
    device: "router",
    setup: "nat",
    brief: "Cenário pronto: Gi0/0 é a LAN (192.168.10.1/24), Gi0/1 é a rua (203.0.113.2) e a rota padrão existe. Marque inside/outside, crie a ACL 1 da LAN e ligue o PAT com overload.",
    steps: [
      { goal: "Marcar a LAN: int gi0/0, depois ip nat inside", hint: "configure terminal → interface gigabitethernet0/0 → ip nat inside.", check: "natInsideMarked" },
      { goal: "Marcar a rua: int gi0/1, depois ip nat outside", hint: "interface gigabitethernet0/1 → ip nat outside. Inside é dentro, outside é fora — inverter quebra tudo.", check: "natOutsideMarked" },
      { goal: "ACL de quem traduz: access-list 1 permit 192.168.10.0 0.0.0.255", hint: "exit para (config)# e access-list 1 permit 192.168.10.0 0.0.0.255", check: "natAclCreated" },
      { goal: "Ligar o PAT: ip nat inside source list 1 interface gigabitethernet0/1 overload", hint: "O overload é o que permite vários PCs dividirem o mesmo IP público, separados pela porta.", check: "natOverloadOn" },
      { goal: "Conferir com show ip nat translations", hint: "end para sair e show ip nat translations. Deve aparecer uma tradução de exemplo da LAN.", check: "verifiedNat" }
    ]
  },
  {
    id: "ios9",
    title: "Port security na porta do usuário",
    lesson: "m8l5",
    device: "switch",
    setup: null,
    brief: "Proteja a porta GigabitEthernet0/1 do switch: modo access, no máximo 2 MACs aprendidos e violação em restrict (descarta o intruso e registra, sem derrubar a porta).",
    steps: [
      { goal: "Entrar na porta: configure terminal, depois interface gigabitethernet0/1", hint: "enable → configure terminal → interface gigabitethernet0/1 (int gi0/1).", check: "enteredInterfaceGi01" },
      { goal: "Modo access: switchport mode access", hint: "switchport mode access. Port security só faz sentido em porta de acesso.", check: "portAccessMode" },
      { goal: "Ligar a proteção: switchport port-security, maximum 2 e violation restrict", hint: "Três comandos: switchport port-security / switchport port-security maximum 2 / switchport port-security violation restrict", check: "portSecurityOn" },
      { goal: "Conferir com show port-security", hint: "end para sair e show port-security. A porta deve aparecer protegida, máximo 2, restrict.", check: "verifiedPortSecurity" }
    ]
  }
];

/* ------------------------- Helpers puros de rede -------------------------- */

function iosIsValidIp(s) {
  if (typeof s !== "string") return false;
  const parts = s.split(".");
  if (parts.length !== 4) return false;
  return parts.every(function (p) {
    return /^\d{1,3}$/.test(p) && Number(p) <= 255 && String(Number(p)) === String(parseInt(p, 10));
  });
}

function iosIpToInt(s) {
  return s.split(".").reduce(function (acc, p) { return ((acc << 8) + Number(p)) >>> 0; }, 0);
}

function iosIntToIp(n) {
  return [24, 16, 8, 0].map(function (sh) { return String((n >>> sh) & 255); }).join(".");
}

/* Máscara válida: bits 1 contínuos seguidos de bits 0 (ex.: 255.255.255.0). */
function iosIsValidMask(s) {
  if (!iosIsValidIp(s)) return false;
  const inv = (~iosIpToInt(s)) >>> 0;
  return (inv & (inv + 1)) === 0 && iosIpToInt(s) !== 0;
}

function iosMaskToPrefix(mask) {
  let n = iosIpToInt(mask), c = 0;
  while (n) { c += n & 1; n >>>= 1; }
  return c;
}

function iosNetworkOf(ip, mask) {
  return iosIntToIp((iosIpToInt(ip) & iosIpToInt(mask)) >>> 0);
}

function iosSameNetwork(ipA, ipB, mask) {
  return iosNetworkOf(ipA, mask) === iosNetworkOf(ipB, mask);
}

/* --------------------------- Estado do dispositivo ------------------------ */

function createIosDevice(kind) {
  const isSwitch = kind === "switch";
  const mkIf = function (name, short) {
    return { name: name, short: short, ip: null, mask: null, up: false, switchportMode: null, accessVlan: null, natRole: null, aclIn: null, aclOut: null, portSecurity: null };
  };
  return {
    kind: isSwitch ? "switch" : "router",
    hostname: isSwitch ? "Switch" : "Roteador",
    defaultHostname: isSwitch ? "Switch" : "Roteador",
    mode: "user", /* user | priv | config | config-if | config-vlan */
    currentInterface: null,
    currentVlan: null,
    interfaces: isSwitch
      ? [mkIf("GigabitEthernet0/1", "Gi0/1"), mkIf("GigabitEthernet0/2", "Gi0/2"), mkIf("GigabitEthernet0/3", "Gi0/3")]
      : [mkIf("GigabitEthernet0/0", "Gi0/0"), mkIf("GigabitEthernet0/1", "Gi0/1")],
    vlans: { 1: { id: 1, name: "default" } },
    acls: {},        /* id -> {id, rules:[texto]} */
    natRule: null,   /* {list, iface, overload} */
    routes: [], /* {network, mask, nextHop} — só estáticas; conectadas são derivadas */
    neighbors: isSwitch
      ? [
          { device: "PACO-R1", local: "GigabitEthernet0/1", hold: 142, capability: "R S I", platform: "ISR4331", port: "GigabitEthernet0/0" },
          { device: "PC-ALUNO-01", local: "GigabitEthernet0/2", hold: 118, capability: "H", platform: "PC", port: "Ethernet0" }
        ]
      : [
          { device: "Switch-Lab", local: "GigabitEthernet0/0", hold: 155, capability: "S I", platform: "WS-C2960", port: "GigabitEthernet0/1" },
          { device: "Roteador-ISP", local: "GigabitEthernet0/1", hold: 131, capability: "R S I", platform: "ISR4331", port: "GigabitEthernet0/0" }
        ],
    saved: false,
    seq: 0,          /* contador de comandos, p/ checks "mostrou depois de configurar" */
    flags: {},       /* flags de progresso: nome -> seq em que aconteceu */
    configSeq: {}    /* marcos de configuração: nome -> seq */
  };
}

function iosPrompt(dev) {
  const suffix = {
    "user": ">",
    "priv": "#",
    "config": "(config)#",
    "config-if": "(config-if)#",
    "config-vlan": "(config-vlan)#"
  }[dev.mode] || ">";
  return dev.hostname + suffix;
}

/* Presets de cenário por missão (puro; chamado pela UI ao iniciar/reiniciar). */
function applyIosMissionSetup(dev, mission) {
  const gi00 = dev.interfaces[0];
  if (!mission || !mission.setup) return dev;
  if (mission.setup === "show" || mission.setup === "route" || mission.setup === "diag") {
    gi00.ip = "192.168.1.1";
    gi00.mask = "255.255.255.0";
    gi00.up = true;
    dev.configSeq.interfaceUp = 0;
  }
  if (mission.setup === "diag") {
    dev.routes.push({ network: "0.0.0.0", mask: "0.0.0.0", nextHop: "192.168.1.254" });
  }
  if (mission.setup === "acl" || mission.setup === "nat") {
    gi00.ip = "192.168.10.1";
    gi00.mask = "255.255.255.0";
    gi00.up = true;
    dev.configSeq.interfaceUp = 0;
  }
  if (mission.setup === "nat") {
    const gi01 = dev.interfaces[1];
    gi01.ip = "203.0.113.2";
    gi01.mask = "255.255.255.252";
    gi01.up = true;
    dev.routes.push({ network: "0.0.0.0", mask: "0.0.0.0", nextHop: "203.0.113.1" });
  }
  dev.saved = true;
  return dev;
}

/* ------------------------------ Verificações ------------------------------ */
/* Funções puras sobre o estado do dispositivo. A UI mostra o passo como
   concluído quando o check é verdadeiro; a missão fecha com todos verdadeiros. */

function iosFindInterface(dev, short) {
  return dev.interfaces.find(function (i) { return i.short === short; }) || null;
}

const IOS_CHECKS = {
  enteredPriv: function (dev) { return !!dev.flags.enabled; },
  enteredConfig: function (dev) { return !!dev.flags.enteredConfig; },
  shownIpBrief: function (dev) { return !!dev.flags.shownIpBrief; },
  shownVersion: function (dev) { return !!dev.flags.shownVersion; },
  shownCdp: function (dev) { return !!dev.flags.shownCdp; },
  hostnameChanged: function (dev) { return dev.hostname !== dev.defaultHostname; },
  savedConfig: function (dev) { return dev.hostname !== dev.defaultHostname && dev.saved; },
  enteredInterfaceGi00: function (dev) { return !!dev.flags["enteredIf:Gi0/0"]; },
  enteredInterfaceGi01: function (dev) { return !!dev.flags["enteredIf:Gi0/1"]; },
  ipConfiguredGi00: function (dev) {
    const i = iosFindInterface(dev, "Gi0/0");
    return !!(i && i.ip && i.mask === "255.255.255.0" && iosSameNetwork(i.ip, "192.168.1.1", i.mask));
  },
  interfaceGi00Up: function (dev) {
    const i = iosFindInterface(dev, "Gi0/0");
    return !!(i && i.up && i.ip);
  },
  verifiedIpBrief: function (dev) {
    return !!dev.flags.shownIpBrief &&
      dev.flags.shownIpBrief > (dev.configSeq.interfaceUp || 0) &&
      IOS_CHECKS.interfaceGi00Up(dev);
  },
  vlan10Named: function (dev) {
    const v = dev.vlans[10];
    return !!(v && v.name && v.name !== "VLAN0010");
  },
  portAccessVlan10: function (dev) {
    const i = iosFindInterface(dev, "Gi0/1");
    return !!(i && i.switchportMode === "access" && i.accessVlan === 10 && dev.vlans[10]);
  },
  verifiedVlanBrief: function (dev) {
    return !!dev.flags.shownVlanBrief &&
      dev.flags.shownVlanBrief > (dev.configSeq.accessVlan || 0) &&
      IOS_CHECKS.portAccessVlan10(dev);
  },
  staticRouteCreated: function (dev) {
    return dev.routes.some(function (r) { return r.network === "10.0.2.0" && r.mask === "255.255.255.0"; });
  },
  verifiedRouteTable: function (dev) {
    return !!dev.flags.shownRoute &&
      dev.flags.shownRoute > (dev.configSeq.staticRoute || 0) &&
      IOS_CHECKS.staticRouteCreated(dev);
  },
  acl10Created: function (dev) {
    const a = dev.acls[10];
    return !!(a && a.rules.some(function (r) { return r.indexOf("permit") === 0 && r.indexOf("192.168.10.0") !== -1; }));
  },
  aclAppliedIn: function (dev) {
    const i = iosFindInterface(dev, "Gi0/0");
    return !!(i && i.aclIn === 10 && IOS_CHECKS.acl10Created(dev));
  },
  verifiedAcl: function (dev) {
    return !!dev.flags.shownAcls && dev.flags.shownAcls > (dev.configSeq.aclApplied || 0) && IOS_CHECKS.aclAppliedIn(dev);
  },
  natInsideMarked: function (dev) {
    const i = iosFindInterface(dev, "Gi0/0");
    return !!(i && i.natRole === "inside");
  },
  natOutsideMarked: function (dev) {
    const i = iosFindInterface(dev, "Gi0/1");
    return !!(i && i.natRole === "outside");
  },
  natAclCreated: function (dev) {
    const a = dev.acls[1];
    return !!(a && a.rules.some(function (r) { return r.indexOf("permit") === 0 && r.indexOf("192.168.10.0") !== -1; }));
  },
  natOverloadOn: function (dev) {
    return !!(dev.natRule && dev.natRule.list === 1 && dev.natRule.overload &&
      IOS_CHECKS.natInsideMarked(dev) && IOS_CHECKS.natOutsideMarked(dev) && IOS_CHECKS.natAclCreated(dev));
  },
  verifiedNat: function (dev) {
    return !!dev.flags.shownNat && dev.flags.shownNat > (dev.configSeq.natRule || 0) && IOS_CHECKS.natOverloadOn(dev);
  },
  portAccessMode: function (dev) {
    const i = iosFindInterface(dev, "Gi0/1");
    return !!(i && i.switchportMode === "access");
  },
  portSecurityOn: function (dev) {
    const i = iosFindInterface(dev, "Gi0/1");
    return !!(i && i.portSecurity && i.portSecurity.maximum === 2 && i.portSecurity.violation === "restrict");
  },
  verifiedPortSecurity: function (dev) {
    return !!dev.flags.shownPortSecurity && dev.flags.shownPortSecurity > (dev.configSeq.portSecurity || 0) && IOS_CHECKS.portSecurityOn(dev);
  },
  pingOk: function (dev) { return !!dev.flags.pingOk; },
  tracerouteOk: function (dev) { return !!dev.flags.tracerouteOk; }
};

function iosMissionDone(dev, mission) {
  return mission.steps.every(function (s) {
    const fn = IOS_CHECKS[s.check];
    return fn ? fn(dev) : false;
  });
}

/* --------------------------------- Motor ---------------------------------- */

function iosMark(dev, flag) { dev.flags[flag] = dev.seq; }
function iosTouchConfig(dev, mark) {
  dev.saved = false;
  if (mark) dev.configSeq[mark] = dev.seq;
}

function iosOk(output, hint) {
  const r = { output: output || "", ok: true };
  if (hint) r.hint = hint;
  return r;
}
function iosErr(output, hint) {
  return { output: output, ok: false, hint: hint || "" };
}
function iosWrongMode(cmd, needed, how) {
  return iosErr(
    "% Comando certo, modo errado: \"" + cmd + "\" só funciona em " + needed + ".",
    how
  );
}
function iosUnknown(line) {
  return iosErr(
    "% Comando não reconhecido: \"" + line + "\".",
    "Digite ? para ver os comandos deste modo, ou help para a lista comentada."
  );
}
function iosIncomplete(cmd, usage) {
  return iosErr("% Comando incompleto: \"" + cmd + "\".", "Uso: " + usage);
}

/* Expande abreviações inequívocas do IOS (sh, conf t, int, br, no shut...). */
function iosExpandTokens(tokens) {
  const alias = {
    sh: "show", sho: "show", conf: "configure", confi: "configure",
    int: "interface", inter: "interface", br: "brief", bri: "brief",
    shut: "shutdown", en: "enable", ena: "enable", dis: "disable",
    wr: "write", mem: "memory", run: "running-config", running: "running-config",
    start: "startup-config", neigh: "neighbors", neighbor: "neighbors",
    ver: "version", vers: "version", rout: "route", vlan_: "vlan",
    addr: "address", add: "address", acc: "access", mod: "mode",
    sw: "switchport", switchp: "switchport", tra: "traceroute", trace: "traceroute"
  };
  return tokens.map(function (t, idx) {
    const low = t.toLowerCase();
    if (low === "t" && idx > 0 && alias[tokens[idx - 1].toLowerCase()] === "configure") return "terminal";
    if (low === "term" && idx > 0) return "terminal";
    return alias[low] || low;
  });
}

function iosPad(s, n) {
  s = String(s);
  while (s.length < n) s += " ";
  return s;
}

/* Alcançável? Mesma rede de interface up, ou rota cujo próximo salto é alcançável. */
function iosReachable(dev, dest) {
  const ups = dev.interfaces.filter(function (i) { return i.up && i.ip; });
  if (ups.some(function (i) { return i.ip === dest; })) return { via: "local" };
  const local = ups.find(function (i) { return iosSameNetwork(i.ip, dest, i.mask); });
  if (local) return { via: "connected", iface: local };
  const route = dev.routes
    .filter(function (r) { return iosSameNetwork(r.network, dest, r.mask); })
    .sort(function (a, b) { return iosMaskToPrefix(b.mask) - iosMaskToPrefix(a.mask); })[0];
  if (route) {
    const nhLocal = ups.find(function (i) { return iosSameNetwork(i.ip, route.nextHop, i.mask); });
    if (nhLocal) return { via: "route", route: route, iface: nhLocal };
    return { via: null, route: route, reason: "next-hop-unreachable" };
  }
  return { via: null, reason: ups.length ? "no-route" : "no-interface-up" };
}

function iosPing(dev, dest) {
  if (!iosIsValidIp(dest)) {
    return iosErr("% IP inválido: \"" + dest + "\".",
      "Um IPv4 tem 4 números de 0 a 255 separados por ponto, ex.: ping 192.168.1.10");
  }
  const head = "Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to " + dest + ", timeout is 2 seconds:";
  const reach = iosReachable(dev, dest);
  if (reach.via) {
    iosMark(dev, "pingOk");
    return iosOk(head + "\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms");
  }
  let why;
  if (reach.reason === "no-interface-up") {
    why = "Nenhuma interface está up com IP. Confira com show ip interface brief: falta ip address e/ou no shutdown?";
  } else if (reach.reason === "next-hop-unreachable") {
    why = "Existe rota, mas o próximo salto " + reach.route.nextHop + " não está em nenhuma rede conectada e ativa. Confira o IP/máscara da interface e o próximo salto.";
  } else {
    why = "O aparelho não conhece caminho para " + dest + ". Ele só alcança as redes das interfaces up; para o resto, precisa de rota (ip route) ou rota padrão.";
  }
  return iosErr(head + "\n.....\nSuccess rate is 0 percent (0/5)", why);
}

function iosTraceroute(dev, dest) {
  if (!iosIsValidIp(dest)) {
    return iosErr("% IP inválido: \"" + dest + "\".",
      "Um IPv4 tem 4 números de 0 a 255 separados por ponto, ex.: traceroute 8.8.8.8");
  }
  const head = "Type escape sequence to abort.\nTracing the route to " + dest;
  const reach = iosReachable(dev, dest);
  if (!reach.via) {
    return iosErr(head + "\n  1  * * *\n  2  * * *\n  3  * * *",
      "Sem caminho até " + dest + ": o pacote nem sai daqui. Teste antes com ping e confira show ip route.");
  }
  iosMark(dev, "tracerouteOk");
  const hop1 = reach.route ? reach.route.nextHop : dest;
  const lines = reach.via === "connected" || reach.via === "local"
    ? ["  1  " + dest + " 1 msec 1 msec 1 msec"]
    : [
        "  1  " + hop1 + " 1 msec 1 msec 2 msec",
        "  2  200.150.10.1 8 msec 7 msec 8 msec",
        "  3  " + dest + " 12 msec 11 msec 12 msec"
      ];
  return iosOk(head + "\n" + lines.join("\n"));
}

function iosShowIpBrief(dev) {
  iosMark(dev, "shownIpBrief");
  const rows = dev.interfaces.map(function (i) {
    const status = i.up ? "up" : "administratively down";
    const proto = i.up && (dev.kind === "switch" || i.ip) ? "up" : "down";
    return iosPad(i.name, 24) + iosPad(i.ip || "unassigned", 16) + iosPad("YES", 5) +
      iosPad(i.ip ? "manual" : "unset", 8) + iosPad(status, 24) + proto;
  });
  return iosOk(
    iosPad("Interface", 24) + iosPad("IP-Address", 16) + iosPad("OK?", 5) +
    iosPad("Method", 8) + iosPad("Status", 24) + "Protocol\n" + rows.join("\n")
  );
}

function iosShowRoute(dev) {
  iosMark(dev, "shownRoute");
  const lines = [
    "Codes: C - connected, S - static, R - RIP, O - OSPF, * - candidate default",
    ""
  ];
  const def = dev.routes.find(function (r) { return r.network === "0.0.0.0"; });
  lines.push(def
    ? "Gateway of last resort is " + def.nextHop + " to network 0.0.0.0"
    : "Gateway of last resort is not set");
  lines.push("");
  dev.interfaces.filter(function (i) { return i.up && i.ip; }).forEach(function (i) {
    lines.push("C    " + iosNetworkOf(i.ip, i.mask) + "/" + iosMaskToPrefix(i.mask) +
      " is directly connected, " + i.name);
  });
  dev.routes.forEach(function (r) {
    const star = r.network === "0.0.0.0" ? "S*   " : "S    ";
    lines.push(star + r.network + "/" + iosMaskToPrefix(r.mask) + " [1/0] via " + r.nextHop);
  });
  if (lines[lines.length - 1] === "") lines.pop();
  if (!dev.interfaces.some(function (i) { return i.up && i.ip; }) && !dev.routes.length) {
    lines.push("(tabela vazia: nenhuma interface up com IP e nenhuma rota estática)");
  }
  return iosOk(lines.join("\n"));
}

function iosShowVlanBrief(dev) {
  iosMark(dev, "shownVlanBrief");
  const rows = Object.keys(dev.vlans).sort(function (a, b) { return a - b; }).map(function (id) {
    const v = dev.vlans[id];
    const ports = dev.interfaces
      .filter(function (i) { return i.accessVlan === v.id; })
      .map(function (i) { return i.short; }).join(", ");
    return iosPad(v.id, 6) + iosPad(v.name, 32) + iosPad("active", 10) + ports;
  });
  return iosOk(iosPad("VLAN", 6) + iosPad("Name", 32) + iosPad("Status", 10) + "Ports\n" +
    "----  -------------------------------  ----------  -------------------------------\n" +
    rows.join("\n"));
}

function iosShowRunningConfig(dev) {
  const lines = ["Building configuration...", "", "Current configuration:", "!",
    "hostname " + dev.hostname, "!"];
  Object.keys(dev.vlans).sort(function (a, b) { return a - b; }).forEach(function (id) {
    if (Number(id) === 1) return;
    lines.push("vlan " + id, " name " + dev.vlans[id].name, "!");
  });
  dev.interfaces.forEach(function (i) {
    lines.push("interface " + i.name);
    if (i.switchportMode) lines.push(" switchport mode " + i.switchportMode);
    if (i.accessVlan) lines.push(" switchport access vlan " + i.accessVlan);
    if (i.ip) lines.push(" ip address " + i.ip + " " + i.mask);
    if (i.natRole) lines.push(" ip nat " + i.natRole);
    if (i.aclIn) lines.push(" ip access-group " + i.aclIn + " in");
    if (i.aclOut) lines.push(" ip access-group " + i.aclOut + " out");
    if (i.portSecurity) {
      lines.push(" switchport port-security");
      lines.push(" switchport port-security maximum " + i.portSecurity.maximum);
      lines.push(" switchport port-security violation " + i.portSecurity.violation);
    }
    lines.push(i.up ? " no shutdown" : " shutdown", "!");
  });
  Object.keys(dev.acls).sort(function (a, b) { return a - b; }).forEach(function (id) {
    dev.acls[id].rules.forEach(function (r) { lines.push("access-list " + id + " " + r); });
  });
  if (dev.natRule) {
    lines.push("ip nat inside source list " + dev.natRule.list + " interface " + dev.natRule.iface + (dev.natRule.overload ? " overload" : ""));
  }
  dev.routes.forEach(function (r) {
    lines.push("ip route " + r.network + " " + r.mask + " " + r.nextHop);
  });
  if (dev.routes.length) lines.push("!");
  lines.push("end");
  return iosOk(lines.join("\n"));
}

function iosShowAccessLists(dev) {
  iosMark(dev, "shownAcls");
  const ids = Object.keys(dev.acls).sort(function (a, b) { return a - b; });
  if (!ids.length) return iosOk("(nenhuma ACL criada ainda: access-list <n> permit|deny ...)");
  const lines = [];
  ids.forEach(function (id) {
    const a = dev.acls[id];
    lines.push("Standard IP access list " + id);
    a.rules.forEach(function (r, i) {
      lines.push("    " + ((i + 1) * 10) + " " + r + (i === 0 ? " (12 matches)" : ""));
    });
    lines.push("    (deny implícito no fim: o que não casar com nenhuma regra é barrado)");
  });
  return iosOk(lines.join("\n"));
}

function iosNatReady(dev) {
  return !!(dev.natRule && dev.interfaces.some(function (i) { return i.natRole === "inside"; }) &&
    dev.interfaces.some(function (i) { return i.natRole === "outside"; }) && dev.acls[dev.natRule.list]);
}

function iosShowNatTranslations(dev) {
  iosMark(dev, "shownNat");
  if (!iosNatReady(dev)) {
    return iosOk("(tabela vazia: falta inside/outside, a ACL da LAN ou a regra ip nat inside source list ... overload)");
  }
  const out = dev.interfaces.find(function (i) { return i.natRole === "outside"; });
  const insideIp = "192.168.10.5";
  return iosOk(
    "Pro  Inside global        Inside local         Outside local        Outside global\n" +
    "tcp  " + iosPad((out.ip || "203.0.113.2") + ":51000", 21) + iosPad(insideIp + ":51000", 21) +
    iosPad("93.184.215.14:443", 21) + "93.184.215.14:443\n" +
    "(exemplo simulado: o PC " + insideIp + " sai para a internet como " + (out.ip || "203.0.113.2") + ", separado dos outros pela porta)");
}

function iosShowPortSecurity(dev) {
  iosMark(dev, "shownPortSecurity");
  const rows = dev.interfaces.filter(function (i) { return i.portSecurity; }).map(function (i) {
    return iosPad(i.short, 12) + iosPad("Enabled", 12) + iosPad(i.portSecurity.maximum, 10) +
      iosPad(i.portSecurity.violation, 12) + "Secure-up";
  });
  if (!rows.length) return iosOk("(nenhuma porta com port security: switchport port-security numa porta access)");
  return iosOk(iosPad("Port", 12) + iosPad("Status", 12) + iosPad("MaxMAC", 10) + iosPad("Violation", 12) + "State\n" + rows.join("\n"));
}

function iosShowCdp(dev) {
  iosMark(dev, "shownCdp");
  const rows = dev.neighbors.map(function (n) {
    return iosPad(n.device, 16) + iosPad(n.local, 20) + iosPad(n.hold, 8) +
      iosPad(n.capability, 11) + iosPad(n.platform, 12) + n.port;
  });
  return iosOk(
    "Capability Codes: R - Router, S - Switch, H - Host, I - IGMP\n\n" +
    iosPad("Device ID", 16) + iosPad("Local Intrfce", 20) + iosPad("Holdtme", 8) +
    iosPad("Capability", 11) + iosPad("Platform", 12) + "Port ID\n" + rows.join("\n")
  );
}

function iosShowVersion(dev) {
  iosMark(dev, "shownVersion");
  const model = dev.kind === "switch" ? "WS-C2960-24TT-L" : "ISR4331/K9";
  return iosOk(
    "Cisco IOS Software, Version 15.2(4)M7 (simulado pelo Redes com Paco)\n" +
    dev.hostname + " uptime is 0 hours, 12 minutes\n" +
    "System image file is \"flash:ios-simulado.bin\"\n" +
    "Model: " + model + "   Configuration register is 0x2102"
  );
}

function iosHelp(dev) {
  const byMode = {
    "user": [
      "enable                     entra no modo privilegiado",
      "show ip interface brief    interfaces, IPs e status",
      "show ip route              tabela de rotas",
      "show vlan brief            VLANs (switch)",
      "show cdp neighbors         vizinhos conectados",
      "show version               versão do IOS",
      "show access-lists          ACLs e contadores de match",
      "show ip nat translations   tabela de tradução NAT/PAT",
      "show port-security         portas protegidas (switch)",
      "ping <ip>                  testa conectividade",
      "traceroute <ip>            mostra o caminho salto a salto"
    ],
    "priv": [
      "configure terminal         entra no modo de configuração",
      "show ...                   mesmos show do modo usuário, + show running-config",
      "ping <ip> / traceroute <ip>  diagnóstico",
      "write memory               salva a configuração (copy running-config startup-config)",
      "disable                    volta ao modo usuário",
      "exit                       volta ao modo usuário"
    ],
    "config": [
      "hostname <nome>            troca o nome do aparelho",
      "interface gigabitethernet0/0   configura uma interface (int gi0/0)",
      "vlan <n>                   cria/edita VLAN (switch)",
      "ip route <rede> <máscara> <próximo-salto>   rota estática",
      "access-list <n> permit|deny <rede> <wildcard>   regra de ACL",
      "ip nat inside source list <n> interface <if> overload   PAT",
      "do show ...                roda um show sem sair da configuração",
      "end                        volta ao modo privilegiado",
      "exit                       volta ao modo privilegiado"
    ],
    "config-if": [
      "ip address <ip> <máscara>  define o IP da interface",
      "no shutdown                liga a interface (no shut)",
      "shutdown                   desliga a interface",
      "switchport mode access     porta de acesso (switch)",
      "switchport access vlan <n> coloca a porta numa VLAN",
      "ip access-group <n> in|out aplica ACL nesta interface",
      "ip nat inside|outside      marca o lado do NAT",
      "switchport port-security   protege a porta (switch)",
      "exit                       volta para (config)#",
      "end                        volta ao modo privilegiado"
    ],
    "config-vlan": [
      "name <nome>                nomeia a VLAN",
      "exit                       volta para (config)#",
      "end                        volta ao modo privilegiado"
    ]
  };
  return iosOk("Comandos deste modo (abreviações valem: sh, conf t, int gi0/0, no shut):\n" +
    (byMode[dev.mode] || byMode.user).join("\n"));
}

function iosParseInterfaceName(dev, rawTokens) {
  const joined = rawTokens.join("").toLowerCase();
  const m = joined.match(/^(gigabitethernet|gi|g|fastethernet|fa|f)(\d+\/\d+)$/);
  if (!m) return null;
  const prefix = (m[1] === "fastethernet" || m[1] === "fa" || m[1] === "f") ? "Fa" : "Gi";
  return iosFindInterface(dev, prefix + m[2]);
}

/* Executa uma linha no dispositivo simulado. Muta dev; devolve {output, ok, hint?}. */
function iosExec(dev, line) {
  const raw = String(line == null ? "" : line).trim();
  if (!raw) return iosOk("");
  dev.seq += 1;

  const rawTokens = raw.split(/\s+/);
  const tokens = iosExpandTokens(rawTokens);
  const cmd = tokens[0];
  const inConfig = dev.mode.indexOf("config") === 0;

  /* do <comando de leitura> dentro de configuração */
  if (cmd === "do") {
    if (!inConfig) return iosErr("% O \"do\" só é necessário dentro do modo de configuração.",
      "Aqui você já pode digitar o comando direto, ex.: show ip interface brief");
    const inner = rawTokens.slice(1).join(" ");
    const innerCmd = iosExpandTokens(rawTokens.slice(1))[0];
    if (["show", "ping", "traceroute"].indexOf(innerCmd) === -1) {
      return iosErr("% Com \"do\" só rodam comandos de leitura (show, ping, traceroute).",
        "Para configurar, digite o comando direto neste modo; para sair, end.");
    }
    const savedMode = dev.mode, savedIf = dev.currentInterface, savedVlan = dev.currentVlan;
    dev.mode = "priv";
    const res = iosExec(dev, inner);
    dev.mode = savedMode; dev.currentInterface = savedIf; dev.currentVlan = savedVlan;
    return res;
  }

  if (cmd === "?" || cmd === "help") return iosHelp(dev);

  if (cmd === "enable") {
    if (dev.mode === "user") {
      dev.mode = "priv";
      iosMark(dev, "enabled");
      return iosOk("");
    }
    return iosErr("% Você já está em modo privilegiado ou de configuração.",
      "Para voltar: disable (ao usuário) ou end (sair da configuração).");
  }

  if (cmd === "disable") {
    if (dev.mode === "priv") { dev.mode = "user"; return iosOk(""); }
    return iosWrongMode("disable", "modo privilegiado (#)",
      dev.mode === "user" ? "Você já está no modo usuário (>). enable sobe para o privilegiado."
        : "Saia da configuração com end e depois disable.");
  }

  if (cmd === "configure") {
    if (tokens[1] !== "terminal") return iosIncomplete(raw, "configure terminal (ou conf t)");
    if (dev.mode === "priv") {
      dev.mode = "config";
      iosMark(dev, "enteredConfig");
      return iosOk("Enter configuration commands, one per line.  End with CNTL/Z.");
    }
    if (dev.mode === "user") {
      return iosWrongMode("configure terminal", "modo privilegiado (#)",
        "Primeiro enable, depois configure terminal.");
    }
    return iosErr("% Você já está configurando.", "exit volta um nível; end sai direto para o #.");
  }

  if (cmd === "end") {
    if (inConfig) {
      dev.mode = "priv"; dev.currentInterface = null; dev.currentVlan = null;
      return iosOk("");
    }
    return iosErr("% Nada para encerrar aqui: você não está em configuração.",
      dev.mode === "user" ? "enable entra no privilegiado; configure terminal configura." : "configure terminal entra na configuração.");
  }

  if (cmd === "exit") {
    if (dev.mode === "config-if" || dev.mode === "config-vlan") {
      dev.mode = "config"; dev.currentInterface = null; dev.currentVlan = null;
      return iosOk("");
    }
    if (dev.mode === "config") { dev.mode = "priv"; return iosOk(""); }
    if (dev.mode === "priv") { dev.mode = "user"; return iosOk(""); }
    return iosOk("", "Você já está no modo mais básico (>). enable sobe para o privilegiado.");
  }

  if (cmd === "hostname") {
    if (dev.mode !== "config") {
      return iosWrongMode("hostname", "(config)#", "enable, depois configure terminal, aí sim hostname <nome>.");
    }
    const name = rawTokens[1];
    if (!name) return iosIncomplete(raw, "hostname <nome>  (ex.: hostname PACO-R1)");
    if (!/^[A-Za-z0-9][A-Za-z0-9-]*$/.test(name)) {
      return iosErr("% Nome inválido: \"" + name + "\".",
        "Use letras, números e hífen, sem espaços. Ex.: hostname PACO-R1");
    }
    dev.hostname = name;
    iosTouchConfig(dev);
    return iosOk("");
  }

  if (cmd === "interface") {
    if (dev.mode !== "config" && dev.mode !== "config-if") {
      return iosWrongMode("interface", "(config)#", "enable → configure terminal → interface gigabitethernet0/0");
    }
    if (!rawTokens[1]) return iosIncomplete(raw, "interface gigabitethernet0/0 (ou int gi0/0)");
    const iface = iosParseInterfaceName(dev, rawTokens.slice(1));
    if (!iface) {
      return iosErr("% Interface não encontrada: \"" + rawTokens.slice(1).join(" ") + "\".",
        "Neste aparelho existem: " + dev.interfaces.map(function (i) { return i.name; }).join(", ") +
        ". Aceito abreviação: int gi0/0.");
    }
    dev.mode = "config-if";
    dev.currentInterface = iface.name;
    iosMark(dev, "enteredIf:" + iface.short);
    return iosOk("");
  }

  if (cmd === "vlan") {
    if (dev.kind !== "switch") {
      return iosErr("% VLAN se cria no switch, não neste roteador.",
        "A missão de VLAN usa o switch. Aqui, tente interface, ip route ou hostname.");
    }
    if (dev.mode !== "config") {
      return iosWrongMode("vlan", "(config)#", "enable → configure terminal → vlan 10");
    }
    const id = Number(tokens[1]);
    if (!tokens[1] || !Number.isInteger(id) || id < 1 || id > 4094) {
      return iosErr("% Número de VLAN inválido: \"" + (tokens[1] || "") + "\".",
        "VLAN vai de 1 a 4094. Ex.: vlan 10");
    }
    if (!dev.vlans[id]) {
      dev.vlans[id] = { id: id, name: "VLAN" + String(id).padStart(4, "0") };
      iosTouchConfig(dev, "vlanCreated");
    }
    dev.mode = "config-vlan";
    dev.currentVlan = id;
    return iosOk("");
  }

  if (cmd === "name") {
    if (dev.mode !== "config-vlan") {
      return iosWrongMode("name", "(config-vlan)#", "Crie/entre na VLAN antes: configure terminal → vlan 10 → name ALUNOS.");
    }
    const name = rawTokens[1];
    if (!name) return iosIncomplete(raw, "name <nome>  (ex.: name ALUNOS)");
    dev.vlans[dev.currentVlan].name = name;
    iosTouchConfig(dev);
    return iosOk("");
  }

  if (cmd === "switchport") {
    if (dev.kind !== "switch") {
      return iosErr("% switchport é comando de switch; este é um roteador.",
        "No roteador, a interface recebe IP direto: ip address <ip> <máscara>.");
    }
    if (dev.mode !== "config-if") {
      return iosWrongMode("switchport", "(config-if)#",
        "Entre na porta antes: configure terminal → interface gigabitethernet0/1.");
    }
    const iface = dev.interfaces.find(function (i) { return i.name === dev.currentInterface; });
    if (tokens[1] === "mode") {
      if (tokens[2] !== "access" && tokens[2] !== "trunk") {
        return iosIncomplete(raw, "switchport mode access (porta de usuário) ou trunk (entre switches)");
      }
      iface.switchportMode = tokens[2];
      iosTouchConfig(dev);
      return iosOk("");
    }
    if (tokens[1] === "access" && tokens[2] === "vlan") {
      const id = Number(tokens[3]);
      if (!Number.isInteger(id) || id < 1 || id > 4094) {
        return iosErr("% Número de VLAN inválido: \"" + (tokens[3] || "") + "\".", "Ex.: switchport access vlan 10");
      }
      if (!dev.vlans[id]) {
        return iosErr("% A VLAN " + id + " ainda não existe.",
          "Crie antes: exit, vlan " + id + ", name <nome>, exit, e volte para a porta.");
      }
      iface.accessVlan = id;
      if (!iface.switchportMode) iface.switchportMode = "access";
      iosTouchConfig(dev, "accessVlan");
      return iosOk("");
    }
    if (tokens[1] === "port-security") {
      if (!iface.portSecurity) iface.portSecurity = { maximum: 1, violation: "shutdown" };
      if (tokens[2] === "maximum") {
        const n = Number(tokens[3]);
        if (!Number.isInteger(n) || n < 1 || n > 132) {
          return iosErr("% Máximo inválido: \"" + (tokens[3] || "") + "\".", "Ex.: switchport port-security maximum 2");
        }
        iface.portSecurity.maximum = n;
      } else if (tokens[2] === "violation") {
        if (["shutdown", "restrict", "protect"].indexOf(tokens[3]) === -1) {
          return iosIncomplete(raw, "switchport port-security violation shutdown|restrict|protect");
        }
        iface.portSecurity.violation = tokens[3];
      } else if (tokens[2]) {
        return iosIncomplete(raw, "switchport port-security [maximum <n> | violation shutdown|restrict|protect]");
      }
      iosTouchConfig(dev, "portSecurity");
      const ps = iface.portSecurity;
      return iosOk("", "Port security ligado nesta porta: máximo " + ps.maximum + " MAC(s), violação " + ps.violation +
        (iface.switchportMode === "access" ? "." : ". Falta switchport mode access para fazer sentido."));
    }
    return iosUnknown(raw);
  }

  if (cmd === "ip" && tokens[1] === "address") {
    if (dev.mode !== "config-if") {
      return iosWrongMode("ip address", "(config-if)#",
        "Entre na interface antes: configure terminal → interface gigabitethernet0/0 → ip address ...");
    }
    const ip = tokens[2], mask = tokens[3];
    if (!ip || !mask) return iosIncomplete(raw, "ip address <ip> <máscara>  (ex.: ip address 192.168.1.1 255.255.255.0)");
    if (!iosIsValidIp(ip)) {
      return iosErr("% IP inválido: \"" + ip + "\".",
        "IPv4 = 4 números de 0 a 255. Ex.: 192.168.1.1");
    }
    if (!iosIsValidMask(mask)) {
      return iosErr("% Máscara inválida: \"" + mask + "\".",
        "Máscara válida tem os 1s contínuos: 255.0.0.0 (/8), 255.255.0.0 (/16), 255.255.255.0 (/24), 255.255.255.128 (/25)...");
    }
    const prefix = iosMaskToPrefix(mask);
    if (prefix <= 30 && (ip === iosNetworkOf(ip, mask) ||
        iosIpToInt(ip) === ((iosIpToInt(iosNetworkOf(ip, mask)) | (~iosIpToInt(mask) >>> 0)) >>> 0))) {
      return iosErr("% " + ip + " é o endereço de rede ou de broadcast dessa sub-rede — não pode ir numa interface.",
        "Na rede " + iosNetworkOf(ip, mask) + "/" + prefix + ", use um endereço de host, ex.: " +
        iosIntToIp((iosIpToInt(iosNetworkOf(ip, mask)) + 1) >>> 0) + ".");
    }
    const iface = dev.interfaces.find(function (i) { return i.name === dev.currentInterface; });
    const clash = dev.interfaces.find(function (i) { return i !== iface && i.ip && iosSameNetwork(i.ip, ip, mask); });
    if (clash) {
      return iosErr("% " + iosNetworkOf(ip, mask) + " já está na " + clash.name + " — duas interfaces do mesmo roteador não ficam na mesma rede.",
        "Use outra rede nesta interface, ex.: 192.168.2.1 255.255.255.0.");
    }
    iface.ip = ip; iface.mask = mask;
    iosTouchConfig(dev, "ipAddress");
    return iosOk(iface.up ? "" : "", iface.up ? null : "IP definido, mas a interface ainda está desligada: falta no shutdown.");
  }

  if (cmd === "ip" && tokens[1] === "route") {
    if (dev.mode !== "config") {
      return iosWrongMode("ip route", "(config)#", "enable → configure terminal → ip route <rede> <máscara> <próximo-salto>");
    }
    const net = tokens[2], mask = tokens[3], nextHop = tokens[4];
    if (!net || !mask || !nextHop) {
      return iosIncomplete(raw, "ip route <rede destino> <máscara> <próximo salto>  (ex.: ip route 10.0.2.0 255.255.255.0 192.168.1.254)");
    }
    if (!iosIsValidIp(net)) return iosErr("% Rede inválida: \"" + net + "\".", "Ex.: ip route 10.0.2.0 255.255.255.0 192.168.1.254");
    if (!iosIsValidMask(mask) && mask !== "0.0.0.0") {
      return iosErr("% Máscara inválida: \"" + mask + "\".",
        "Use máscara contínua (255.255.255.0 = /24). Rota padrão é ip route 0.0.0.0 0.0.0.0 <próximo-salto>.");
    }
    if (!iosIsValidIp(nextHop)) return iosErr("% Próximo salto inválido: \"" + nextHop + "\".", "É o IP do próximo roteador, ex.: 192.168.1.254");
    const network = iosNetworkOf(net, mask);
    const existing = dev.routes.findIndex(function (r) { return r.network === network && r.mask === mask; });
    if (existing >= 0) dev.routes[existing].nextHop = nextHop;
    else dev.routes.push({ network: network, mask: mask, nextHop: nextHop });
    iosTouchConfig(dev, "staticRoute");
    const notes = [];
    if (network !== net) notes.push("Ajustei " + net + " para o endereço de rede " + network + " (bits de host zerados).");
    const reach = iosReachable(dev, nextHop);
    if (!reach.via) notes.push("Aviso: o próximo salto " + nextHop + " ainda não está numa rede conectada e ativa — a rota só funciona quando ele estiver alcançável. Confira show ip interface brief.");
    return iosOk("", notes.length ? notes.join(" ") : null);
  }

  if (cmd === "no" || cmd === "shutdown") {
    const isNoShut = cmd === "no" && tokens[1] === "shutdown";
    if (cmd === "no" && !isNoShut) return iosUnknown(raw);
    if (dev.mode !== "config-if") {
      return iosWrongMode(isNoShut ? "no shutdown" : "shutdown", "(config-if)#",
        "Entre na interface antes: configure terminal → interface gigabitethernet0/0.");
    }
    const iface = dev.interfaces.find(function (i) { return i.name === dev.currentInterface; });
    if (isNoShut) {
      const wasUp = iface.up;
      iface.up = true;
      iosTouchConfig(dev, "interfaceUp");
      if (wasUp) return iosOk("", "A interface já estava ligada (up).");
      return iosOk("%LINK-5-CHANGED: Interface " + iface.name + ", changed state to up\n" +
        "%LINEPROTO-5-UPDOWN: Line protocol on Interface " + iface.name + ", changed state to " +
        (dev.kind === "switch" || iface.ip ? "up" : "down"),
        iface.ip || dev.kind === "switch" ? null : "Interface ligada, mas sem IP ela não conversa: falta ip address <ip> <máscara>.");
    }
    iface.up = false;
    iosTouchConfig(dev);
    return iosOk("%LINK-5-CHANGED: Interface " + iface.name + ", changed state to administratively down");
  }

  if (cmd === "access-list") {
    if (dev.mode !== "config") {
      return iosWrongMode("access-list", "(config)#", "enable → configure terminal → access-list <n> permit|deny ...");
    }
    const id = Number(tokens[1]);
    const action = tokens[2];
    if (!Number.isInteger(id) || id < 1 || id > 199) {
      return iosErr("% Número de ACL inválido: \"" + (tokens[1] || "") + "\".", "ACL padrão: 1-99; estendida: 100-199. Ex.: access-list 10 permit 192.168.10.0 0.0.0.255");
    }
    if (action !== "permit" && action !== "deny") {
      return iosIncomplete(raw, "access-list " + id + " permit|deny <rede> <wildcard>  (ex.: access-list 10 permit 192.168.10.0 0.0.0.255)");
    }
    const rest = tokens.slice(3).join(" ");
    if (!rest) return iosIncomplete(raw, "access-list " + id + " " + action + " <rede> <wildcard>");
    if (!dev.acls[id]) dev.acls[id] = { id: id, rules: [] };
    dev.acls[id].rules.push(action + " " + rest);
    iosTouchConfig(dev, "aclCreated");
    return iosOk("", "Regra " + (dev.acls[id].rules.length * 10) + " da ACL " + id + " criada. Ela só filtra depois de aplicada numa interface com ip access-group " + id + " in|out — e o que não casar com nenhuma regra cai no deny implícito.");
  }

  if (cmd === "ip" && tokens[1] === "access-group") {
    if (dev.mode !== "config-if") {
      return iosWrongMode("ip access-group", "(config-if)#", "Entre na interface antes: configure terminal → interface gigabitethernet0/0 → ip access-group <n> in");
    }
    const id = Number(tokens[2]);
    const dir = tokens[3];
    if (!Number.isInteger(id) || (dir !== "in" && dir !== "out")) {
      return iosIncomplete(raw, "ip access-group <n> in|out  (ex.: ip access-group 10 in)");
    }
    if (!dev.acls[id]) {
      return iosErr("% A ACL " + id + " ainda não existe — aplicar lista vazia derrubaria tudo pelo deny implícito.",
        "Crie a regra antes: exit, access-list " + id + " permit <rede> <wildcard>, e volte para a interface.");
    }
    const iface = dev.interfaces.find(function (i) { return i.name === dev.currentInterface; });
    if (dir === "in") iface.aclIn = id; else iface.aclOut = id;
    iosTouchConfig(dev, "aclApplied");
    return iosOk("", "ACL " + id + " aplicada na " + dir + " da " + iface.name + ". Confira com do show access-lists.");
  }

  if (cmd === "ip" && tokens[1] === "nat" && (tokens[2] === "inside" || tokens[2] === "outside") && tokens.length === 3) {
    if (dev.mode !== "config-if") {
      return iosWrongMode("ip nat " + tokens[2], "(config-if)#", "Entre na interface antes: configure terminal → interface gigabitethernet0/0 → ip nat inside");
    }
    const iface = dev.interfaces.find(function (i) { return i.name === dev.currentInterface; });
    iface.natRole = tokens[2];
    iosTouchConfig(dev, "natRole");
    return iosOk("", iface.name + " marcada como " + tokens[2] + (tokens[2] === "inside" ? " (lado da LAN)." : " (lado da rua/internet)."));
  }

  if (cmd === "ip" && tokens[1] === "nat" && tokens[2] === "inside" && tokens[3] === "source") {
    if (dev.mode !== "config") {
      return iosWrongMode("ip nat inside source", "(config)#", "enable → configure terminal → ip nat inside source list <n> interface <if> overload");
    }
    if (tokens[4] !== "list" || !tokens[5] || tokens[6] !== "interface" || !tokens[7]) {
      return iosIncomplete(raw, "ip nat inside source list <n> interface gigabitethernet0/1 overload");
    }
    const listId = Number(tokens[5]);
    const iface = iosParseInterfaceName(dev, [tokens[7]]);
    if (!Number.isInteger(listId) || !iface) {
      return iosErr("% Confira a lista e a interface.", "Ex.: ip nat inside source list 1 interface gigabitethernet0/1 overload");
    }
    const overload = tokens.indexOf("overload") !== -1;
    dev.natRule = { list: listId, iface: iface.name, overload: overload };
    iosTouchConfig(dev, "natRule");
    const notes = [];
    if (!dev.acls[listId]) notes.push("A ACL " + listId + " ainda não existe: crie access-list " + listId + " permit <rede da LAN> <wildcard>.");
    if (!overload) notes.push("Sem overload, um IP público atende um PC só — para a LAN inteira sair, acrescente overload no fim.");
    if (iface.natRole !== "outside") notes.push("A " + iface.name + " ainda não está marcada ip nat outside.");
    return iosOk("", notes.length ? notes.join(" ") : "PAT ligado: a LAN sai pela " + iface.name + " dividindo o IP público. Confira com do show ip nat translations.");
  }

  if (cmd === "show") {
    if (inConfig) {
      return iosWrongMode("show", "modo usuário (>) ou privilegiado (#)",
        "Saia com end, ou use do show ... sem sair da configuração.");
    }
    const rest = tokens.slice(1).join(" ");
    if (rest === "ip interface brief") return iosShowIpBrief(dev);
    if (rest === "ip route") return iosShowRoute(dev);
    if (rest === "vlan brief" || rest === "vlan") {
      if (dev.kind !== "switch") {
        return iosErr("% Este roteador não tem VLANs para mostrar.",
          "VLAN é coisa de switch. Aqui, show ip interface brief e show ip route são os principais.");
      }
      return iosShowVlanBrief(dev);
    }
    if (rest === "running-config") {
      if (dev.mode !== "priv") {
        return iosWrongMode("show running-config", "modo privilegiado (#)", "Digite enable antes.");
      }
      return iosShowRunningConfig(dev);
    }
    if (rest === "access-lists" || rest === "ip access-lists") return iosShowAccessLists(dev);
    if (rest === "ip nat translations" || rest === "ip nat statistics") return iosShowNatTranslations(dev);
    if (rest === "port-security") {
      if (dev.kind !== "switch") return iosErr("% Port security é coisa de switch.", "Aqui, show access-lists e show ip nat translations são os shows de segurança.");
      return iosShowPortSecurity(dev);
    }
    if (rest === "cdp neighbors") return iosShowCdp(dev);
    if (rest === "version") return iosShowVersion(dev);
    if (!rest) return iosIncomplete(raw, "show ip interface brief | show ip route | show vlan brief | show running-config | show cdp neighbors | show version | show access-lists | show ip nat translations | show port-security");
    return iosErr("% Show não reconhecido: \"show " + rest + "\".",
      "Opções aqui: show ip interface brief, show ip route, show vlan brief, show running-config, show cdp neighbors, show version, show access-lists, show ip nat translations, show port-security.");
  }

  if (cmd === "ping") {
    if (inConfig) return iosWrongMode("ping", "modo usuário (>) ou privilegiado (#)", "Saia com end, ou use do ping <ip>.");
    if (!tokens[1]) return iosIncomplete(raw, "ping <ip>  (ex.: ping 192.168.1.10)");
    return iosPing(dev, tokens[1]);
  }

  if (cmd === "traceroute") {
    if (inConfig) return iosWrongMode("traceroute", "modo usuário (>) ou privilegiado (#)", "Saia com end, ou use do traceroute <ip>.");
    if (!tokens[1]) return iosIncomplete(raw, "traceroute <ip>  (ex.: traceroute 8.8.8.8)");
    return iosTraceroute(dev, tokens[1]);
  }

  if (cmd === "write" || (cmd === "copy" && tokens[1] === "running-config" && tokens[2] === "startup-config")) {
    if (cmd === "write" && tokens[1] && tokens[1] !== "memory") return iosUnknown(raw);
    if (dev.mode !== "priv") {
      return iosWrongMode("write memory", "modo privilegiado (#)",
        inConfig ? "Saia da configuração com end e salve no #." : "Digite enable antes de salvar.");
    }
    dev.saved = true;
    iosMark(dev, "savedOnce");
    return iosOk("Building configuration...\n[OK]");
  }
  if (cmd === "copy") return iosIncomplete(raw, "copy running-config startup-config");

  return iosUnknown(raw);
}

/* ----------------------------------- UI ----------------------------------- */
/* Daqui para baixo pode usar DOM e os helpers do app (esc, toast, awardXP,
   state, save). O motor acima, não. */

let iosState = null;

function iosCurrentMission() {
  const id = iosState && iosState.missionId;
  return IOS_MISSIONS.find(function (m) { return m.id === id; }) || IOS_MISSIONS[0];
}

function iosStartMission(missionId) {
  const mission = IOS_MISSIONS.find(function (m) { return m.id === missionId; }) || IOS_MISSIONS[0];
  const dev = createIosDevice(mission.device);
  applyIosMissionSetup(dev, mission);
  iosState = {
    missionId: mission.id,
    dev: dev,
    lines: [
      { kind: "out", text: "Terminal IOS simulado — " + (mission.device === "switch" ? "switch" : "roteador") +
        " da missão \"" + mission.title + "\". Digite ? se travar." }
    ],
    cmdHistory: [],
    histIdx: -1,
    announcedDone: false
  };
  return iosState;
}

function iosEnsureState() {
  if (!iosState) {
    const done = (typeof state !== "undefined" && state && state.iosDone) || {};
    const next = IOS_MISSIONS.find(function (m) { return !done[m.id]; }) || IOS_MISSIONS[0];
    iosStartMission(next.id);
  }
  return iosState;
}

function iosTerminalHTML() {
  iosEnsureState();
  const mission = iosCurrentMission();
  const dev = iosState.dev;
  const doneMap = (typeof state !== "undefined" && state && state.iosDone) || {};

  const selector = IOS_MISSIONS.map(function (m) {
    const active = m.id === mission.id;
    return "<button type=\"button\" class=\"chip\" data-ios-mission=\"" + esc(m.id) + "\"" +
      (active ? " aria-current=\"true\"" : "") + ">" +
      esc(m.title) + (doneMap[m.id] ? " ✓" : "") + "</button>";
  }).join(" ");

  const steps = mission.steps.map(function (s) {
    const fn = IOS_CHECKS[s.check];
    const done = fn ? fn(dev) : false;
    return "<li class=\"" + (done ? "ios-step-done" : "") + "\">" +
      (done ? "✓ " : "○ ") + esc(s.goal) + "</li>";
  }).join("");

  const screen = iosState.lines.map(function (l) {
    return "<span class=\"ios-line\">" + esc(l.text) + "</span>";
  }).join("\n");

  return "" +
    "<div class=\"card\">" +
      "<h3>Terminal IOS — missões</h3>" +
      "<p class=\"muted\">Pratique comandos de verdade num roteador/switch simulado. " +
      "Abreviações do IOS valem (sh ip int br, conf t, no shut) e erro aqui ensina, não pune.</p>" +
      "<div>" + selector + "</div>" +
      "<p><strong>" + esc(mission.title) + "</strong> " +
        (doneMap[mission.id] ? "<span class=\"pill\">concluída ✓</span>" : "") + "</p>" +
      "<p>" + esc(mission.brief) + "</p>" +
      "<ol class=\"ios-steps\">" + steps + "</ol>" +
      "<pre class=\"ios-screen\" aria-live=\"polite\">" + screen + "\n" +
        "<span class=\"ios-line\">" + esc(iosPrompt(dev)) + "</span></pre>" +
      "<div class=\"ios-input-row\">" +
        "<label for=\"ios-cmd\">Comando IOS</label>" +
        "<input id=\"ios-cmd\" type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" " +
          "spellcheck=\"false\" placeholder=\"" + esc(iosPrompt(dev)) + " digite um comando (ex.: enable)\">" +
        "<button type=\"button\" class=\"btn btn-blue\" data-ios-send>Enviar</button>" +
        "<button type=\"button\" class=\"btn btn-ghost\" data-ios-hint>Dica</button>" +
        "<button type=\"button\" class=\"btn btn-ghost\" data-ios-reset>Reiniciar missão</button>" +
      "</div>" +
    "</div>";
}

function bindIosTerminal(root) {
  if (!root) return;
  iosEnsureState();

  function refresh(focusInput) {
    root.innerHTML = iosTerminalHTML();
    bindIosTerminal(root);
    const screen = root.querySelector(".ios-screen");
    if (screen) screen.scrollTop = screen.scrollHeight;
    if (focusInput) {
      const input = root.querySelector("#ios-cmd");
      if (input) input.focus();
    }
  }

  function checkCompletion() {
    const mission = iosCurrentMission();
    if (iosState.announcedDone || !iosMissionDone(iosState.dev, mission)) return;
    iosState.announcedDone = true;
    iosState.lines.push({ kind: "out", text: "🎉 Missão concluída: " + mission.title + "!" });
    if (typeof state !== "undefined" && state) {
      if (!state.iosDone) state.iosDone = {};
      if (!state.iosDone[mission.id]) {
        state.iosDone[mission.id] = true;
        if (typeof save === "function") save();
        if (typeof awardXP === "function") awardXP("lab", 15);
      }
    }
    if (typeof toast === "function") toast("🎉 Missão IOS concluída: " + mission.title);
  }

  function submit() {
    const input = root.querySelector("#ios-cmd");
    if (!input) return;
    const line = input.value.trim();
    if (!line) return;
    iosState.lines.push({ kind: "cmd", text: iosPrompt(iosState.dev) + line });
    iosState.cmdHistory.push(line);
    iosState.histIdx = iosState.cmdHistory.length;
    const res = iosExec(iosState.dev, line);
    if (res.output) iosState.lines.push({ kind: "out", text: res.output });
    if (res.hint) iosState.lines.push({ kind: "out", text: "💡 " + res.hint });
    checkCompletion();
    refresh(true);
  }

  root.querySelectorAll("[data-ios-mission]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      iosStartMission(btn.getAttribute("data-ios-mission"));
      refresh(true);
    });
  });

  const sendBtn = root.querySelector("[data-ios-send]");
  if (sendBtn) sendBtn.addEventListener("click", submit);

  const hintBtn = root.querySelector("[data-ios-hint]");
  if (hintBtn) hintBtn.addEventListener("click", function () {
    const mission = iosCurrentMission();
    const next = mission.steps.find(function (s) {
      const fn = IOS_CHECKS[s.check];
      return !(fn && fn(iosState.dev));
    });
    iosState.lines.push({ kind: "out", text: next ? "💡 Dica: " + next.hint : "💡 Tudo feito nesta missão. Escolha outra acima!" });
    refresh(true);
  });

  const resetBtn = root.querySelector("[data-ios-reset]");
  if (resetBtn) resetBtn.addEventListener("click", function () {
    iosStartMission(iosState.missionId);
    refresh(true);
  });

  const input = root.querySelector("#ios-cmd");
  if (input) {
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        submit();
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (iosState.cmdHistory.length && iosState.histIdx > 0) {
          iosState.histIdx -= 1;
          input.value = iosState.cmdHistory[iosState.histIdx];
        }
      } else if (ev.key === "ArrowDown") {
        ev.preventDefault();
        if (iosState.histIdx < iosState.cmdHistory.length - 1) {
          iosState.histIdx += 1;
          input.value = iosState.cmdHistory[iosState.histIdx];
        } else {
          iosState.histIdx = iosState.cmdHistory.length;
          input.value = "";
        }
      }
    });
  }

  const screen = root.querySelector(".ios-screen");
  if (screen) screen.scrollTop = screen.scrollHeight;
}


/* ---------- Tutor offline ---------- */
const TUTOR=[
 {keys:["acl","access-list","access list","whitelist","lista branca","deny implícito","deny implicito","wildcard"],title:"ACL, o porteiro com a lista",
  text:"ACL é uma lista de regras permit/deny lida de cima para baixo: a primeira que casa com o pacote decide, e o que não casa com nenhuma cai no deny implícito. Wildcard é o inverso da máscara (/24 vira 0.0.0.255). Whitelist é o uso clássico: só passa quem está na lista — inclusive serviço que só aceita registro vindo de um IP autorizado.",
  example:"access-list 10 permit 192.168.10.0 0.0.0.255, aplicada com ip access-group 10 in na interface. Confira com show access-lists e os contadores de match.",
  challenge:"Mini-desafio: uma ACL só tem a regra permit 192.168.10.0 0.0.0.255. Um pacote de 192.168.20.5 passa? (Não: deny implícito.)"},
 {keys:["nat","pat","overload","inside","outside","tradução de endereço","traducao de endereco"],title:"NAT/PAT, muitos saem por um IP",
  text:"Inside é o lado de dentro (LAN), outside é a rua (internet). O PAT com overload troca IP e porta de cada PC pelo IP público do roteador e anota na tabela de tradução, para a resposta voltar ao dono certo.",
  example:"ip nat inside na interface da LAN, ip nat outside na da rua, ACL permitindo a LAN e ip nat inside source list 1 interface Gi0/1 overload.",
  challenge:"Mini-desafio: show ip nat translations vazio com a LAN sem navegar sugere o quê? (Inside/outside invertidos, ACL que não casa ou falta overload.)"},
 {keys:["syslog","severidade","facility","log do roteador"],title:"Syslog, o diário de bordo",
  text:"Cada mensagem syslog traz quando, quem falou (facility), o tamanho do problema (severidade de 0 emergência a 7 debug) e o que aconteceu. Quanto menor o número, maior o incêndio.",
  example:"%LINK-5-CHANGED é severidade 5, notificação de rotina; %SYS-2-... já é crítico e pede atenção imediata.",
  challenge:"Mini-desafio: severidade 3 ou 6, qual é mais grave? (A 3: erro. A 6 é só informação.)"},
 {keys:["sip","softphone","ramal","voip","host de destino inacessível","host de destino inacessivel","ip fixo","registrar ramal"],title:"Ramal SIP que não registra e ping que mente",
  text:"Softphone com usuário e senha certos pode não registrar se o serviço só aceita um IP de origem autorizado (whitelist/ACL) e o PC está com outro IP. E cuidado com o ping: 'host de destino inacessível' respondido pelo seu próprio IP significa que ninguém mora no IP testado — ele está livre, mesmo com a estatística dizendo 0% de perda.",
  example:"Confira com ipconfig qual é seu IP, pingue o IP autorizado para ver se está livre, assuma-o como IP fixo mantendo máscara/gateway/DNS e reabra o softphone.",
  challenge:"Mini-desafio: ping responde com TTL ou com 'host inacessível' vindo do seu IP — em qual caso o IP testado está ocupado? (No TTL: há alguém lá.)"},
 {keys:["port security","dhcp snooping","dai","arp spoofing","rogue dhcp"],title:"Segurança na camada 2",
  text:"Port security limita quantos MACs uma porta aceita; DHCP snooping barra servidor DHCP falso marcando portas trust; DAI confere o ARP contra a tabela do snooping e corta o envenenamento. Porta de usuário é fronteira.",
  example:"switchport port-security maximum 2 com violation restrict: o terceiro aparelho é descartado e registrado, sem derrubar a porta.",
  challenge:"Mini-desafio: violation shutdown ou restrict para um escritório? (Restrict costuma bastar: bloqueia o intruso sem apagar a porta de quem trabalha.)"},
 {keys:["virtualização","virtualizacao","hypervisor","hipervisor","máquina virtual","maquina virtual","container","vm "],title:"Virtualização, vários computadores num só",
  text:"O hypervisor é o síndico que divide um servidor físico em vários computadores virtuais (VMs), cada um com seu sistema. Container é mais leve: compartilha o núcleo do sistema hospedeiro e isola só o aplicativo. Tipo 1 roda direto no hardware; tipo 2 roda dentro de outro sistema.",
  example:"Um servidor com hypervisor tipo 1 hospeda a VM do DNS, a do servidor de arquivos e a de testes, cada uma com seu IP na rede virtual.",
  challenge:"Mini-desafio: uma VM tem sistema operacional próprio e um container não. Qual dos dois sobe mais rápido e ocupa menos? (O container.)"},
 {keys:["cdp","lldp","vizinho","neighbors"],title:"CDP e LLDP, os vizinhos se apresentam",
  text:"CDP (Cisco) e LLDP (padrão aberto) anunciam quem está ligado em cada porta: nome do equipamento, porta vizinha, modelo e IP de gerência. É a ferramenta para validar se a documentação bate com a rede real.",
  example:"show cdp neighbors mostra, por porta local, qual equipamento está do outro lado do cabo.",
  challenge:"Mini-desafio: por que desligar CDP/LLDP em porta de usuário final? (Ele entrega mapa da rede para quem não deveria ver.)"},
 {keys:["pvst","spanning tree","stp","root bridge","loop camada 2","tempestade de broadcast"],title:"Rapid PVST+, sem loop na camada 2",
  text:"Cabos redundantes entre switches criam loop e tempestade de broadcast. O spanning tree elege uma raiz (root bridge) e bloqueia portas sobrando, deixando um caminho ativo em árvore. Se um link cai, a porta bloqueada assume. O Rapid PVST+ faz isso por VLAN e converge em segundos.",
  example:"Dois switches ligados por dois cabos: uma das portas fica bloqueada de propósito, esperando ser necessária.",
  challenge:"Mini-desafio: qual switch vira root bridge? (O de menor Bridge ID: prioridade + MAC.)"},
 {keys:["hsrp","vrrp","gateway redundante","primeiro salto","ip virtual"],title:"HSRP e VRRP, gateway que não cai",
  text:"Os PCs apontam para um IP virtual de gateway. Dois roteadores disputam quem responde por ele: o ativo (HSRP) ou master (VRRP) atende, o outro espera ouvindo hellos. Se o ativo cai, o reserva assume o mesmo IP virtual e ninguém precisa reconfigurar os PCs.",
  example:"Gateway 192.168.1.1 virtual, com R1 ativo e R2 standby: R1 desligou, R2 vira o .1 em segundos.",
  challenge:"Mini-desafio: no HSRP, o que a prioridade e o preempt decidem? (Quem é o ativo e se ele retoma o posto ao voltar.)"},
 {keys:["snmp","mib","oid","trap","gerente","agente"],title:"SNMP, o vigia da rede",
  text:"No SNMP, o gerente pergunta e o agente (no equipamento) responde, lendo variáveis da MIB identificadas por OID: tráfego da interface, erros, temperatura. Polling é perguntar de tempos em tempos; trap é o equipamento avisando na hora que algo acontece. SNMPv3 é a versão segura, com autenticação e criptografia.",
  example:"O sistema de monitoramento faz GET no contador da interface a cada minuto e recebe trap quando o link cai.",
  challenge:"Mini-desafio: por que community public no SNMPv2c é um risco? (É senha em texto claro, conhecida por todo mundo.)"},
 {keys:["ansible","automação","automacao","playbook","idempotência","idempotencia"],title:"Ansible, configurando a frota de uma vez",
  text:"O Ansible roda de um nó de controle e executa playbooks (YAML) num inventário de equipamentos, via SSH, sem agente instalado neles. Idempotência é a mágica: rodar de novo só muda o que ainda não está no estado desejado, sem quebrar o que já está certo.",
  example:"Um playbook cria a VLAN 20 em 30 switches de uma vez; rodar de novo não duplica nada.",
  challenge:"Mini-desafio: qual a diferença entre playbook e script solto? (O playbook declara o estado desejado e é idempotente.)"},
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
    IOS_MISSIONS,IOS_CHECKS,createIosDevice,iosExec,iosPrompt,applyIosMissionSetup,LESSON_DIAGRAMS,TROUBLE_SCENARIOS,EXTRA_QUESTIONS,FLASHCARDS,GLOSSARY,CHEAT_SHEET,
    setLabDevices:(devices)=>{ labDevices=devices; return labDevices; },
    getLabDevices:()=>labDevices
  };
}
