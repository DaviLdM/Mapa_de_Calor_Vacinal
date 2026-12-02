import { listar, mensagemErro } from "./ubs.js";
const map = L.map("map", { minZoom: 8, maxZoom: 19 }),
  panel = document.querySelector("#detail"),
  select = document.querySelector("#unit");
L.geoJSON(city, {
  interactive: false,
  style: {
    color: "#829d91",
    weight: 1.5,
    fillColor: "#e1eae3",
    fillOpacity: 0.48,
  },
}).addTo(map);
L.geoJSON(districts, {
  style: {
    color: "#96ada1",
    weight: 1,
    fillColor: "#d3dfd8",
    fillOpacity: 0.28,
  },
  onEachFeature: (f, l) => l.bindTooltip(f.properties.name),
}).addTo(map);

map.createPane("roadsPane").style.zIndex = 410;
map.createPane("unitsPane").style.zIndex = 450;
const roads = L.layerGroup().addTo(map);
const roadEntries = roadData
  .filter((r) => r[2].length >= 2)
  .map(([name, major, coords]) => ({
    name,
    major,
    coords,
    bounds: L.latLngBounds(coords),
  }));
// No zoom geral, desenhamos só vias principais. Ao aproximar, entram as ruas da área visível.
function drawRoads() {
  if (!map.hasLayer(roads)) return;
  roads.clearLayers();
  const z = map.getZoom(),
    bounds = map.getBounds().pad(0.12);
  for (const road of roadEntries) {
    if ((!road.major && z < 14) || !bounds.intersects(road.bounds)) continue;
    const line = L.polyline(road.coords, {
      pane: "roadsPane",
      weight: road.major ? 1.8 : 1,
      color: road.major ? "#aca381" : "#b6c2bd",
      interactive: !!road.name,
    }).addTo(roads);
    if (road.name) {
      const label = document.createElement("span");
      label.textContent = road.name;
      line.bindTooltip(label, { sticky: true });
    }
  }
}
map.on("moveend", drawRoads);
map.on("overlayadd", drawRoads);
L.control
  .layers({}, { "Ruas (offline)": roads }, { collapsed: false })
  .addTo(map);
map.attributionControl.addAttribution(
  "Vias © OpenStreetMap contributors (ODbL)",
);
// Faixas de pendências por UBS. Cinza indica que nenhuma criança foi avaliada.
const scale = [
  ["#849196", "Sem avaliadas"],
  ["#ffdddd", "0"],
  ["#ffa5a5", "1–5"],
  ["#f46565", "6–10"],
  ["#d22e2e", "11–20"],
  ["#8a1010", "21 ou mais"],
];
for (const [color, label] of scale) {
  const e = document.createElement("span"),
    i = document.createElement("i");
  i.style.background = color;
  e.append(i, label);
  document.getElementById("legend").append(e);
}
const markers = new Map();
let unidades = new Map();
let inicial = panel.innerHTML;
const cidade = L.geoJSON(city).getBounds();

function exibir(id) {
  const u = unidades.get(id);
  select.value = id;
  panel.replaceChildren();
  for (const [tag, valor, classe] of [
    ["h2", u.nome],
    ["p", "Distrito " + u.distrito + " · Bairro/localidade no relatório: " + u.bairro],
    ["div", u.avaliadas ? u.avaliadas - u.doses_d3 : "—", "number"],
    ["p", u.avaliadas ? "crianças sem D3 registrada" : "Nenhuma criança avaliada"],
    ["p", u.avaliadas + " avaliadas · " + u.doses_d3 + " doses D3"],
    ["p", "Endereço cadastrado: " + u.endereco],
  ]) {
    const e = document.createElement(tag);
    e.textContent = valor;
    if (classe) e.className = classe;
    panel.append(e);
  }
  const aviso = document.createElement("p");
  const link = document.createElement("a");
  link.href = "https://estabelecimentos.datasus.gov.br/pages/estabelecimentos/consulta.jsp";
  link.textContent = "Consultar o endereço no CNES";
  link.target = "_blank";
  link.rel = "noopener";
  if (!markers.has(id)) aviso.append("Coordenadas pendentes. ");
  aviso.append(link);
  panel.append(aviso);
}

function enquadrar() {
  const pontos = [...markers.values()].map(m => m.getLatLng());
  map.fitBounds(pontos.length ? L.latLngBounds(pontos).pad(0.08) : cidade, {maxZoom: 16});
}

select.onchange = () => {
  if (!select.value) return reset();
  const m = markers.get(select.value);
  exibir(select.value);
  if (m) {
    map.setView(m.getLatLng(), 16);
    m.bringToFront().openTooltip();
  } else enquadrar();
};
function reset() {
  select.value = "";
  panel.innerHTML = inicial;
  for (const m of markers.values()) m.closeTooltip();
  enquadrar();
}
document.querySelector("#reset").onclick = reset;
map.fitBounds(cidade);

try {
  unidades = await listar();
  let avaliadas = 0, doses = 0;
  for (const [id,u] of [...unidades].sort((a,b) => a[1].nome.localeCompare(b[1].nome,"pt-BR"))) {
    avaliadas += u.avaliadas;
    doses += u.doses_d3;
    select.add(new Option(u.nome, id));
    if (!Number.isFinite(u.latitude) || !Number.isFinite(u.longitude)) continue;
    const n = u.avaliadas - u.doses_d3;
    const faixa = !u.avaliadas ? 0 : n === 0 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : n <= 20 ? 4 : 5;
    const nome = document.createElement("span");
    nome.textContent = u.nome;
    const m = L.circleMarker([u.latitude,u.longitude], {
      pane:"unitsPane", radius:7, weight:1.6, color:"#34453d",
      fillColor:scale[faixa][0], fillOpacity:0.95,
    }).addTo(map).bindTooltip(nome).on("click", () => exibir(id));
    markers.set(id,m);
  }
  const totais = [unidades.size, avaliadas, doses];
  document.querySelectorAll(".totais dd").forEach((el,i) => el.textContent = totais[i].toLocaleString("pt-BR"));
  panel.querySelector(".number").textContent = (avaliadas-doses).toLocaleString("pt-BR");
  inicial = panel.innerHTML;
  document.querySelector("#precision").textContent = unidades.size
    ? markers.size + " UBS com coordenadas cadastradas."
    : "A base está vazia. Abra Gerenciar UBS para importar o relatório inicial.";
  enquadrar();
} catch (e) {
  document.querySelector("#precision").textContent = mensagemErro(e);
}
const filtroFaixa = document.getElementById("filtro-faixa");
const campoQuantidade = document.getElementById("campo-quantidade");
const filtroQuantidade = document.getElementById("filtro-quantidade");
const resultadoFiltro = document.getElementById("resultado-filtro");

const intervalos = {
  "0": [0, 0],
  "1-5": [1, 5],
  "6-10": [6, 10],
  "11-20": [11, 20],
  "21+": [21, Infinity],
};

function aplicarFiltro() {
  const faixa = filtroFaixa.value;
  const exata = faixa === "exata";
  campoQuantidade.hidden = !exata;

  const quantidade = filtroQuantidade.valueAsNumber;
  const quantidadeValida = Number.isInteger(quantidade) && quantidade >= 0;

  const selecionada = select.value;
  const opcoes = [new Option("Selecione uma unidade", "")];
  let selecionadaVisivel = false;
  let pontosVisiveis = 0;

  // Percorre a lista já ordenada pelo nome da UBS.
  const ordenadas = [...unidades].sort((a, b) =>
    a[1].nome.localeCompare(b[1].nome, "pt-BR")
  );

  for (const [id, u] of ordenadas) {
    const semD3 = u.avaliadas - u.doses_d3;
    let mostrar;

    if (faixa === "todas") {
      mostrar = true;
    } else if (faixa === "sem-avaliadas") {
      mostrar = u.avaliadas === 0;
    } else if (exata) {
      mostrar = u.avaliadas > 0 && quantidadeValida && semD3 === quantidade;
    } else {
      const [minimo, maximo] = intervalos[faixa];
      mostrar = u.avaliadas > 0 && semD3 >= minimo && semD3 <= maximo;
    }

    const marcador = markers.get(id);

    if (mostrar) {
      opcoes.push(new Option(u.nome, id));
      if (id === selecionada) selecionadaVisivel = true;
      if (marcador) {
        marcador.addTo(map);
        pontosVisiveis++;
      }
    } else if (marcador) {
      marcador.remove();
    }
  }

  select.replaceChildren(...opcoes);
  if (selecionadaVisivel) {
    select.value = selecionada;
  } else {
    panel.innerHTML = inicial;
  }

  const total = opcoes.length - 1;
  if (exata && !quantidadeValida) {
    resultadoFiltro.textContent = "Digite uma quantidade inteira a partir de zero.";
  } else if (total === 0) {
    resultadoFiltro.textContent = "Nenhuma UBS corresponde ao filtro.";
  } else {
    resultadoFiltro.textContent =
      `UBS encontradas: ${total}`;
  }
}

filtroFaixa.addEventListener("change", () => {
  aplicarFiltro();
  if (filtroFaixa.value === "exata") filtroQuantidade.focus();
});

filtroQuantidade.addEventListener("input", aplicarFiltro);

// O botão existente também passa a limpar o filtro.
document.getElementById("reset").onclick = () => {
  filtroFaixa.value = "todas";
  filtroQuantidade.value = "";
  aplicarFiltro();
  reset();
};