// Mantém o item ativo ao seguir um atalho ou voltar pelo navegador.
const atalhos = document.querySelectorAll(".sidebar-nav a");
function atualizarMenu() {
  const destino = window.location.hash || "#inicio";
  for (const link of atalhos) {
    const ativo = link.hash === destino;
    link.classList.toggle("active", ativo);
    if (ativo) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", atualizarMenu);
atualizarMenu();
