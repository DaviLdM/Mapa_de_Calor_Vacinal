import { listar, gravar, mensagemErro } from "./ubs.js";
import { lerCSV, preparar } from "./cadastro.js";

const el = id => document.getElementById(id);
const form = el("formulario");
const escolha = el("escolha");
let base, plano, pedido = 0;
function status(s) { el("status").textContent = s; }
function invalidar() {
  pedido++;
  plano = null;
  el("previa").hidden = true;
}
function selecionar() {
  invalidar();
  form.reset();
  const u = base.get(escolha.value);
  form.elements.cnes.readOnly = Boolean(u);
  if (u) {
    form.elements.cnes.value = escolha.value;
    for (const [k,v] of Object.entries(u)) {
      if (form.elements[k]) form.elements[k].value = v ?? "";
    }
  }
  status("");
}
async function carregar() {
  base = await listar();
  escolha.replaceChildren(new Option("Adicionar UBS",""));
  for (const [id,u] of [...base].sort((a,b) => a[1].nome.localeCompare(b[1].nome,"pt-BR"))) {
    escolha.add(new Option(u.nome + " · " + id,id));
  }
  selecionar();
}
function bloquear(valor) {
  for (const controle of document.querySelectorAll("button,input,select")) controle.disabled = valor;
}
function mostrar(linhas, manter) {
  plano = preparar(linhas,base,manter);
  const lista = el("resumo");
  lista.replaceChildren();
  for (const p of plano) {
    const d = p.dados;
    const item = document.createElement("li");
    item.textContent = (p.versao ? "Atualizar " : "Cadastrar ") + d.nome + " · " + p.cnes
      + " · " + d.endereco + " · " + d.avaliadas + " avaliadas · " + d.doses_d3
      + " doses D3 · " + (d.latitude === null ? "posição pendente" : [d.latitude,d.longitude].join(", "));
    lista.append(item);
  }
  el("previa").hidden = false;
  status(plano.length + " unidade(s) para conferir.");
  el("previa").scrollIntoView({block:"nearest"});
}
escolha.onchange = selecionar;
form.oninput = ev => {
  invalidar();
  if (["endereco","bairro"].includes(ev.target.name) && escolha.value) {
    form.elements.latitude.value = "";
    form.elements.longitude.value = "";
    status("Confira as coordenadas do novo endereço ou deixe a posição pendente.");
  }
};
form.onsubmit = ev => {
  ev.preventDefault();
  invalidar();
  try {
    const d = Object.fromEntries(new FormData(form));
    if (!escolha.value && base.has(d.cnes)) throw new Error("Este CNES já existe. Selecione a UBS para editar.");
    mostrar([d],false);
  } catch(e) { status(mensagemErro(e)); }
};
el("arquivo").onchange = invalidar;
async function importar(inicial) {
  invalidar();
  const atual = pedido;
  try {
    let texto;
    if (inicial) {
      const r = await fetch("../js/dados/unidades-iniciais.csv");
      if (!r.ok) throw new Error("Não foi possível abrir o relatório inicial.");
      texto = await r.text();
    } else {
      const f = el("arquivo").files[0];
      if (!f) throw new Error("Selecione um CSV em UTF-8.");
      texto = await f.text();
    }
    if (atual !== pedido) return;
    let linhas = lerCSV(texto);
    if (inicial) linhas = linhas.filter(l => !base.has(l.cnes));
    if (!linhas.length) return status("As UBS do relatório inicial já estão cadastradas.");
    mostrar(linhas,true);
  } catch(e) { if (atual === pedido) status(mensagemErro(e)); }
}
el("importar").onclick = () => importar(false);
el("inicial").onclick = () => importar(true);
el("salvar").onclick = async () => {
  if (!plano) return;
  bloquear(true);
  let salvo = false;
  try {
    await gravar(plano);
    salvo = true;
    invalidar();
    await carregar();
    status("Alterações salvas. Abra o mapa para consultar as unidades.");
  } catch(e) {
    status((salvo ? "Dados salvos. Recarregue para atualizar a lista. " : "") + mensagemErro(e));
  } finally { bloquear(false); }
};
bloquear(true);
try {
  await carregar();
  bloquear(false);
} catch(e) { status(mensagemErro(e)); }
