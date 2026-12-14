"use strict";
/* Redes com Paco — versão estática para GitHub Pages.
   Edite as aulas no array MODULES abaixo. Sem build, sem dependências. */

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todayKey = (d=new Date()) => d.toISOString().slice(0,10);
const addDays = (days) => { const d=new Date(); d.setDate(d.getDate()+days); return todayKey(d); };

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

/* ---------- Conteúdo: 10 módulos, 26 aulas, 78 questões ---------- */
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
  Q("O comando ping usa qual protocolo?",["ARP","ICMP","DHCP"],1,"Ping envia ICMP Echo Request.")])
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
  Q("Verdadeiro ou falso: NAT ajuda a economizar endereços IPv4 públicos.",["Verdadeiro","Falso"],0,"Verdadeiro. É um dos motivos do seu sucesso.")])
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
  Q("MFA significa…",["Senha única para tudo","Autenticação com mais de um fator","Wi-Fi aberto"],1,"Algo que você sabe + algo que você tem, por exemplo.")])
]},
{id:"m9",title:"Administração e Troubleshooting",color:"#0891b2",desc:"Diagnosticar como um profissional",lessons:[
 L("m9l1","Ping, ipconfig e traceroute","🩺","Ping é bater na porta e ouvir o eco. Traceroute é seguir minhas pegadas e ver em qual esquina eu me perdi.",
 "ping testa alcance e latência via ICMP. ipconfig (Windows) e ifconfig/ip (Linux) mostram IP, máscara e gateway. tracert/traceroute lista os saltos até o destino. nslookup consulta o DNS. Comece sempre pelo simples: cabo/Wi-Fi, IP, gateway, DNS.",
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
  Q("Endereços IPv6 link-local começam com…",["192.168","fe80","10.0"],1,"fe80::/10 é link-local.")])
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
m3l3:{theory:"Subnetting é dividir uma rede grande em redes menores, chamadas sub-redes, para organizar, economizar endereços e separar grupos, como departamentos de uma empresa ou andares de um prédio. A ideia é emprestar bits da parte do host para criar mais redes: quanto mais bits emprestados, mais sub-redes você ganha, mas menos endereços sobram para aparelhos em cada uma. É um equilíbrio entre quantidade de redes e tamanho de cada uma.\n\nUm cálculo concreto ajuda: com um /24, sobram 8 bits para hosts, ou seja, 256 endereços. Dois deles são reservados, o endereço de rede, que identifica a sub-rede, e o de broadcast, usado para falar com todos de uma vez. Restam 254 endereços úteis para aparelhos. Se você dividir esse /24 em dois /25, cada metade terá 128 endereços e 126 úteis. Dominar essa conta é a base para projetar redes sem desperdício nem falta de endereços.",deep:[["Dividir para organizar","Sub-redes separam grupos e economizam endereços."],["Bits emprestados","Mais redes significa menos hosts em cada uma."],["Dois reservados","Rede e broadcast não vão para aparelhos."],["Hosts úteis","Total de endereços menos dois, sempre."]],mistake:"Contar todos os endereços como utilizáveis. O primeiro, de rede, e o último, de broadcast, são reservados e não podem ser dados a um aparelho.",practice:"Calcule: uma sub-rede /26 tem 6 bits de host, logo 64 endereços e 62 úteis. Agora faça o mesmo para um /27 e confira se chegou a 30 úteis.",extra:Q("Uma empresa precisa de uma sub-rede para 100 computadores. Qual prefixo atende com o menor desperdício?",["Um /24, com 254 endereços úteis","Um /26, com 62 endereços úteis","Um /25, com 126 endereços úteis"],2,"O /25 oferece 126 endereços úteis, o bastante para 100 máquinas sem sobrar tanto quanto um /24; o /26 ficaria pequeno.")},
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
m9l1:{theory:"Ping é o sonar da rede: ele envia pedidos ICMP Echo e espera as respostas, medindo se o destino responde, quanto tempo leva e se há perda de pacotes. Pingar o roteador, depois um IP público e depois um nome como um site separa problemas locais, de internet e de DNS em minutos. Já o ipconfig, ou ip a no Linux, mostra seu endereço IP, máscara, gateway e DNS, revelando de cara se você pegou um endereço válido ou um 169.254 de emergência, sinal de DHCP falhando.\n\nTraceroute mostra o caminho salto a salto, revelando em qual roteador o pacote para ou demora, usando pacotes com TTL crescente que expiram em cada etapa. Nslookup pergunta direto ao DNS e confirma se nomes viram IPs. A ordem esperta é de dentro para fora: cabo e Wi-Fi, seu IP, gateway, internet por IP, e só então DNS por nome. Essa sequência evita culpar a operadora quando o problema era só o cabo solto.",deep:[["Ping mede vida","Resposta, tempo e perda mostram alcance e qualidade; sem resposta já é uma pista."],["169.254 é alerta","Endereço começando assim indica falha de DHCP: você ficou sem IP válido da rede."],["Traceroute mapeia","Cada salto é um roteador; onde para ou atrasa, ali mora a suspeita principal."],["Nome versus IP","Se ping por IP funciona e por nome falha, o culpado provável é o DNS."]],mistake:"Pingar só um site e concluir que a internet caiu: pode ser DNS, o site, ou seu Wi-Fi; teste por etapas.",practice:"Rode ipconfig, ping no gateway, ping em 8.8.8.8 e nslookup em um site; anote em qual etapa algo falhar.",extra:Q("O ping para 8.8.8.8 funciona, mas nenhum site abre pelo nome. Qual o suspeito principal?",["DNS, pois IP responde e nome não resolve","Cabo desconectado, pois nada funcionaria","Placa de rede queimada, sem nenhum tráfego"],0,"Se o IP público responde, há internet; a falha está em traduzir nomes, trabalho do DNS.")},
m9l2:{theory:"Diagnosticar rede é trabalho de detetive com roteiro, e as camadas do modelo OSI ou TCP/IP são esse roteiro. Comece de baixo: há link, cabo, sinal Wi-Fi? Depois IP, máscara e gateway estão certos? Em seguida transporte e aplicação: a porta responde, o serviço está no ar, o DNS resolve? Subir camada por camada impede pular para a conclusão errada, como reinstalar o navegador quando o problema era o cabo desconectado atrás do móvel.\n\nMétodo vale tanto quanto conhecimento: defina o sintoma exato, pergunte o que mudou, teste uma hipótese por vez e anote cada resultado. Trocar três coisas ao mesmo tempo pode até resolver, mas você nunca saberá o que era, e o problema volta sem aviso. Ao final, confirme com o usuário que voltou a funcionar no uso real, documente causa e solução, e só então encerre. Profissional não é quem chuta certo, é quem prova onde estava a falha.",deep:[["Camadas como mapa","Físico, IP, transporte e aplicação, nessa ordem, sem pular etapas do roteiro."],["Uma hipótese por vez","Mude uma coisa, teste, anote; assim a causa aparece sem confusão."],["O que mudou?","Atualização, cabo novo, roteador trocado: mudanças recentes são suspeitas número um."],["Confirmar e registrar","Teste no uso real com o usuário e documente causa e correção para o futuro."]],mistake:"Sair trocando cabo, DNS e roteador ao mesmo tempo: pode voltar, mas ninguém aprende a causa e ela retorna.",practice:"Na próxima falha, escreva sintoma, hipótese, teste e resultado em 4 linhas antes de mexer na segunda coisa.",extra:Q("Um usuário diz que a internet caiu após trocar o roteador. Qual o primeiro passo do método?",["Reinstalar o sistema operacional do computador","Verificar link, IP e gateway, camada por camada","Trocar todos os cabos e o DNS de uma vez"],1,"Começar pelas camadas baixas e pela mudança recente isola a causa sem trocar tudo no escuro.")},
m10l1:{theory:"Nuvem é, no fundo, o computador de outra pessoa organizado em escala gigante: data centers com milhares de servidores, energia redundante, refrigeração e links de várias operadoras. Nela, redes também são virtuais: você cria VPCs, sub-redes, rotas e firewalls por software em minutos, sem passar cabo nenhum. Isso permite montar em uma tarde uma estrutura que antes levava meses de compra e instalação, e desmontar quando não precisa mais, pagando pelo uso.\n\nAlta disponibilidade é projetar para falhar sem cair: servidores duplicados em zonas diferentes, balanceadores distribuindo pedidos entre máquinas saudáveis e bancos de dados replicados. Se um servidor morre, o balanceador para de mandar tráfego para ele e o usuário nem percebe. Redundância custa mais, então o profissional equilibra risco e orçamento: sistema crítico ganha cópias em regiões distintas, enquanto um site simples pode viver bem com bem menos.",deep:[["Rede virtual","VPC, sub-redes e rotas criadas por software, sem hardware físico para instalar."],["Balanceador distribui","Ele reparte pedidos entre servidores saudáveis e desvia dos que caíram."],["Zonas separadas","Cópias em prédios ou regiões distintas sobrevivem a falha local, energia ou link."],["Redundância tem preço","Quanto mais cópias e distância, maior o custo; dimensione pelo risco real."]],mistake:"Achar que nuvem nunca cai ou que backup é automático: sem redundância e backup configurados, um erro apaga tudo igual.",practice:"Desenhe um site com 2 servidores atrás de um balanceador e marque o que acontece se um deles desligar.",extra:Q("Um servidor da loja virtual caiu no pico de vendas, mas o site continuou no ar. O que explica isso?",["O DNS guardou o site inteiro em cache","A internet ficou mais rápida naquele dia","Balanceador desviou o tráfego para servidores saudáveis redundantes"],2,"Alta disponibilidade com redundância e balanceamento mantém o serviço mesmo com uma máquina fora.")},
m10l2:{theory:"SDN separa o cérebro da rede dos músculos: no modelo tradicional cada switch decide sozinho; com SDN, um controlador central enxerga tudo e programa os equipamentos, que só executam o encaminhamento. É o plano de controle, que decide o caminho, separado do plano de dados, que move os pacotes. Isso facilita automação, políticas consistentes e mudanças rápidas em redes grandes, como orquestrar uma orquestra com um maestro em vez de cada músico improvisando.\n\nNa internet global, quem conversa entre redes é o BGP: ele troca rotas entre sistemas autônomos, que são redes sob uma mesma administração, como operadoras e grandes empresas, escolhendo caminhos por políticas, não só por distância. No IPv6 avançado, o SLAAC deixa o aparelho montar o próprio endereço a partir do anúncio do roteador, sem servidor DHCP, e o fe80::/10 é o endereço link-local, válido só no trecho local, usado para vizinhos e para o próprio gateway se anunciar.",deep:[["Controle versus dados","SDN centraliza decisões no controlador e deixa switches só encaminhando pacotes."],["BGP entre AS","Sistemas autônomos trocam rotas por BGP, seguindo políticas de cada operadora."],["SLAAC autoconfigura","O aparelho cria seu IPv6 ouvindo o anúncio do roteador, sem DHCP obrigatório."],["fe80 é local","Endereço link-local fe80::/10 só vale no enlace e não é roteado para fora."]],mistake:"Confundir BGP com protocolo interno: dentro da empresa mandam OSPF e similares; BGP é entre redes diferentes, na internet.",practice:"Rode um traceroute para um site distante e imagine cada bloco de saltos como um sistema autônomo diferente.",extra:Q("Seu computador pegou um endereço fe80:: e um IPv6 global via SLAAC. Para que serve o fe80::?",["Comunicação só no enlace local, como falar com o gateway","Acesso direto a qualquer site do mundo","Substituir o endereço MAC da placa de rede"],0,"O fe80::/10 é link-local: vale apenas no trecho local e não atravessa roteadores.")}
};
MODULES.forEach(m=>m.lessons.forEach(l=>{
  const d=DEEPENING[l.id];
  if(!d) return;
  l.theory=d.theory; l.deep=d.deep; l.mistake=d.mistake; l.practice=d.practice;
  l.quiz=[...l.quiz,d.extra];
}));

const ALL_LESSONS = MODULES.flatMap((m,mi)=>m.lessons.map((l,li)=>({...l,moduleId:m.id,moduleTitle:m.title,moduleColor:m.color,moduleIndex:mi,lessonIndex:li})));
const lessonById = Object.fromEntries(ALL_LESSONS.map(l=>[l.id,l]));
const questionIndex = {};
ALL_LESSONS.forEach(l=>l.quiz.forEach((q,i)=>{ questionIndex[`${l.id}:${i}`]={...q,qid:`${l.id}:${i}`,lessonId:l.id,lessonTitle:l.title}; }));

/* ---------- Estado (localStorage) ---------- */
const STORE_KEY = "redes-com-paco:v1";
const defaultState = () => ({
  name:"", xp:0, streak:0, lastStudy:"", completed:{}, quizBest:{},
  review:{}, certificates:[], customLessons:[], missions:{}, installDismissed:false
});
let state = loadState();
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? {...defaultState(), ...JSON.parse(raw)} : defaultState();
  }catch(e){ return defaultState(); }
}
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){} renderCounters(); }
function level(){ return Math.floor(state.xp/200)+1; }
function gems(){ return Math.floor(state.xp/10); }
function hearts(){ return Object.keys(state.completed).length; }
function touchStreak(){
  const today=todayKey();
  if(state.lastStudy===today) return;
  const yesterday=addDays(-1);
  state.streak = state.lastStudy===yesterday ? state.streak+1 : 1;
  state.lastStudy=today;
}
function addXP(amount){
  state.xp += amount;
  touchStreak();
  save();
}
function isUnlocked(lesson){
  const idx = ALL_LESSONS.findIndex(l=>l.id===lesson.id);
  if(idx<=0) return true;
  return !!state.completed[ALL_LESSONS[idx-1].id] || !!state.completed[lesson.id];
}
function currentLesson(){ return ALL_LESSONS.find(l=>!state.completed[l.id]) || ALL_LESSONS[ALL_LESSONS.length-1]; }
function progressPct(){ return Math.round(100*Object.keys(state.completed).filter(id=>lessonById[id]).length/ALL_LESSONS.length); }
function moduleDone(m){ return m.lessons.every(l=>state.completed[l.id]); }

function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.remove("hidden");
  clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.add("hidden"),3200);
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
  $("#c-streak").textContent=state.streak;
  $("#c-xp").textContent=gems();
  $("#c-hearts").textContent=hearts();
  const due=dueReviewItems().length;
  const badge=$("#review-badge");
  badge.textContent=due; badge.classList.toggle("hidden",due===0);
}

/* ---------- Navegação ---------- */
let view="home";
function navigate(next){
  view=next;
  $$(".nav-btn").forEach(b=>b.classList.toggle("is-active",b.dataset.nav===next));
  const views={home:renderHome,learn:renderLearn,review:renderReview,lab:renderLab,tutor:renderTutor,more:renderMore};
  (views[next]||renderHome)();
  $("#app").focus({preventScroll:true});
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",(e)=>{
  const nav=e.target.closest("[data-nav]");
  if(nav){ navigate(nav.dataset.nav); return; }
  const open=e.target.closest("[data-open-lesson]");
  if(open){ openLesson(open.dataset.openLesson); }
});

/* ---------- Início ---------- */
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",(e)=>{
  e.preventDefault(); deferredInstall=e;
  $("#install-top").classList.remove("hidden");
  if(view==="home") renderHome();
});
window.addEventListener("appinstalled",()=>{ deferredInstall=null; toast("🎉 Paco instalado! Abra pelo ícone na tela inicial."); });

function missionsToday(){
  const today=todayKey();
  if(state.missions.date!==today){
    state.missions={date:today,lesson:false,review:false,lab:false};
    save();
  }
  return state.missions;
}
function missionRow(done,label,xp){
  return `<p>${done?"✅":"⬜"} ${esc(label)} <span class="muted">(+${xp} XP)</span></p>
  <div class="progress" aria-hidden="true"><i style="width:${done?100:0}%"></i></div>`;
}
function renderHome(){
  const cur=currentLesson();
  const due=dueReviewItems().length;
  const m=missionsToday();
  const installed = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  $("#app").innerHTML=`
  <section class="hero">
    <div class="paco" data-paco="happy"></div>
    <div class="speech">${state.name?`Oi, ${esc(state.name)}!`:"Oi! Eu sou o Paco!"}<br>
    <span class="muted" style="font-size:.95rem">Vamos aprender redes um pacotinho de cada vez?</span></div>
  </section>
  ${installed?`<div class="card" style="margin-bottom:1rem">✅ <b>Você está usando o app instalado.</b> Ele abre em tela cheia e funciona offline após a primeira visita.</div>`:""}
  <div class="grid">
    <article class="card">
      <h2>Nível ${level()} · ${state.xp} XP</h2>
      <div class="progress" role="progressbar" aria-valuenow="${progressPct()}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso geral"><i style="width:${progressPct()}%"></i></div>
      <p class="muted">${progressPct()}% da trilha · ${hearts()} de ${ALL_LESSONS.length} aulas concluídas · 🔥 ${state.streak} dia(s) de sequência</p>
      <button class="btn" data-open-lesson="${cur.id}">▶ Continuar: ${esc(cur.title)}</button>
    </article>
    <article class="card">
      <h2>🧠 Revisão de hoje</h2>
      <p>${due?`Você tem <b>${due} questão(ões)</b> esperando na fila do Paco.`:"Nenhuma revisão vencida agora. Faça uma aula e eu guardo as questões para o dia certo."}</p>
      <button class="btn btn-blue" data-nav="review">Abrir revisão</button>
    </article>
    <article class="card">
      <h2>🎯 Missões diárias</h2>
      ${missionRow(m.lesson,"Concluir uma aula",30)}
      ${missionRow(m.review,"Fazer uma revisão",5)}
      ${missionRow(m.lab,"Testar um ping no laboratório",10)}
    </article>
    ${state.installDismissed||installed?"":`<article class="card">
      <h2>📱 Leve o Paco no bolso: instale o app!</h2>
      <p class="muted">Android/Chrome: menu ⋮ → <b>Instalar app</b>.<br>iPhone/Safari: Compartilhar → <b>Adicionar à Tela de Início</b>.</p>
      <p>
        <button class="btn btn-orange" id="install-card" type="button">Instalar</button>
        <button class="btn btn-ghost" id="install-dismiss" type="button">Agora não</button>
      </p>
    </article>`}
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>🗺️ Sua trilha</h2>
    <div class="stat-row">
      ${MODULES.map(mod=>`<div class="stat"><b>${moduleDone(mod)?"👑":mod.lessons.filter(l=>state.completed[l.id]).length+"/"+mod.lessons.length}</b><small>${esc(mod.title)}</small></div>`).join("")}
    </div>
    <p><button class="btn btn-blue" data-nav="learn">Ver caminho completo</button></p>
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
$("#install-top").addEventListener("click",promptInstall);

/* ---------- Trilha ---------- */
function renderLearn(){
  const cur=currentLesson();
  $("#app").innerHTML=`
  <section class="hero"><div class="paco small" data-paco="happy"></div>
    <div class="speech">Siga o caminho, um nó de cada vez. O nó azul pulsante é onde você está!</div>
  </section>
  ${MODULES.map((mod,mi)=>`
    <section aria-label="Módulo ${mi+1}: ${esc(mod.title)}">
      <div class="unit" style="background:${mod.color}">
        <h2>Unidade ${mi+1} · ${esc(mod.title)}</h2><p>${esc(mod.desc)}</p>
      </div>
      <div class="path">
      ${mod.lessons.map(l=>{
        const done=!!state.completed[l.id];
        const unlocked=isUnlocked(l);
        const isCur=l.id===cur.id && !done;
        return `<div class="node-wrap">
          ${isCur?'<span class="start-bubble">COMEÇAR</span>':""}
          <button class="node ${done?"done":unlocked?"":"locked"} ${isCur?"current":""}"
            style="background:${done?mod.color:isCur?"#1cb0f6":mod.color}"
            data-open-lesson="${l.id}" ${unlocked?"":"disabled"}
            aria-label="${esc(l.title)}${done?", concluída":unlocked?"":", bloqueada"}">
            ${done?'<span class="crown" aria-hidden="true">👑</span>✓':unlocked?esc(l.icon):"🔒"}
          </button>
          <span class="node-label">${esc(l.title)}</span>
        </div>`;
      }).join("")}
      </div>
    </section>`).join("")}`;
  paintPacos(); renderCounters();
}

/* ---------- Aula + Quiz ---------- */
const STEPS=["Analogia","Teoria","Visualizar","Exemplo","Aprofundando","Na prática","Resumo","Quiz"];
function openLesson(id){
  const lesson=lessonById[id];
  if(!lesson) return;
  if(!isUnlocked(lesson)){ toast("🔒 Conclua a aula anterior para desbloquear esta."); return; }
  let step=0;
  const answers=new Array(lesson.quiz.length).fill(null);
  let checked=false;

  function draw(){
    const pct=Math.round(100*step/(STEPS.length-1));
    let body="";
    if(step===0) body=`<div class="hero"><div class="paco" data-paco="happy"></div><div class="speech">${esc(lesson.analogy)}</div></div>`;
    if(step===1) body=`<article class="card step"><h2>📚 Teoria simples</h2>${String(lesson.theory).split(/\n\n+/).map(par=>`<p class="lesson-text">${esc(par)}</p>`).join("")}</article>`;
    if(step===2) body=`<article class="card step"><h2>👀 Visualizar</h2>
      <div class="diagram">${lesson.visual.map((v,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<span class="box">${esc(v)}</span>`).join("")}</div>
      <p class="muted">Imagine eu, o pacotinho, atravessando cada etapa dessa imagem.</p></article>`;
    if(step===3) body=`<article class="card step"><h2>🌍 Exemplo do mundo real</h2><p class="lesson-text">${esc(lesson.example)}</p></article>`;
    if(step===4) body=`<section class="step"><h2>🔎 Aprofundando</h2>
      <div class="deep-grid">${(lesson.deep||[]).map(([t,d])=>`<article class="card deep-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div></section>`;
    if(step===5) body=`<section class="step"><h2>🛠️ Erro comum e prática</h2>
      <article class="card mistake-card"><h3>⚠️ Erro comum</h3><p class="lesson-text">${esc(lesson.mistake||"")}</p></article>
      <article class="card practice-card"><h3>🎯 Na prática</h3><p class="lesson-text">${esc(lesson.practice||"")}</p></article></section>`;
    if(step===6) body=`<article class="card step analogy"><h2>✨ Resumo do Paco</h2><p class="lesson-text"><b>${esc(lesson.summary)}</b></p></article>`;
    if(step===7){
      body=`<section class="step"><h2>🎯 Quiz da aula</h2>
      ${lesson.quiz.map((q,qi)=>`
        <article class="card" style="margin-bottom:1rem">
          <h3>${qi+1}. ${esc(q.q)}</h3>
          ${q.options.map((opt,oi)=>{
            let cls="option";
            if(answers[qi]===oi) cls+=" selected";
            if(checked && oi===q.answer) cls+=" correct";
            if(checked && answers[qi]===oi && oi!==q.answer) cls+=" wrong";
            return `<button type="button" class="${cls}" data-answer="${qi}:${oi}" ${checked?"disabled":""}>${esc(opt)}</button>`;
          }).join("")}
          ${checked?`<div class="feedback ${answers[qi]===q.answer?"good":"bad"}">
            ${answers[qi]===q.answer?"🎉 Isso aí!":"💡 Quase!"} ${esc(q.explain)}
          </div>`:""}
        </article>`).join("")}
      ${checked?`<div class="hero"><div class="paco small" data-paco="${answers.every((a,i)=>a===lesson.quiz[i].answer)?"celebrate":"think"}"></div>
        <div class="speech">${answers.every((a,i)=>a===lesson.quiz[i].answer)?"Perfeito! Você mandou bem demais!":"Bom esforço! O que você errou volta hoje na Revisão, para fixar."}</div></div>`:""}
      </section>`;
    }
    $("#app").innerHTML=`
      <div class="lesson-head">
        <button class="icon-btn" data-nav="learn" aria-label="Voltar para a trilha">✕</button>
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
        ${checked?'<button class="btn" id="lesson-finish" type="button">Concluir aula</button>':""}
      </p>`;
    paintPacos();
    $$("[data-answer]").forEach(btn=>btn.onclick=()=>{
      const [qi,oi]=btn.dataset.answer.split(":").map(Number);
      answers[qi]=oi; draw();
    });
    const back=$("#lesson-back"); if(back) back.onclick=()=>{step--;draw();};
    const next=$("#lesson-next"); if(next) next.onclick=()=>{step++;draw();window.scrollTo(0,0);};
    const check=$("#quiz-check");
    if(check) check.onclick=()=>{
      if(answers.some(a=>a===null)){ toast("Responda todas as questões antes de corrigir."); return; }
      checked=true;
      lesson.quiz.forEach((q,i)=>scheduleReview(`${lesson.id}:${i}`,answers[i]===q.answer,true));
      draw();
    };
    const finish=$("#lesson-finish");
    if(finish) finish.onclick=()=>{
      const first=!state.completed[lesson.id];
      state.completed[lesson.id]=true;
      const score=answers.filter((a,i)=>a===lesson.quiz[i].answer).length;
      state.quizBest[lesson.id]=Math.max(state.quizBest[lesson.id]||0,score);
      missionsToday().lesson=true;
      if(first) addXP(30); else save();
      maybeCertificate(lesson);
      confetti();
      toast(first?`🎉 Aula concluída! +30 XP`:"Aula revisitada. Muito bem!");
      navigate("learn");
    };
  }
  draw();
  window.scrollTo(0,0);
}

/* ---------- Revisão inteligente (SM-2 simplificado) ---------- */
function scheduleReview(qid, correct, fromQuiz=false){
  const today=todayKey();
  const item=state.review[qid]||{ease:2.5,interval:0,reps:0,lapses:0,due:today,seen:0,correct:0};
  item.seen++;
  if(correct){
    item.correct++;
    item.reps++;
    if(fromQuiz && item.reps===1) item.interval=3;
    else if(item.reps===1) item.interval=1;
    else if(item.reps===2) item.interval=3;
    else item.interval=Math.max(4,Math.round(item.interval*item.ease));
    item.ease=Math.min(2.8,item.ease+0.05);
    item.due=addDays(item.interval);
  }else{
    item.lapses++;
    item.reps=0;
    item.interval=0;
    item.ease=Math.max(1.3,item.ease-0.2);
    item.due=today;
  }
  state.review[qid]=item;
  save();
  return item;
}
function ensureReviewSeed(){
  // Aulas já concluídas entram como questões novas, se ainda não existirem.
  Object.keys(state.completed).forEach(lessonId=>{
    const lesson=lessonById[lessonId];
    if(!lesson) return;
    lesson.quiz.forEach((q,i)=>{
      const qid=`${lessonId}:${i}`;
      if(!state.review[qid]) state.review[qid]={ease:2.5,interval:0,reps:0,lapses:0,due:todayKey(),seen:0,correct:0};
    });
  });
}
function dueReviewItems(){
  ensureReviewSeed();
  const today=todayKey();
  return Object.entries(state.review)
    .filter(([qid,item])=>questionIndex[qid] && item.due<=today)
    .sort((a,b)=>(b[1].lapses-a[1].lapses)||a[1].due.localeCompare(b[1].due))
    .map(([qid,item])=>({qid,item,q:questionIndex[qid]}));
}
function renderReview(){
  ensureReviewSeed();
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
  <section class="hero"><div class="paco" data-paco="think"></div>
    <div class="speech">Eu escolho o dia certo de cada questão: errou, volta hoje. Acertou, volta em 1 dia, 3 dias e cada vez mais longe.</div>
  </section>
  <div class="grid">
    <article class="card stat"><b>${due.length}</b>Vencidas hoje</article>
    <article class="card stat"><b>${fresh}</b>Novas</article>
    <article class="card stat"><b>${mastered}</b>Dominadas (14+ dias)</article>
    <article class="card stat"><b>${accuracy}%</b>Precisão</article>
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>📅 Próximos 7 dias</h2>
    <div class="agenda">${agenda}</div>
    <p class="muted">Algoritmo SM-2, o mesmo espírito do Anki: intervalos crescem com a sua facilidade.</p>
    ${due.length?`<button class="btn" id="review-start" type="button">Começar revisão · ${due.length} questão(ões)</button>`
      :`<p>🎉 Fila zerada por hoje. Faça uma aula nova para eu guardar questões futuras.</p>
        <button class="btn btn-blue" data-nav="learn">Ir para a trilha</button>`}
  </section>`;
  paintPacos(); renderCounters();
  const start=$("#review-start");
  if(start) start.onclick=()=>runReview(due.map(d=>d.qid));
}
function runReview(queue){
  let index=0, score=0;
  const secondChance=[];
  function draw(){
    if(index>=queue.length){
      if(secondChance.length){ queue=secondChance.splice(0); index=0; toast("Segunda chance: vamos rever as que escaparam!"); draw(); return; }
      missionsToday().review=true; save(); confetti();
      $("#app").innerHTML=`<section class="hero"><div class="paco" data-paco="celebrate"></div>
        <div class="speech">Revisão concluída! Você acertou ${score} vez(es) e ganhou XP por cada acerto.</div></section>
        <p><button class="btn" data-nav="review">Voltar para Revisar</button></p>`;
      paintPacos(); return;
    }
    const qid=queue[index];
    const q=questionIndex[qid];
    const item=state.review[qid]||{};
    let selected=null, checked=false;
    $("#app").innerHTML=`
      <div class="lesson-head">
        <button class="icon-btn" data-nav="review" aria-label="Sair da revisão">✕</button>
        <div class="progress"><i style="width:${Math.round(100*index/queue.length)}%"></i></div>
        <span class="pill">${index+1}/${queue.length}</span>
      </div>
      <div class="pills"><span class="pill on">Revisão de hoje</span>
      ${item.lapses?`<span class="pill">Você já tropeçou aqui ${item.lapses}x</span>`:""}
      <span class="pill">${esc(q.lessonTitle)}</span></div>
      <article class="card"><h2>${esc(q.q)}</h2><div id="review-options"></div><div id="review-feedback"></div></article>
      <p style="margin-top:1rem"><button class="btn" id="review-check" type="button">Corrigir</button></p>`;
    const box=$("#review-options");
    q.options.forEach((opt,oi)=>{
      const b=document.createElement("button");
      b.type="button"; b.className="option"; b.textContent=opt;
      b.onclick=()=>{ if(checked) return; selected=oi; $$(".option",box).forEach(x=>x.classList.remove("selected")); b.classList.add("selected"); };
      box.appendChild(b);
    });
    $("#review-check").onclick=(e)=>{
      if(selected===null){ toast("Escolha uma resposta primeiro."); return; }
      if(!checked){
        checked=true;
        const ok=selected===q.answer;
        scheduleReview(qid,ok,false);
        if(ok){ score++; addXP(5); }
        else if(!secondChance.includes(qid)) secondChance.push(qid);
        $$(".option",box).forEach((b,oi)=>{
          b.disabled=true;
          if(oi===q.answer) b.classList.add("correct");
          if(oi===selected && !ok) b.classList.add("wrong");
        });
        $("#review-feedback").innerHTML=`
          <div class="hero" style="margin-top:1rem"><div class="paco small" data-paco="${ok?"celebrate":"think"}"></div>
          <div class="speech">${ok?"🎉 +5 XP! Essa vai voltar mais longe.":"💡 Sem problema: ela volta hoje e você tem segunda chance nesta sessão."}</div></div>
          <div class="feedback ${ok?"good":"bad"}">${esc(q.explain)}</div>`;
        paintPacos();
        e.target.textContent=index+1>=queue.length&&!secondChance.length?"Terminar":"Continuar";
      }else{
        index++; draw();
      }
    };
  }
  draw();
}

/* ---------- Treinador de subnetting ---------- */
function ipToInt(ip){ return ip.split(".").reduce((a,p)=>((a<<8)+Number(p))>>>0,0); }
function intToIp(n){ return [24,16,8,0].map(s=>(n>>>s)&255).join("."); }
function subnetInfo(ip,prefix){
  const mask=prefix===0?0:(0xffffffff << (32-prefix))>>>0;
  const network=(ipToInt(ip)&mask)>>>0;
  const broadcast=(network | (~mask>>>0))>>>0;
  return {mask:intToIp(mask),network:intToIp(network),broadcast:intToIp(broadcast),
    first:intToIp(network+1),last:intToIp(broadcast-1),
    hosts:prefix>=31?0:Math.pow(2,32-prefix)-2,total:Math.pow(2,32-prefix)};
}
function renderSubnet(el){
  let current=null;
  function newExercise(){
    const prefix=[24,25,26,27,28,16][Math.floor(Math.random()*6)];
    const ip=`192.168.${Math.floor(Math.random()*8)}.${Math.floor(Math.random()*220)+10}`;
    const info=subnetInfo(ip,prefix);
    const kinds=[
      {label:`Qual é o endereço de rede de ${ip}/${prefix}?`,answer:info.network},
      {label:`Qual é o broadcast de ${ip}/${prefix}?`,answer:info.broadcast},
      {label:`Quantos hosts úteis tem uma rede /${prefix}?`,answer:String(info.hosts)},
      {label:`Qual é a máscara de /${prefix}?`,answer:info.mask}
    ];
    current=kinds[Math.floor(Math.random()*kinds.length)];
    const wrongs=new Set();
    while(wrongs.size<3){
      if(current.answer.includes(".")){
        const parts=current.answer.split(".").map(Number);
        parts[3]=(parts[3]+[16,32,64,128][Math.floor(Math.random()*4)])%256;
        wrongs.add(parts.join("."));
      }else{
        wrongs.add(String(Math.max(0,Number(current.answer)+[2,14,32,-2][Math.floor(Math.random()*4)])));
      }
      wrongs.delete(current.answer);
    }
    const options=[current.answer,...wrongs].sort(()=>Math.random()-.5);
    el.innerHTML=`<h2>🧮 Treinador de subnetting</h2>
      <p><b>${esc(current.label)}</b></p>
      <div id="subnet-options"></div><div id="subnet-feedback"></div>
      <p><button class="btn btn-blue" id="subnet-new" type="button">Novo exercício</button></p>`;
    const box=$("#subnet-options",el);
    options.forEach(opt=>{
      const b=document.createElement("button");
      b.type="button"; b.className="option"; b.textContent=opt;
      b.onclick=()=>{
        const ok=opt===current.answer;
        $$(".option",box).forEach(x=>{x.disabled=true; if(x.textContent===current.answer)x.classList.add("correct");});
        if(!ok) b.classList.add("wrong");
        if(ok) addXP(5);
        $("#subnet-feedback",el).innerHTML=`<div class="feedback ${ok?"good":"bad"}">${ok?"🎉 +5 XP! ":"💡 "}Resposta: <b>${esc(current.answer)}</b>. Rede ${info.network}, broadcast ${info.broadcast}, hosts úteis ${info.hosts}, máscara ${info.mask}.</div>`;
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
  if(!mask) return null;
  const bits=mask.split(".").map(p=>Number(p).toString(2).padStart(8,"0")).join("");
  if(!/^1*0*$/.test(bits)) return null;
  return bits.indexOf("0")===-1?32:bits.indexOf("0");
}
function sameNetwork(a,b,mask){
  const p=prefixFromMask(mask);
  if(p===null||!a||!b) return false;
  return subnetInfo(a,p).network===subnetInfo(b,p).network;
}
function renderLab(){
  const sel=labDevices.find(d=>d.id===labSelected)||labDevices[0];
  $("#app").innerHTML=`
  <section class="hero"><div class="paco small" data-paco="happy"></div>
    <div class="speech">Monte sua redezinha, configure os endereços e me mande num ping. Se algo estiver errado, eu te conto onde tropecei.</div>
  </section>
  <p class="chips">
    <button class="chip" data-add="PC" type="button">➕ PC</button>
    <button class="chip" data-add="Switch" type="button">➕ Switch</button>
    <button class="chip" data-add="Roteador" type="button">➕ Roteador</button>
  </p>
  <section class="lab-stage" aria-label="Topologia da rede">
    <div class="devices">
    ${labDevices.map(d=>`<button type="button" class="device ${sel&&d.id===sel.id?"selected":""}" data-device="${d.id}" aria-label="Selecionar ${esc(d.name)}">
      <span class="ico" aria-hidden="true">${d.icon}</span>${esc(d.name)}
      <small>${esc(d.ip||"sem IP")}${d.vlan?` · VLAN ${d.vlan}`:""}</small>
      <small>↔ ${esc(d.connect||"sem conexão")}</small>
    </button>`).join("")}
    </div>
    <div id="packet" class="packet hidden" aria-hidden="true">📦</div>
  </section>
  ${sel?`<section class="card" style="margin-top:1rem">
    <h2>${sel.icon} Configurar ${esc(sel.name)}</h2>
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
    <h2>🏓 Testar ping</h2>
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
    const count=labDevices.filter(d=>d.type===type).length+1;
    const d={id:labSeq++,type,icon,name:`${type}-${count}`,ip:type==="Switch"?"":`192.168.1.${30+labSeq}`,mask:type==="Switch"?"":"255.255.255.0",gateway:type==="PC"?"192.168.1.1":"",vlan:10,connect:""};
    labDevices.push(d); labSelected=d.id; renderLab();
  });
  $$("[data-device]").forEach(b=>b.onclick=()=>{ labSelected=Number(b.dataset.device); renderLab(); });
  const saveBtn=$("#lab-save");
  if(saveBtn) saveBtn.onclick=()=>{
    Object.assign(sel,{
      name:$("#lab-name").value.trim()||sel.name,
      ip:$("#lab-ip").value.trim(), mask:$("#lab-mask").value.trim(),
      gateway:$("#lab-gateway").value.trim(),
      vlan:Number($("#lab-vlan").value)||"",
      connect:$("#lab-connect").value
    });
    toast("✅ Configuração salva no laboratório."); renderLab();
  };
  const remove=$("#lab-remove");
  if(remove) remove.onclick=()=>{
    labDevices=labDevices.filter(d=>d.id!==sel.id);
    labSelected=labDevices[0]?.id; renderLab();
  };
  $("#ping-run").onclick=()=>{
    const from=labDevices.find(d=>d.name===$("#ping-from").value);
    const to=labDevices.find(d=>d.name===$("#ping-to").value);
    const result=$("#ping-result");
    const problems=[];
    if(!from||!to) problems.push("Escolha origem e destino com IP configurado.");
    else{
      if(from.id===to.id) problems.push("Origem e destino são o mesmo dispositivo. Escolha outro destino.");
      if(!from.connect && from.type!=="Switch") problems.push(`${from.name} não está conectado a nada. Conecte-o a um switch.`);
      if(from.vlan && to.vlan && Number(from.vlan)!==Number(to.vlan)) problems.push(`VLAN diferente: ${from.name} está na VLAN ${from.vlan} e ${to.name} na VLAN ${to.vlan}. Sem roteamento entre VLANs, eu não atravesso.`);
      const local=sameNetwork(from.ip,to.ip,from.mask||"255.255.255.0");
      if(!local){
        if(!from.gateway) problems.push(`Destino fora da rede local e ${from.name} está sem gateway. Configure o gateway para eu sair da rede.`);
        else if(!sameNetwork(from.ip,from.gateway,from.mask||"255.255.255.0")) problems.push(`Gateway errado: ${from.gateway} não está na mesma rede de ${from.ip}/${from.mask}. Eu nem consigo entregar o pacote na portaria.`);
        else if(!labDevices.some(d=>d.ip===from.gateway)) problems.push(`Gateway ${from.gateway} não existe no laboratório. Adicione um roteador com esse IP.`);
      }
      if(prefixFromMask(from.mask)===null) problems.push(`Máscara inválida em ${from.name}: confira ${from.mask||"(vazia)"}.`);
    }
    const packet=$("#packet");
    packet.classList.remove("hidden");
    packet.style.left="8%"; packet.style.top="42%";
    requestAnimationFrame(()=>{ packet.style.left=problems.length?"46%":"86%"; packet.style.top=problems.length?"62%":"42%"; });
    setTimeout(()=>{
      missionsToday().lab=true;
      if(problems.length){
        result.innerHTML=`<div class="feedback bad"><b>❌ Ping falhou.</b><ul>${problems.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`;
      }else{
        addXP(10);
        result.innerHTML=`<div class="feedback good"><b>✅ Resposta de ${esc(to.ip)}: tempo=1ms.</b> Eu fui e voltei sem tropeçar. +10 XP pelo teste!</div>`;
        confetti();
      }
      save();
    },1250);
  };
}

/* ---------- Tutor offline ---------- */
const TUTOR=[
 {keys:["dns","nome","site não abre","nslookup"],title:"DNS, a agenda de contatos",
  text:"Você fala o nome (exemplo.com) e o DNS devolve o número (IP). Sem DNS, o navegador não sabe para onde me entregar, mesmo com a internet funcionando.",
  example:"Teste com: nslookup exemplo.com — se não responder, troque o DNS para 1.1.1.1 ou 8.8.8.8 e teste de novo.",
  challenge:"Mini-desafio: se ping 1.1.1.1 funciona, mas ping exemplo.com falha, onde está o problema? (Resposta: provavelmente no DNS.)"},
 {keys:["dhcp","ip automático","169.254"],title:"DHCP, a recepção do hotel",
  text:"Ao entrar na rede, o DHCP entrega IP, máscara, gateway e DNS automaticamente. É a recepção entregando a chave do quarto sem você preencher ficha.",
  example:"IP começando com 169.254 costuma indicar que o aparelho não achou o servidor DHCP e se deu um endereço sozinho.",
  challenge:"Mini-desafio: um PC novo pegou 169.254.10.5. O que você verifica primeiro? (Cabo/Wi-Fi e o serviço DHCP do roteador.)"},
 {keys:["tcp","udp","confiável","rápido"],title:"TCP x UDP",
  text:"TCP é carta registrada: confirma, ordena e reenvia. UDP é recado rápido sem confirmação. Arquivos pedem TCP; vídeo ao vivo e jogos pedem UDP.",
  example:"Download usa TCP para vir perfeito. Chamada de vídeo usa UDP para não travar.",
  challenge:"Mini-desafio: um jogo online prefere TCP ou UDP? (UDP, pela baixa latência.)"},
 {keys:["osi","camada","tcp/ip","modelo"],title:"Camadas OSI e TCP/IP",
  text:"Pense num bolo de camadas: física é o cabo, rede é o IP, transporte é TCP/UDP e aplicação é o site. Diagnosticar por camada evita trocar tudo de uma vez.",
  example:"Cabo solto = camada 1. IP errado = camada 3. Site fora do ar = camada 7.",
  challenge:"Mini-desafio: Wi-Fi conectado, mas sem IP. Em que camada você olha primeiro? (Rede/DHCP.)"},
 {keys:["subnet","sub-rede","máscara","cidr","/24","/26"],title:"Subnetting, fatiando a pizza",
  text:"A máscara separa rede e host. /24 tem 254 hosts úteis; /26 tem 62 por sub-rede. O primeiro endereço é a rede, o último é o broadcast.",
  example:"192.168.1.10/24 está na rede 192.168.1.0, com broadcast 192.168.1.255.",
  challenge:"Mini-desafio: quantos hosts úteis tem um /26? (62. Treine mais no treinador da aba Mais.)"},
 {keys:["vlan","trunk","access"],title:"VLAN, condomínios no mesmo prédio",
  text:"VLAN separa redes logicamente no mesmo switch. Porta access pertence a uma VLAN; trunk carrega várias com marcação 802.1Q.",
  example:"Vendas na VLAN 10 e financeiro na VLAN 20, isolados sem comprar outro switch.",
  challenge:"Mini-desafio: dois PCs em VLANs diferentes pingam direto? (Não, precisam de roteamento.)"},
 {keys:["wi-fi","wifi","wireless","canal","wpa"],title:"Wi-Fi sem briga pelo ar",
  text:"2.4 GHz vai longe e atravessa parede; 5/6 GHz são rápidos de perto. Use WPA3 ou WPA2 forte e canais livres: 1, 6 ou 11 em 2.4 GHz.",
  example:"Wi-Fi lento só num cômodo pode ser canal congestionado ou AP mal posicionado, não falta de velocidade do plano.",
  challenge:"Mini-desafio: perto do roteador, qual banda tende a ser mais rápida? (5 GHz.)"},
 {keys:["firewall","segurança","vpn","criptografia"],title:"Firewall e VPN",
  text:"Firewall é o segurança com a lista de quem passa. VPN é um túnel criptografado dentro da rua pública. Criptografia embaralha o conteúdo para só o destino ler.",
  example:"Num café, a VPN da empresa protege seu acesso como se estivesse no escritório.",
  challenge:"Mini-desafio: liberar só a porta 443 para um servidor web é trabalho de quem? (Do firewall.)"},
 {keys:["ping","traceroute","diagnóstico","não funciona","sem internet"],title:"Diagnosticando com o Paco",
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
  challenge:"Mini-desafio: 10.0.0.5 é público ou privado? (Privado.)"}
];
function tutorAnswer(question){
  const q=question.toLowerCase();
  const found=TUTOR.find(t=>t.keys.some(k=>q.includes(k)));
  if(!found) return `<b>Boa pergunta!</b> Neste modo offline eu respondo por temas. Experimente perguntar sobre <b>DNS, DHCP, TCP, UDP, OSI, IP, subnetting, VLAN, Wi-Fi, firewall ou ping</b>.<br><br>💡 Exemplo: “por que o site não abre pelo nome?”<br>🎯 Mini-desafio: abra a aula do tema na trilha e faça o quiz dela.`;
  return `<b>${esc(found.title)}</b><br>${esc(found.text)}<br><br>🌍 <b>Exemplo:</b> ${esc(found.example)}<br>🎯 ${esc(found.challenge)}`;
}
function renderTutor(){
  $("#app").innerHTML=`
  <section class="hero"><div class="paco" data-paco="happy"></div>
    <div class="speech">Pergunta aí! Eu explico com analogia, exemplo e um mini-desafio. <span class="muted">(Tutor offline, sem enviar nada para fora.)</span></div>
  </section>
  <div class="chips" style="margin-bottom:1rem">
    ${["O que é DNS?","TCP ou UDP?","Como funciona subnetting?","O que é VLAN?","Wi-Fi lento, e agora?","Como uso o ping?"].map(q=>`<button class="chip" data-ask="${esc(q)}" type="button">${esc(q)}</button>`).join("")}
  </div>
  <div class="chat" id="chat" aria-live="polite">
    <div class="msg paco-msg">Oi! Sobre qual tema de redes você quer conversar?</div>
  </div>
  <form id="tutor-form" style="display:flex;gap:.6rem;margin-top:1rem">
    <label class="hidden" for="tutor-input">Sua dúvida</label>
    <input id="tutor-input" placeholder="Ex.: por que o site não abre pelo nome?" autocomplete="off" style="margin:0">
    <button class="btn" type="submit">Enviar</button>
  </form>`;
  paintPacos();
  const chat=$("#chat");
  function ask(text){
    if(!text.trim()) return;
    chat.insertAdjacentHTML("beforeend",`<div class="msg user">${esc(text)}</div>`);
    chat.insertAdjacentHTML("beforeend",`<div class="msg paco-msg">${tutorAnswer(text)}</div>`);
    chat.lastElementChild.scrollIntoView({behavior:"smooth",block:"nearest"});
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
  const id="cert-"+mod.id;
  if(state.certificates.some(c=>c.id===id)) return;
  const date=todayKey();
  state.certificates.push({
    id, module:mod.title, date, hours:mod.lessons.length*2,
    name:state.name||"Aluno(a) do Paco",
    code:validationCode(mod.id+date+(state.name||"paco"))
  });
  save();
  setTimeout(()=>toast(`🏆 Certificado desbloqueado: ${mod.title}! Veja na aba Mais.`),600);
}

/* ---------- Mais: busca, subnetting, troféus, admin ---------- */
function renderMore(){
  $("#app").innerHTML=`
  <h1>🏆 Mais com o Paco</h1>
  <section class="card">
    <h2>🔎 Buscar conteúdo</h2>
    <label for="search">Buscar aula ou tema</label>
    <input id="search" placeholder="Ex.: DNS, VLAN, subnetting, OSI…">
    <div id="search-results"></div>
  </section>
  <section class="card" id="subnet-card" style="margin-top:1rem"></section>
  <section style="margin-top:1rem">
    <h2>🏆 Sala de troféus</h2>
    <div class="grid" id="certs">
    ${state.certificates.length?state.certificates.map(c=>`
      <article class="cert">
        <div class="paco small" data-paco="celebrate" style="display:flex;justify-content:center"></div>
        <p class="muted">Certificado de conclusão</p>
        <h2>${esc(c.module)}</h2>
        <p>Concedido a <b>${esc(c.name)}</b></p>
        <p class="muted">Data: ${esc(c.date)} · Carga horária estimada: ${c.hours}h<br>Código de validação: <b>${esc(c.code)}</b></p>
      </article>`).join("")
      :`<article class="card"><p>👑 Nenhum certificado ainda. Conclua todas as aulas de um módulo para desbloquear o primeiro troféu.</p></article>`}
    </div>
  </section>
  <section class="card" style="margin-top:1rem">
    <h2>⚙️ Área administrativa local</h2>
    <p class="muted">Tudo fica salvo só neste aparelho, no navegador.</p>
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
      <div class="stat"><b>${state.streak}</b>Dias seguidos</div>
      <div class="stat"><b>${state.certificates.length}</b>Certificados</div>
    </div>
    <p><button class="btn btn-ghost" id="reset-progress" type="button">Apagar progresso deste aparelho</button></p>
  </section>`;
  paintPacos();
  renderSubnet($("#subnet-card"));

  const search=$("#search"), results=$("#search-results");
  function doSearch(){
    const term=search.value.trim().toLowerCase();
    if(!term){ results.innerHTML=""; return; }
    const hits=ALL_LESSONS.filter(l=>(l.title+" "+l.moduleTitle+" "+l.theory+" "+l.summary+" "+(l.mistake||"")+" "+(l.practice||"")+" "+(l.deep||[]).flat().join(" ")).toLowerCase().includes(term)).slice(0,8);
    results.innerHTML=hits.length
      ? hits.map(l=>`<p><button class="option" data-open-lesson="${l.id}" type="button">${esc(l.icon)} <b>${esc(l.title)}</b><br><small class="muted">${esc(l.moduleTitle)}</small></button></p>`).join("")
      : `<p class="muted">Nada encontrado para “${esc(term)}”. Tente DNS, IP, VLAN ou OSI.</p>`;
  }
  search.addEventListener("input",doSearch);

  $("#admin-save-name").onclick=()=>{
    state.name=$("#admin-name").value.trim();
    state.certificates.forEach(c=>{ if(state.name) c.name=state.name; });
    save(); toast("✅ Nome salvo!"); renderMore();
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
    const title=$("#custom-title").value.trim(), body=$("#custom-body").value.trim();
    if(!title||!body){ toast("Preencha título e conteúdo da aula extra."); return; }
    state.customLessons.push({title,body});
    save(); toast("✅ Aula extra adicionada!"); renderMore();
  };
  $("#reset-progress").onclick=()=>{
    if(confirm("Apagar XP, aulas concluídas, revisão e certificados deste aparelho?")){
      const theme=localStorage.getItem("paco-theme");
      state=defaultState(); save();
      if(theme) localStorage.setItem("paco-theme",theme);
      toast("Progresso apagado. O Paco está pronto para recomeçar!");
      navigate("home");
    }
  };
  renderCounters();
}

/* ---------- Tema ---------- */
function applyTheme(){
  const dark=document.documentElement.dataset.theme==="dark";
  const btn=$("#theme-toggle");
  btn.textContent=dark?"☀️":"🌙";
  btn.setAttribute("aria-label",dark?"Ativar modo claro":"Ativar modo noturno");
  document.querySelector('meta[name="theme-color"]').setAttribute("content",dark?"#0e1e30":"#58cc02");
}
$("#theme-toggle").addEventListener("click",()=>{
  const dark=document.documentElement.dataset.theme==="dark";
  if(dark) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme="dark";
  try{ localStorage.setItem("paco-theme",dark?"light":"dark"); }catch(e){}
  applyTheme();
});

/* ---------- PWA ---------- */
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./sw.js").catch(()=>{ /* offline é bônus, não quebra o app */ });
  });
}

/* ---------- Início ---------- */
paintPacos();
applyTheme();
ensureReviewSeed();
save();
navigate("home");
