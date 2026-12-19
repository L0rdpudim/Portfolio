const CONFIG = {
  nome: "Navalha & Prosa",
  whatsapp: "",
  diasAFrente: 14,
  intervalo: 30
};

const SERVICOS = [
  {id:"corte",        cat:"Cortes", nome:"Corte",                 desc:"Máquina e tesoura",                min:40,  preco:45},
  {id:"degrade",      cat:"Cortes", nome:"Degradê",               desc:"Navalhado ou na zero",             min:45,  preco:50},
  {id:"tesoura",      cat:"Cortes", nome:"Corte na tesoura",      desc:"Para quem gosta de comprimento",   min:50,  preco:55},
  {id:"infantil",     cat:"Cortes", nome:"Corte infantil",        desc:"Até 12 anos",                      min:30,  preco:40},
  {id:"barba",        cat:"Barba",  nome:"Barba",                 desc:"Toalha quente e navalha",          min:30,  preco:35},
  {id:"barboterapia", cat:"Barba",  nome:"Barboterapia",          desc:"Esfoliação, hidratação e massagem",min:45,  preco:50},
  {id:"combo",        cat:"Combos", nome:"Corte + barba",         desc:"O clássico da casa",               min:70,  preco:75, economia:5},
  {id:"combo-deg",    cat:"Combos", nome:"Degradê + barba",       desc:"",                                 min:75,  preco:80, economia:5},
  {id:"pai-filho",    cat:"Combos", nome:"Pai e filho",           desc:"Dois cortes no mesmo horário",     min:70,  preco:80, economia:5},
  {id:"pezinho",      cat:"Extras", nome:"Pezinho",               desc:"Entre um corte e outro",           min:15,  preco:15},
  {id:"sobrancelha",  cat:"Extras", nome:"Sobrancelha",           desc:"Na navalha",                       min:15,  preco:15},
  {id:"pigmentacao",  cat:"Extras", nome:"Pigmentação",           desc:"Barba ou cabelo",                  min:30,  preco:30},
  {id:"platinado",    cat:"Extras", nome:"Platinado",             desc:"Descoloração completa",            min:120, preco:140}
];

const BARBEIROS = [
  {id:"qualquer", nome:"Quem estiver livre", desc:"Mais horários"},
  {id:"rafa", nome:"Rafa", desc:"Degradê e desenhos", folga:[2]},
  {id:"dudu", nome:"Dudu", desc:"Tesoura e clássicos", folga:[3]},
  {id:"leo",  nome:"Léo",  desc:"Barba e barboterapia", folga:[5]}
];

const HORARIOS = {0:null, 1:null, 2:["09:00","20:00"], 3:["09:00","20:00"], 4:["09:00","20:00"], 5:["09:00","20:00"], 6:["08:00","17:00"]};
const FERIADOS = ["2026-12-25", "2027-01-01"];

const GALERIA = [
  {id:7781852,  cat:"Degradê",   alt:"Degradê baixo com risca e barba alinhada, vista de lado"},
  {id:19664889, cat:"Platinado", alt:"Platinado com laterais baixas"},
  {id:4402248,  cat:"Barba",     alt:"Barba cheia desenhada, cliente se olhando no espelho"},
  {id:33461079, cat:"Degradê",   alt:"Acabamento do degradê com máquina e pente"},
  {id:32329615, cat:"Tesoura",   alt:"Corte na tesoura, detalhe das mãos do barbeiro"},
  {id:897263,   cat:"Barba",     alt:"Barba aparada na máquina"},
  {id:7781848,  cat:"Degradê",   alt:"Degradê alto com topete penteado para o lado"},
  {id:19664861, cat:"Infantil",  alt:"Corte infantil na cadeira"},
  {id:16997937, cat:"Tesoura",   alt:"Corte clássico na tesoura"},
  {id:19664892, cat:"Platinado", alt:"Platinado com acabamento na nuca"}
];

const $ = id => document.getElementById(id);
const DIAS_SEM = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const DIAS_LONGO = ["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const brl = v => "R$ " + v.toLocaleString("pt-BR");
const dur = m => m < 60 ? `${m} min` : `${Math.floor(m/60)}h${m%60 ? String(m%60).padStart(2,"0") : ""}`;
const foto = (id,w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const min = hhmm => { const [h,m] = hhmm.split(":").map(Number); return h*60+m; };
const hhmm = m => `${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;
const isoDia = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

const estado = {servico:null, barbeiro:null, dia:null, hora:null, barbeiroAtribuido:null};

function ocupado(dia, barbeiroId, m){
  let h = 2166136261;
  for (const c of `${dia}|${barbeiroId}|${m}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 100 < 28;
}
function abertoNo(data){ return !!HORARIOS[data.getDay()] && !FERIADOS.includes(isoDia(data)); }
function trabalha(barbeiro, data){
  return abertoNo(data) && !(barbeiro.folga || []).includes(data.getDay());
}
function livre(barbeiro, data, inicio, duracao){
  if (!trabalha(barbeiro, data)) return false;
  const [ab, fe] = HORARIOS[data.getDay()].map(min);
  if (inicio < ab || inicio + duracao > fe) return false;
  for (let m = inicio; m < inicio + duracao; m += CONFIG.intervalo)
    if (ocupado(isoDia(data), barbeiro.id, m)) return false;
  return true;
}
function barbeiroLivre(data, inicio, duracao){
  const reais = BARBEIROS.filter(b => b.id !== "qualquer");
  if (estado.barbeiro.id !== "qualquer") return livre(estado.barbeiro, data, inicio, duracao) ? estado.barbeiro : null;
  return reais.find(b => livre(b, data, inicio, duracao)) || null;
}

function renderServicos(){
  $("lista-servicos").innerHTML = SERVICOS.map(s =>
    `<button class="chip" data-s="${s.id}" aria-pressed="false"><span>${s.nome}<small>${dur(s.min)}${s.desc ? " · " + s.desc : ""}</small></span><span>${brl(s.preco)}</span></button>`
  ).join("");
  $("lista-servicos").querySelectorAll("button").forEach(b => b.onclick = () => escolherServico(b.dataset.s));
}
function escolherServico(id, rolar){
  estado.servico = SERVICOS.find(s => s.id === id);
  estado.hora = null;
  marcar("lista-servicos", "s", id);
  libera("passo-barbeiro");
  if (!estado.barbeiro) escolherBarbeiro("qualquer"); else { renderDias(); renderHoras(); }
  atualizar();
  if (rolar) $("agendar").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
}

function renderBarbeiros(){
  $("lista-barbeiros").innerHTML = BARBEIROS.map(b =>
    `<button class="chip" data-b="${b.id}" aria-pressed="false">${b.nome}<small>${b.desc}</small></button>`).join("");
  $("lista-barbeiros").querySelectorAll("button").forEach(b => b.onclick = () => escolherBarbeiro(b.dataset.b));
}
function escolherBarbeiro(id){
  estado.barbeiro = BARBEIROS.find(b => b.id === id);
  estado.hora = null;
  marcar("lista-barbeiros", "b", id);
  libera("passo-dia");
  renderDias();
  renderHoras();
  atualizar();
}

function proximosDias(){
  const dias = [], hoje = new Date(); hoje.setHours(0,0,0,0);
  for (let i = 0; i < CONFIG.diasAFrente; i++){ const d = new Date(hoje); d.setDate(hoje.getDate()+i); dias.push(d); }
  return dias;
}
function horariosDoDia(data){
  if (!estado.servico || !estado.barbeiro || !abertoNo(data)) return [];
  const [ab, fe] = HORARIOS[data.getDay()].map(min);
  const agora = new Date(), ehHoje = isoDia(data) === isoDia(agora);
  const limite = agora.getHours()*60 + agora.getMinutes() + 30;
  const lista = [];
  for (let m = ab; m + estado.servico.min <= fe; m += CONFIG.intervalo){
    if (ehHoje && m < limite) continue;
    const b = barbeiroLivre(data, m, estado.servico.min);
    lista.push({m, livre: !!b, barbeiro: b});
  }
  return lista;
}
function renderDias(){
  const el = $("lista-dias");
  el.innerHTML = proximosDias().map(d => {
    const iso = isoDia(d), livres = horariosDoDia(d).filter(h => h.livre).length;
    const fechado = !abertoNo(d);
    const folga = !fechado && estado.barbeiro && estado.barbeiro.id !== "qualquer" && !trabalha(estado.barbeiro, d);
    const status = fechado ? "fechado" : folga ? "folga" : !livres ? "lotado" : livres === 1 ? "1 livre" : `${livres} livres`;
    const rot = isoDia(d) === isoDia(new Date()) ? "Hoje" : DIAS_SEM[d.getDay()];
    return `<button class="chip" data-d="${iso}" aria-pressed="${estado.dia === iso}" ${(fechado || !livres) ? "disabled" : ""}
      aria-label="${DIAS_LONGO[d.getDay()]}, ${d.getDate()}/${d.getMonth()+1}, ${folga ? `folga do ${estado.barbeiro.nome}` : status}">
      ${rot}<strong>${d.getDate()}</strong><small>${status}</small></button>`;
  }).join("");
  el.querySelectorAll("button").forEach(b => b.onclick = () => escolherDia(b.dataset.d));
  if (estado.dia && el.querySelector(`[data-d="${estado.dia}"]:disabled`)) { estado.dia = null; }
}
function escolherDia(iso){
  estado.dia = iso; estado.hora = null;
  marcar("lista-dias", "d", iso);
  libera("passo-hora");
  renderHoras();
  atualizar();
}

function dataDe(iso){ const [a,m,d] = iso.split("-").map(Number); return new Date(a, m-1, d); }
function renderHoras(){
  const el = $("lista-horas");
  if (!estado.dia){ el.innerHTML = '<p class="vazio">Escolha um dia para ver os horários livres.</p>'; return; }
  const lista = horariosDoDia(dataDe(estado.dia));
  if (!lista.some(h => h.livre)){ el.innerHTML = '<p class="vazio">Sem horários livres nesse dia para esse serviço. Tente outro dia ou outro barbeiro.</p>'; return; }
  el.innerHTML = lista.map(h =>
    `<button class="chip" data-h="${h.m}" aria-pressed="${estado.hora === h.m}" ${h.livre ? "" : "disabled"} aria-label="${hhmm(h.m)}${h.livre ? "" : ", ocupado"}">${hhmm(h.m)}</button>`).join("");
  el.querySelectorAll("button:not(:disabled)").forEach(b => b.onclick = () => escolherHora(Number(b.dataset.h)));
}
function escolherHora(m){
  estado.hora = m;
  estado.barbeiroAtribuido = barbeiroLivre(dataDe(estado.dia), m, estado.servico.min);
  marcar("lista-horas", "h", String(m));
  libera("passo-dados");
  atualizar();
  $("comanda").classList.remove("impressa"); void $("comanda").offsetWidth; $("comanda").classList.add("impressa");
}

function marcar(lista, attr, valor){
  $(lista).querySelectorAll(`[data-${attr}]`).forEach(b => b.setAttribute("aria-pressed", b.dataset[attr] === valor));
}
function libera(id){ $(id).setAttribute("aria-disabled", "false"); }
function dd(id, txt){ const el = $(id); el.textContent = txt || "escolha"; el.classList.toggle("falta", !txt); }
function textoDia(){
  if (!estado.dia) return "";
  const d = dataDe(estado.dia);
  return `${DIAS_LONGO[d.getDay()]}, ${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}`;
}
function nomeBarbeiro(){
  if (!estado.barbeiro) return "";
  if (estado.barbeiro.id === "qualquer") return estado.barbeiroAtribuido ? estado.barbeiroAtribuido.nome : "Quem estiver livre";
  return estado.barbeiro.nome;
}
function atualizar(){
  const s = estado.servico;
  dd("c-servico", s && s.nome);
  dd("c-barbeiro", nomeBarbeiro());
  dd("c-dia", textoDia());
  dd("c-hora", estado.hora != null ? hhmm(estado.hora) : "");
  $("c-duracao").textContent = s ? dur(s.min) : "—";
  $("c-duracao").classList.toggle("falta", !s);
  $("c-total").textContent = brl(s ? s.preco : 0);

  const nome = $("nome").value.trim();
  const pronto = s && estado.barbeiro && estado.dia && estado.hora != null && nome;
  $("confirmar").disabled = !pronto;
  $("aviso").textContent = !s ? "Escolha o serviço para começar."
    : !estado.dia ? "Agora escolha o dia."
    : estado.hora == null ? "Escolha um horário livre."
    : !nome ? "Falta só o seu nome."
    : "Tudo certo. A barbearia confirma pelo WhatsApp.";

  $("barra").classList.toggle("on", !!s);
  $("b-titulo").textContent = s ? `${s.nome} · ${brl(s.preco)}` : "";
  $("b-sub").textContent = estado.hora != null ? `${textoDia()} às ${hhmm(estado.hora)}` : "Escolha dia e hora";
}
function mensagem(){
  const s = estado.servico, obs = $("obs").value.trim();
  return [
    `Olá! Quero agendar na ${CONFIG.nome}:`,
    ``,
    `Serviço: ${s.nome} (${brl(s.preco)}, ${dur(s.min)})`,
    `Barbeiro: ${nomeBarbeiro()}`,
    `Dia: ${textoDia()}`,
    `Horário: ${hhmm(estado.hora)}`,
    `Nome: ${$("nome").value.trim()}`,
    obs ? `Obs.: ${obs}` : ""
  ].filter((l, i, a) => l !== "" || (i === 1)).join("\n");
}
$("confirmar").onclick = () => {
  const txt = mensagem();
  if (CONFIG.whatsapp){
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    return;
  }
  $("conf-msg").textContent = txt;
  $("conf-abrir").href = `https://wa.me/?text=${encodeURIComponent(txt)}`;
  $("dlg-confirma").showModal();
};
$("nome").addEventListener("input", atualizar);

function renderQuadro(){
  const cats = [...new Set(SERVICOS.map(s => s.cat))];
  $("quadro").innerHTML = cats.map(c => `<div><h3>${c}</h3>${
    SERVICOS.filter(s => s.cat === c).map(s => `
      <button class="item" data-agendar="${s.id}" aria-label="Agendar ${s.nome}, ${brl(s.preco)}">
        <span class="nome">${s.nome}${s.economia ? `<span class="economia">economize ${brl(s.economia)}</span>` : ""}<small>${dur(s.min)}${s.desc ? " · " + s.desc : ""}</small></span>
        <span class="pontos" aria-hidden="true"></span>
        <span class="valor">${brl(s.preco)}</span>
      </button>`).join("")}</div>`).join("");
  $("quadro").querySelectorAll("[data-agendar]").forEach(b => b.onclick = () => escolherServico(b.dataset.agendar, true));
}

let filtroAtual = "Todos", visiveis = [], atual = 0;
function renderGaleria(){
  const cats = ["Todos", ...new Set(GALERIA.map(g => g.cat))];
  $("filtros").innerHTML = cats.map(c => `<button class="chip" data-f="${c}" aria-pressed="${c === filtroAtual}">${c}</button>`).join("");
  $("filtros").querySelectorAll("button").forEach(b => b.onclick = () => { filtroAtual = b.dataset.f; marcar("filtros", "f", filtroAtual); filtrar(); });
  $("galeria").innerHTML = GALERIA.map((g, i) =>
    `<button data-i="${i}" data-cat="${g.cat}" aria-label="Ampliar: ${g.alt}">
      <img src="${foto(g.id, 500)}" srcset="${foto(g.id, 400)} 400w, ${foto(g.id, 700)} 700w" sizes="(min-width:720px) 33vw, 50vw" alt="${g.alt}" loading="lazy">
      <span>${g.cat}</span></button>`).join("");
  $("galeria").querySelectorAll("button").forEach(b => b.onclick = () => abrir(Number(b.dataset.i)));
  filtrar();
}
function filtrar(){
  visiveis = [];
  $("galeria").querySelectorAll("button").forEach(b => {
    const ok = filtroAtual === "Todos" || b.dataset.cat === filtroAtual;
    b.hidden = !ok;
    if (ok) visiveis.push(Number(b.dataset.i));
  });
}
function mostrar(){
  const g = GALERIA[visiveis[atual]];
  $("lb-img").src = foto(g.id, 1200); $("lb-img").alt = g.alt;
  $("lb-legenda").textContent = `${g.cat}: ${g.alt}`;
}
function abrir(i){ atual = visiveis.indexOf(i); mostrar(); $("lightbox").showModal(); }
$("lb-ant").onclick = () => { atual = (atual - 1 + visiveis.length) % visiveis.length; mostrar(); };
$("lb-prox").onclick = () => { atual = (atual + 1) % visiveis.length; mostrar(); };
$("lightbox").addEventListener("keydown", e => { if (e.key === "ArrowLeft") $("lb-ant").click(); if (e.key === "ArrowRight") $("lb-prox").click(); });

document.querySelectorAll("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-fechar]")) d.close(); });
});

function renderHorarios(){
  const ordem = [2,3,4,5,6,0,1], hoje = new Date().getDay();
  $("lista-horarios").innerHTML = ordem.map(d => {
    const h = HORARIOS[d];
    return `<li class="${d === hoje ? "hoje" : ""}"><span>${DIAS_LONGO[d][0].toUpperCase() + DIAS_LONGO[d].slice(1)}${d === hoje ? " (hoje)" : ""}</span><span>${h ? `${h[0]} às ${h[1]}` : "fechado"}</span></li>`;
  }).join("");
}

$("comanda-num").textContent = "nº " + String(Math.floor(Date.now() / 6e4) % 1000).padStart(3, "0");
renderServicos(); renderBarbeiros(); renderDias(); renderQuadro(); renderGaleria(); renderHorarios(); atualizar();
