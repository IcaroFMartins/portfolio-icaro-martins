/* Lanterna de Camadas — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: máscara circular revela segunda camada vetorial sob a superfície.
 */
export function montarLanternaCamadas(container, opcoes = {}) {
  const raio = opcoes.raio || 68;
  const camadaBase =
    opcoes.camadaBaseHtml ||
    `
      <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true" style="position:absolute;inset:0;">
        <rect width="360" height="220" fill="#13151d" />
        <text x="24" y="42" fill="#8b92aa" font-family="monospace" font-size="11">CAMADA 01 // SUPERFÍCIE LIMPA</text>
        <rect x="24" y="62" width="140" height="12" rx="2" fill="#1f2332" />
        <rect x="24" y="84" width="210" height="10" rx="2" fill="#1f2332" />
        <rect x="24" y="106" width="175" height="10" rx="2" fill="#1f2332" />
        <rect x="24" y="146" width="312" height="44" rx="4" fill="#0f1118" stroke="#8b5cf6" stroke-opacity="0.25" />
        <text x="38" y="172" fill="#adb3c7" font-family="monospace" font-size="11">Passe o ponteiro para revelar a camada técnica</text>
      </svg>
    `;

  const camadaRevelada =
    opcoes.camadaReveladaHtml ||
    `
      <svg viewBox="0 0 360 220" width="100%" height="100%" role="img" aria-label="Segunda camada técnica revelada por foco circular">
        <defs>
          <pattern id="ifm-grid-pat" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#8b5cf6" stroke-opacity="0.25" stroke-width="0.8" />
          </pattern>
        </defs>
        <rect width="360" height="220" fill="url(#ifm-grid-pat)" />
        <path d="M36 168 L112 110 L198 134 L286 58 L328 74" fill="none" stroke="#8be9fd" stroke-width="2" />
        <circle cx="112" cy="110" r="5" fill="#8b5cf6" />
        <circle cx="198" cy="134" r="5" fill="#e879f9" />
        <circle cx="286" cy="58" r="5" fill="#8be9fd" />
        <text x="24" y="42" fill="#8be9fd" font-family="monospace" font-size="11">CAMADA 02 // TOPOLOGIA REVELADA</text>
        <text x="38" y="172" fill="#b49cff" font-family="monospace" font-size="11">nó: porto-alegre // rota: ativa // css clip-path</text>
      </svg>
    `;

  container.innerHTML = `
    <div data-lantern-root style="position:relative;width:100%;height:100%;overflow:hidden;background:#13151d;cursor:crosshair;touch-action:pan-y;">
      ${camadaBase}
      <div data-lantern-reveal style="position:absolute;inset:0;clip-path:circle(${raio}px at 50% 50%);background:#0d0e13;">
        ${camadaRevelada}
      </div>
    </div>
  `;

  const root = container.querySelector("[data-lantern-root]");
  const reveal = container.querySelector("[data-lantern-reveal]");
  let reveladoTotal = false;

  function mover(xPct, yPct) {
    if (reveladoTotal) return;
    reveal.style.clipPath = `circle(${raio}px at ${xPct.toFixed(1)}% ${yPct.toFixed(1)}%)`;
  }

  function atualizarPorEvento(ev) {
    if (reveladoTotal) return;
    const r = root.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / Math.max(1, r.width)) * 100;
    const y = ((ev.clientY - r.top) / Math.max(1, r.height)) * 100;
    mover(Math.max(5, Math.min(95, x)), Math.max(5, Math.min(95, y)));
  }

  root.addEventListener("pointermove", atualizarPorEvento);
  root.addEventListener("pointerdown", atualizarPorEvento);
  root.addEventListener("pointerleave", () => {
    if (!reveladoTotal) mover(50, 50);
  });

  function definirReveladoTotal(ativo) {
    reveladoTotal = ativo;
    if (reveladoTotal) {
      reveal.style.clipPath = "circle(140% at 50% 50%)";
    } else {
      mover(50, 50);
    }
    if (opcoes.botaoAlternar) {
      opcoes.botaoAlternar.setAttribute("aria-pressed", reveladoTotal ? "true" : "false");
      opcoes.botaoAlternar.textContent = reveladoTotal
        ? "Voltar ao modo lanterna"
        : "Revelar camada técnica completa";
    }
  }

  if (opcoes.botaoAlternar) {
    opcoes.botaoAlternar.addEventListener("click", () => {
      definirReveladoTotal(!reveladoTotal);
    });
  }

  return {
    alternarTotal: () => definirReveladoTotal(!reveladoTotal),
  };
}
