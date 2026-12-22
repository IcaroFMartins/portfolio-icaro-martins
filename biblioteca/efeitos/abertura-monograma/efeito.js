/* Tela de Abertura IFM — autoria: Ícaro Ferreira Martins
 * Item gratuito vinculado a biblioteca/licencas/LICENCA-GRATUITA-IFM.md (rascunho a aprovar).
 */
export function iniciarAberturaMonograma(container, opcoes = {}) {
  const duracaoMs = opcoes.duracaoMs || 1100;
  const overlay = container.querySelector("[data-loader-overlay]");
  const barra = container.querySelector("[data-loader-bar]");
  const percentual = container.querySelector("[data-loader-pct]");
  const pular = container.querySelector("[data-loader-skip]");
  const mediaReduzida = window.matchMedia("(prefers-reduced-motion: reduce)");

  let rafId = null;

  function concluir() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (barra) barra.style.width = "100%";
    if (percentual) percentual.textContent = "100%";
    if (overlay) {
      overlay.classList.add("is-done");
      overlay.setAttribute("aria-hidden", "true");
    }
  }

  function executar() {
    if (!overlay) return;
    if (rafId) cancelAnimationFrame(rafId);

    const reduzido =
      mediaReduzida.matches || document.documentElement.dataset.reducedMotion === "true";

    overlay.classList.remove("is-done");
    overlay.removeAttribute("aria-hidden");

    if (reduzido) {
      if (barra) barra.style.width = "100%";
      if (percentual) percentual.textContent = "100%";
      setTimeout(concluir, 220);
      return;
    }

    const inicio = performance.now();
    function passo(agora) {
      const t = Math.min(1, (agora - inicio) / duracaoMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      if (barra) barra.style.width = pct + "%";
      if (percentual) percentual.textContent = pct + "%";
      if (t < 1) {
        rafId = requestAnimationFrame(passo);
      } else {
        setTimeout(concluir, 120);
      }
    }
    rafId = requestAnimationFrame(passo);
  }

  if (pular) {
    pular.addEventListener("click", concluir);
  }

  executar();

  return {
    repetir: executar,
    concluir,
  };
}
