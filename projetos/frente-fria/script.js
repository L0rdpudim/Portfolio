const CONFIG = {
  nome: "Frente Fria Climatização",
  whatsapp: ""
};

const TABELA = [
  { servico: "Instalação de split até 12.000 BTUs", inclui: "Suporte, até 3 m de tubulação, dreno e teste", preco: 450 },
  { servico: "Instalação de split 18.000 BTUs", inclui: "Suporte, até 3 m de tubulação, dreno e teste", preco: 550 },
  { servico: "Instalação de split 24.000 BTUs", inclui: "Suporte, até 3 m de tubulação, dreno e teste", preco: 650 },
  { servico: "Instalação de split 30.000 a 36.000 BTUs", inclui: "Suporte reforçado, até 3 m de tubulação, dreno e teste", preco: 850 },
  { servico: "Limpeza e higienização", inclui: "Desmontagem, lavagem da serpentina e bactericida. A partir do 2º aparelho, R$ 150", preco: 180, unidade: "por aparelho" },
  { servico: "Manutenção preventiva", inclui: "Filtros, pressão do gás, dreno e parte elétrica", preco: 150, unidade: "por aparelho" },
  { servico: "Conserto", inclui: "Visita e diagnóstico. O valor é abatido se você aprovar o serviço", preco: 90, unidade: "visita" },
  { servico: "Carga de gás", inclui: "Teste de vazamento, vácuo e recarga", preco: 280 },
  { servico: "Desinstalação", inclui: "Recolhimento do gás e retirada do aparelho", preco: 200, unidade: "por aparelho" },
  { servico: "Infraestrutura para obra", inclui: "Tubulação embutida antes do reboco", preco: 350, unidade: "por ponto" }
];

const SERVICOS = [
  { id: "instalacao", nome: "Instalação" },
  { id: "limpeza", nome: "Limpeza" },
  { id: "manutencao", nome: "Manutenção preventiva" },
  { id: "conserto", nome: "Conserto" },
  { id: "desinstalacao", nome: "Desinstalação" }
];

const SOL = [
  { id: "sombra", nome: "Sombra ou sol da manhã", fator: 600 },
  { id: "tarde", nome: "Sol da tarde", fator: 800 }
];

const APARELHO = [
  { id: "tenho", nome: "Já tenho" },
  { id: "indicar", nome: "Quero indicação de modelo" }
];

const DEFEITOS = ["Não gela", "Pinga água", "Faz barulho", "Não liga", "Cheiro ruim", "Pisca luz ou mostra erro"];
const CIDADES = ["Esteio", "Canoas", "Sapucaia do Sul", "São Leopoldo", "Nova Santa Rita", "Porto Alegre (zona norte)"];
const HORARIO = { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 12] };
const FERIADOS = ["2026-12-25", "2027-01-01"];
const FAIXAS = [
  { id: "manha", nome: "Manhã", de: 8, ate: 12 },
  { id: "tarde", nome: "Tarde", de: 13, ate: 18 },
  { id: "qualquer", nome: "Qualquer horário" }
];
const DIAS_SEM = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const DIAS_LONGO = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const TAMANHOS_BTU = [9000, 12000, 18000, 24000, 30000, 36000];
const METRO_EXTRA = 60;

const GALERIA = [
  { id: 6316054, cat: "Residencial", alt: "Split instalado em quarto com iluminação indireta" },
  { id: 41253532, cat: "Condensadoras", alt: "Condensadora fixada em suporte na parede externa" },
  { id: 8606302, cat: "Comercial", alt: "Ar-condicionado em sala de reuniões" },
  { id: 6471914, cat: "Manutenção", alt: "Técnico medindo a pressão do gás com manômetro" },
  { id: 7614543, cat: "Residencial", alt: "Split acima do sofá na sala de estar" },
  { id: 3316924, cat: "Comercial", alt: "Split em escritório com mesa de trabalho" },
  { id: 32588555, cat: "Manutenção", alt: "Verificação do gás com manifold digital" },
  { id: 38788452, cat: "Residencial", alt: "Unidade interna de split instalada na parede" },
  { id: 6471912, cat: "Manutenção", alt: "Ajuste do manifold durante a manutenção" }
];

const FAQ = [
  ["Qual BTU eu preciso?", "Depende do tamanho do ambiente, do sol e de quantas pessoas ficam nele. A calculadora do orçamento usa 600 BTUs por m² (800 com sol da tarde), mais 600 por pessoa a partir da segunda e 600 por eletrônico ligado."],
  ["Quanto tempo leva uma instalação?", "De 2 a 4 horas por aparelho na instalação padrão. Com tubulação longa ou condensadora em local de difícil acesso, pode levar mais."],
  ["Precisa quebrar parede?", "Só um furo de cerca de 6 cm para passar a tubulação. A tubulação embutida é feita durante obras, antes do reboco."],
  ["De quanto em quanto tempo devo limpar o ar?", "Em casa, a cada 6 meses. Em comércios com uso diário, a cada 3 meses."],
  ["Vocês vendem o aparelho?", "Não vendemos, mas indicamos modelos e lojas da região para o seu ambiente. Escolha \"Quero indicação de modelo\" no orçamento."],
  ["Quais formas de pagamento?", "Pix, dinheiro ou cartão de crédito em até 3 vezes."]
];

const $ = id => document.getElementById(id);
const brl = v => "R$ " + v.toLocaleString("pt-BR");
const milhar = v => v.toLocaleString("pt-BR");
const foto = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const limites = { pessoas: [1, 10], eletronicos: [0, 6], quantidade: [1, 10] };

const estado = {
  servico: "instalacao",
  sol: "sombra",
  aparelho: "tenho",
  defeitos: new Set(),
  dia: "qualquer",
  faixa: "qualquer",
  pessoas: 2,
  eletronicos: 1,
  quantidade: 1
};

function opcoes(id, lista, chave, multipla) {
  const el = $(id);
  el.innerHTML = lista.map(item => {
    const valor = typeof item === "string" ? item : item.id;
    const nome = typeof item === "string" ? item : item.nome;
    return `<button type="button" data-v="${valor}" aria-pressed="false">${nome}</button>`;
  }).join("");
  el.querySelectorAll("button").forEach(b => b.onclick = () => {
    if (multipla) {
      estado[chave].has(b.dataset.v) ? estado[chave].delete(b.dataset.v) : estado[chave].add(b.dataset.v);
    } else {
      estado[chave] = b.dataset.v;
    }
    atualizar();
  });
}

function marcar(id, ativo) {
  $(id).querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", ativo(b.dataset.v)));
}

function calcularBtu() {
  const area = Number($("area").value);
  const fator = SOL.find(s => s.id === estado.sol).fator;
  const bruto = area * fator + 600 * (estado.pessoas - 1) + 600 * estado.eletronicos;
  const tamanho = TAMANHOS_BTU.find(t => t >= bruto) || null;
  return { area, fator, bruto, tamanho };
}

function precoInstalacao(btu) {
  if (btu <= 12000) return 450;
  if (btu <= 18000) return 550;
  if (btu <= 24000) return 650;
  return 850;
}

function orcamento() {
  const q = estado.quantidade;
  const itens = [];
  let total = 0;
  let btu = null;

  if (estado.servico === "instalacao") {
    btu = calcularBtu();
    if (btu.tamanho) {
      const valor = precoInstalacao(btu.tamanho);
      itens.push([`Instalação ${milhar(btu.tamanho)} BTUs${q > 1 ? ` × ${q}` : ""}`, valor * q]);
      total += valor * q;
    }
    const extra = Number($("tubo").value) - 3;
    if (extra > 0 && btu.tamanho) {
      itens.push([`Tubulação extra ${extra} m${q > 1 ? ` × ${q}` : ""}`, extra * METRO_EXTRA * q]);
      total += extra * METRO_EXTRA * q;
    }
  }
  if (estado.servico === "limpeza") {
    itens.push(["Limpeza do 1º aparelho", 180]);
    total += 180;
    if (q > 1) {
      itens.push([`Limpeza de mais ${q - 1}`, 150 * (q - 1)]);
      total += 150 * (q - 1);
    }
  }
  if (estado.servico === "manutencao") {
    itens.push([`Manutenção preventiva${q > 1 ? ` × ${q}` : ""}`, 150 * q]);
    total += 150 * q;
  }
  if (estado.servico === "conserto") {
    itens.push(["Visita técnica e diagnóstico", 90]);
    total += 90;
  }
  if (estado.servico === "desinstalacao") {
    itens.push([`Desinstalação${q > 1 ? ` × ${q}` : ""}`, 200 * q]);
    total += 200 * q;
  }
  return { itens, total, btu };
}

function atualizar() {
  const instalacao = estado.servico === "instalacao";
  const conserto = estado.servico === "conserto";

  marcar("op-servico", v => v === estado.servico);
  marcar("op-sol", v => v === estado.sol);
  marcar("op-aparelho", v => v === estado.aparelho);
  marcar("op-defeito", v => estado.defeitos.has(v));
  renderFaixas();

  $("bloco-btu").hidden = !instalacao;
  $("bloco-defeito").hidden = !conserto;
  $("area-out").textContent = `${$("area").value} m²`;
  const tubo = Number($("tubo").value);
  $("tubo-out").textContent = tubo <= 3 ? "até 3 m" : `${tubo} m`;

  document.querySelectorAll(".contador").forEach(c => {
    const campo = c.dataset.campo, [min, max] = limites[campo];
    c.querySelector("output").textContent = estado[campo];
    c.querySelector('[data-d="-1"]').disabled = estado[campo] <= min;
    c.querySelector('[data-d="1"]').disabled = estado[campo] >= max;
  });

  const { itens, total, btu } = orcamento();
  $("p-servico").textContent = SERVICOS.find(s => s.id === estado.servico).nome;
  $("p-btu-bloco").hidden = !instalacao;
  if (instalacao) {
    $("p-btu").textContent = btu.tamanho ? milhar(btu.tamanho) : "36.000+";
    $("p-btu-conta").textContent = btu.tamanho
      ? `${btu.area} m² × ${btu.fator} + pessoas e eletrônicos = ${milhar(btu.bruto)} BTUs`
      : "Ambiente grande: indicamos visita técnica para dividir em mais de um aparelho.";
  }
  $("p-itens").innerHTML = itens.map(([nome, valor]) => `<li><span>${nome}</span><span>${brl(valor)}</span></li>`).join("");
  $("p-total").textContent = total ? brl(total) : "Sob visita";
  $("p-nota").textContent = conserto
    ? "O valor da visita é abatido se você aprovar o conserto."
    : "Valor confirmado na visita ou por foto do local.";

  const nome = $("nome").value.trim(), cidade = $("cidade").value;
  $("enviar").disabled = !(nome && cidade);
  $("p-aviso").textContent = !cidade ? "Escolha a cidade para enviar." : !nome ? "Falta só o seu nome." : "Tudo certo. A resposta chega pelo WhatsApp.";
}

function mensagem() {
  const { itens, total, btu } = orcamento();
  const servico = SERVICOS.find(s => s.id === estado.servico).nome;
  const linhas = [`Olá! Quero um orçamento na ${CONFIG.nome}:`, ""];
  linhas.push(`Serviço: ${servico}${estado.quantidade > 1 ? ` (${estado.quantidade} aparelhos)` : ""}`);
  if (estado.servico === "instalacao") {
    const sol = SOL.find(s => s.id === estado.sol).nome.toLowerCase();
    const pessoas = `${estado.pessoas} ${estado.pessoas === 1 ? "pessoa" : "pessoas"}`;
    const eletronicos = `${estado.eletronicos} ${estado.eletronicos === 1 ? "eletrônico" : "eletrônicos"}`;
    linhas.push(`Aparelho recomendado: ${btu.tamanho ? milhar(btu.tamanho) + " BTUs" : "acima de 36.000 BTUs"} (${btu.area} m², ${sol}, ${pessoas}, ${eletronicos})`);
    linhas.push(`Distância entre as unidades: ${Number($("tubo").value) <= 3 ? "até 3 m" : $("tubo").value + " m"}`);
    linhas.push(estado.aparelho === "tenho" ? "Já tenho o aparelho" : "Quero indicação de modelo");
  }
  if (estado.servico === "conserto" && estado.defeitos.size) {
    linhas.push(`Problema: ${[...estado.defeitos].join(", ").toLowerCase()}`);
  }
  const bairro = $("bairro").value.trim();
  linhas.push(`Local: ${$("cidade").value}${bairro ? ", bairro " + bairro : ""}`);
  linhas.push(`Dia: ${estado.dia === "qualquer" ? "qualquer dia disponível" : textoDia(estado.dia)}`);
  linhas.push(`Horário: ${textoFaixa()}`);
  if (total) linhas.push(`Estimativa do site: ${brl(total)}`);
  linhas.push(`Nome: ${$("nome").value.trim()}`);
  return linhas.join("\n");
}

const isoDia = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dataDe = iso => { const [a, m, d] = iso.split("-").map(Number); return new Date(a, m - 1, d); };
const abertoNo = d => !!HORARIO[d.getDay()] && !FERIADOS.includes(isoDia(d));
const textoDia = iso => { const d = dataDe(iso); return `${DIAS_LONGO[d.getDay()]}, ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`; };

function proximosDias() {
  const dias = [], hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  for (let i = 1; i <= 14; i++) {
    const d = new Date(hoje);
    d.setDate(hoje.getDate() + i);
    dias.push(d);
  }
  return dias;
}

function faixasDoDia() {
  if (estado.dia === "qualquer") return FAIXAS;
  const [abre, fecha] = HORARIO[dataDe(estado.dia).getDay()];
  return FAIXAS.filter(f => f.id === "qualquer" || (f.de >= abre && f.ate <= fecha));
}

function textoFaixa() {
  const f = FAIXAS.find(x => x.id === estado.faixa);
  return f.id === "qualquer" ? "qualquer horário" : `${f.nome.toLowerCase()} (${f.de}h às ${f.ate}h)`;
}

function renderDias() {
  const el = $("op-dia");
  el.innerHTML = '<button type="button" class="qualquer" data-v="qualquer">Qualquer dia disponível</button>' +
    proximosDias().map(d => {
      const aberto = abertoNo(d), iso = isoDia(d);
      const legenda = aberto ? (d.getDay() === 6 ? "só manhã" : MESES[d.getMonth()]) : "fechado";
      return `<button type="button" data-v="${iso}" ${aberto ? "" : "disabled"} aria-label="${DIAS_LONGO[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}${aberto ? "" : ", fechado"}">${DIAS_SEM[d.getDay()]}<strong>${d.getDate()}</strong><small>${legenda}</small></button>`;
    }).join("");
  el.querySelectorAll("button:not(:disabled)").forEach(b => b.onclick = () => {
    estado.dia = b.dataset.v;
    if (!faixasDoDia().some(f => f.id === estado.faixa)) estado.faixa = "qualquer";
    atualizar();
  });
}

function renderFaixas() {
  $("op-dia").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === estado.dia));
  $("op-faixa").innerHTML = faixasDoDia().map(f =>
    `<button type="button" data-v="${f.id}" aria-pressed="${f.id === estado.faixa}">${f.nome}${f.de ? `<small>${f.de}h às ${f.ate}h</small>` : ""}</button>`).join("");
  $("op-faixa").querySelectorAll("button").forEach(b => b.onclick = () => { estado.faixa = b.dataset.v; atualizar(); });
}

function renderTabela() {
  $("linhas-servicos").innerHTML = TABELA.map(t => `
    <div class="linha" role="row">
      <span class="nome" role="cell">${t.servico}</span>
      <span class="inclui" role="cell">${t.inclui}</span>
      <span class="preco" role="cell">${brl(t.preco)}${t.unidade ? `<small>${t.unidade}</small>` : ""}</span>
    </div>`).join("");
}

function renderFormulario() {
  opcoes("op-servico", SERVICOS, "servico");
  opcoes("op-sol", SOL, "sol");
  opcoes("op-aparelho", APARELHO, "aparelho");
  opcoes("op-defeito", DEFEITOS, "defeitos", true);
  renderDias();
  $("cidade").innerHTML = '<option value="">Escolha a cidade</option>' + CIDADES.map(c => `<option>${c}</option>`).join("");
  document.querySelectorAll(".contador button").forEach(b => b.onclick = () => {
    const campo = b.closest(".contador").dataset.campo, [min, max] = limites[campo];
    estado[campo] = Math.min(max, Math.max(min, estado[campo] + Number(b.dataset.d)));
    atualizar();
  });
  ["area", "tubo", "nome", "bairro", "cidade"].forEach(id => $(id).addEventListener("input", atualizar));
  $("form-orc").addEventListener("submit", e => e.preventDefault());
  $("enviar").onclick = () => {
    const texto = mensagem();
    if (CONFIG.whatsapp) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
      return;
    }
    $("conf-msg").textContent = texto;
    $("conf-abrir").href = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    $("dlg-confirma").showModal();
  };
}

let filtroAtual = "Todas", visiveis = [], atual = 0;

function renderGaleria() {
  const cats = ["Todas", ...new Set(GALERIA.map(g => g.cat))];
  $("filtros").innerHTML = cats.map(c => `<button type="button" data-f="${c}" aria-pressed="${c === filtroAtual}">${c}</button>`).join("");
  $("filtros").querySelectorAll("button").forEach(b => b.onclick = () => {
    filtroAtual = b.dataset.f;
    $("filtros").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === filtroAtual));
    filtrar();
  });
  $("galeria").innerHTML = GALERIA.map((g, i) => `
    <button type="button" data-i="${i}" data-cat="${g.cat}" aria-label="Ampliar: ${g.alt}">
      <img src="${foto(g.id, 600)}" srcset="${foto(g.id, 400)} 400w, ${foto(g.id, 700)} 700w" sizes="(min-width:720px) 33vw, 50vw" alt="${g.alt}" loading="lazy">
      <span>${g.cat}</span>
    </button>`).join("");
  $("galeria").querySelectorAll("button").forEach(b => b.onclick = () => abrir(Number(b.dataset.i)));
  filtrar();
}

function filtrar() {
  visiveis = [];
  $("galeria").querySelectorAll("button").forEach(b => {
    const ok = filtroAtual === "Todas" || b.dataset.cat === filtroAtual;
    b.hidden = !ok;
    if (ok) visiveis.push(Number(b.dataset.i));
  });
}

function mostrar() {
  const g = GALERIA[visiveis[atual]];
  $("lb-img").src = foto(g.id, 1200);
  $("lb-img").alt = g.alt;
  $("lb-legenda").textContent = `${g.cat}: ${g.alt}`;
}

function abrir(i) {
  atual = visiveis.indexOf(i);
  mostrar();
  $("lightbox").showModal();
}

$("lb-ant").onclick = () => { atual = (atual - 1 + visiveis.length) % visiveis.length; mostrar(); };
$("lb-prox").onclick = () => { atual = (atual + 1) % visiveis.length; mostrar(); };
$("lightbox").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") $("lb-ant").click();
  if (e.key === "ArrowRight") $("lb-prox").click();
});
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => {
  if (e.target === d || e.target.closest("[data-fechar]")) d.close();
}));

function renderAtendimento() {
  $("lista-cidades").innerHTML = CIDADES.map(c => `<li>${c}</li>`).join("");
  $("faq").innerHTML = FAQ.map(([p, r]) => `<details><summary>${p}</summary><p>${r}</p></details>`).join("");
}

function esfriar() {
  const el = $("temp");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = 23; return; }
  let t = 38;
  setTimeout(function passo() {
    el.textContent = --t;
    if (t > 23) setTimeout(passo, 70 + (38 - t) * 6);
  }, 500);
}

renderTabela();
renderFormulario();
renderGaleria();
renderAtendimento();
atualizar();
esfriar();
