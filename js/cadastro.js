export const colunas = ["cnes","nome","distrito","bairro","endereco","avaliadas","doses_d3","latitude","longitude"];

export function lerCSV(texto) {
  texto = texto.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const sep = texto.split("\n", 1)[0].includes(";") ? ";" : ",";
  const linhas = [];
  let linha = [], valor = "", aspas = false, fechado = false;
  for (let i = 0; i <= texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === undefined) throw new Error("Campo com aspas sem fechamento.");
      if (c !== '"') valor += c;
      else if (texto[i+1] === '"') { valor += '"'; i++; }
      else { aspas = false; fechado = true; }
    } else if (c === sep || c === "\n" || c === undefined) {
      linha.push(valor.trim());
      valor = ""; fechado = false;
      if (c !== sep) {
        if (linha.some(Boolean)) linhas.push(linha);
        linha = [];
      }
    } else if (c === '"' && !valor && !fechado) {
      aspas = true;
    } else {
      if (fechado || c === '"') throw new Error("Aspas inválidas no CSV.");
      valor += c;
    }
  }
  const cab = (linhas.shift() || []).map(c => c.toLowerCase());
  if (new Set(cab).size !== cab.length || !colunas.slice(0,7).every(c => cab.includes(c))) {
    throw new Error("Cabeçalho inválido. Use o modelo CSV.");
  }
  if (!linhas.length) throw new Error("A planilha está vazia.");
  return linhas.map((r,i) => {
    if (r.length !== cab.length) throw new Error("Confira as colunas do registro " + (i+1));
    return Object.fromEntries(cab.map((c,j) => [c,r[j]]));
  });
}

export function preparar(linhas, base, preservarPosicao = false) {
  const vistos = new Set();
  return linhas.map((linha, i) => {
    const d = Object.fromEntries(colunas.map(c => [c, String(linha[c] ?? "").trim()]));
    const erro = msg => { throw new Error("Registro " + (i+1) + " (" + d.cnes + "): " + msg); };
    if (!/^\d{7}$/.test(d.cnes) || vistos.has(d.cnes)) erro("CNES inválido ou repetido.");
    vistos.add(d.cnes);
    for (const c of ["nome","distrito","bairro","endereco"]) {
      if (!d[c] || d[c].length > 500) erro("Confira o campo " + c);
    }
    for (const c of ["avaliadas","doses_d3"]) {
      if (!/^\d+$/.test(d[c]) || !Number.isSafeInteger(Number(d[c]))) erro("Confira " + c);
      d[c] = Number(d[c]);
    }
    if (d.doses_d3 > d.avaliadas) erro("Doses D3 supera o total avaliado.");
    if (Boolean(d.latitude) !== Boolean(d.longitude)) erro("Informe ambas as coordenadas.");
    const anterior = base.get(d.cnes);
    for (const [c,limite] of [["latitude",90],["longitude",180]]) {
      if (!d[c]) {
        d[c] = preservarPosicao && anterior?.endereco === d.endereco && anterior.bairro === d.bairro
          ? anterior[c] : null;
      } else {
        if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(d[c])) erro("Confira " + c);
        d[c] = Number(d[c].replace(",", "."));
        if (Math.abs(d[c]) > limite) erro("Confira " + c);
      }
    }
    const { cnes, ...dados } = d;
    return { cnes, dados, versao: anterior?.versao ?? 0 };
  });
}
