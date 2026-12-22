/* Rodapé de Caracteres — autoria: Ícaro Ferreira Martins
 * Item gratuito vinculado a biblioteca/licencas/LICENCA-GRATUITA-IFM.md (rascunho a aprovar).
 */
export function iniciarRodapeCaracteres(preEl, opcoes = {}) {
  const colunas = opcoes.colunas || 54;
  const linhas = opcoes.linhas || 5;
  const caracteres = opcoes.caracteres || [" ", "·", ":", "-", "=", "+", "*", "#"];
  const intervaloMs = opcoes.intervaloMs || 140;
  const mediaReduzida = window.matchMedia("(prefers-reduced-motion: reduce)");

  let focoX = 0.5;
  let focoY = 0.5;
  let fase = 0;
  let pausadoManual = false;
  let timer = null;

  function reduzido() {
    return (
      pausadoManual ||
      mediaReduzida.matches ||
      document.documentElement.dataset.reducedMotion === "true"
    );
  }

  function desenhar() {
    let saida = "";
    for (let y = 0; y < linhas; y++) {
      let linha = "";
      const ny = linhas > 1 ? y / (linhas - 1) : 0.5;
      for (let x = 0; x < colunas; x++) {
        const nx = colunas > 1 ? x / (colunas - 1) : 0.5;
        const dx = nx - focoX;
        const dy = (ny - focoY) * 0.65;
        const dist = Math.hypot(dx, dy);
        const onda = Math.sin(x * 0.28 + fase + y * 0.85) * 0.5 + 0.5;
        const influencia = Math.max(0, 1 - dist * 2.1);
        const nivel = reduzido() ? influencia * 0.7 + 0.15 : onda * 0.45 + influencia * 0.55;
        const indice = Math.min(
          caracteres.length - 1,
          Math.max(0, Math.floor(nivel * caracteres.length))
        );
        linha += caracteres[indice];
      }
      saida += linha + (y < linhas - 1 ? "\n" : "");
    }
    preEl.textContent = saida;
  }

  function atualizarTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    desenhar();
    if (!reduzido()) {
      timer = setInterval(() => {
        fase += 0.24;
        desenhar();
      }, intervaloMs);
    }
  }

  preEl.addEventListener("pointermove", (ev) => {
    const r = preEl.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      focoX = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      focoY = Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height));
      desenhar();
    }
  });

  window.addEventListener("ifm:motionchange", atualizarTimer);
  if (typeof mediaReduzida.addEventListener === "function") {
    mediaReduzida.addEventListener("change", atualizarTimer);
  }

  atualizarTimer();

  return {
    alternarPausa() {
      pausadoManual = !pausadoManual;
      atualizarTimer();
      return pausadoManual;
    },
    destruir() {
      if (timer) clearInterval(timer);
    },
  };
}
