/* Menu Camaleão — autoria: Ícaro Ferreira Martins
 * Item gratuito vinculado a biblioteca/licencas/LICENCA-GRATUITA-IFM.md (rascunho a aprovar).
 */
export function iniciarMenuCamaleao(shell) {
  const botao = shell.querySelector("[data-morph-trigger]");
  const painel = shell.querySelector("[data-morph-panel]");
  const links = Array.from(shell.querySelectorAll("a"));

  function definirAberto(aberto, devolverFoco = false) {
    shell.classList.toggle("is-open", aberto);
    if (botao) {
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
      botao.textContent = aberto ? "Fechar" : "Abrir menu";
    }
    if (painel) {
      painel.inert = !aberto;
    }
    if (aberto && links[0]) {
      links[0].focus();
    } else if (!aberto && devolverFoco && botao) {
      botao.focus();
    }
  }

  if (painel) {
    painel.inert = true;
  }

  if (botao) {
    botao.addEventListener("click", () => {
      definirAberto(!shell.classList.contains("is-open"));
    });
  }

  shell.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && shell.classList.contains("is-open")) {
      definirAberto(false, true);
    }
  });

  links.forEach((link) => {
    link.addEventListener("click", () => definirAberto(false));
  });

  return {
    abrir: () => definirAberto(true),
    fechar: () => definirAberto(false),
  };
}
