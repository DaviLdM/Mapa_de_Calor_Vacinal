import { firebaseConfig } from "./firebase.js";

let conexao;
async function conectar() {
  if (!firebaseConfig.projectId || !firebaseConfig.apiKey || !firebaseConfig.appId) {
    throw new Error("Configure o aplicativo Web em js/firebase.js para conectar o Firestore.");
  }
  const [app, sdk] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js"),
  ]);
  const db = sdk.getFirestore(app.initializeApp(firebaseConfig));
  return { sdk, db };
}

export async function listar() {
  const { sdk, db } = await (conexao ??= conectar());
  const dados = await sdk.getDocsFromServer(sdk.collection(db, "ubs"));
  return new Map(dados.docs.map(d => [d.id, d.data()]));
}

// A transação compara a versão mostrada na prévia com a versão do banco.
export async function gravar(plano) {
  const { sdk, db } = await (conexao ??= conectar());
  await sdk.runTransaction(db, async tx => {
    const refs = plano.map(p => sdk.doc(db, "ubs", p.cnes));
    const snapshots = await Promise.all(refs.map(ref => tx.get(ref)));
    snapshots.forEach((s, i) => {
      const atual = s.exists() ? s.data().versao : 0;
      if (atual !== plano[i].versao) {
        throw new Error("A UBS " + s.id + " mudou. Recarregue a página e revise novamente.");
      }
    });
    plano.forEach((p, i) => tx.set(refs[i], { ...p.dados, versao: p.versao + 1 }));
  });
}

export function mensagemErro(e) {
  return e.code === "permission-denied"
    ? "Acesso negado. Confira se publicou firestore.rules no projeto configurado."
    : e.message;
}
