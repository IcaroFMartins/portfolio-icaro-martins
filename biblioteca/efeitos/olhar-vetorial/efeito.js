/* Olhar Vetorial — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: sensores em SVG acompanham o ponteiro com suavização.
 */
export function montarOlharVetorial(container) {
  container.innerHTML = `
    <svg viewBox="0 0 320 180" width="100%" height="100%" role="img" aria-label="Visor geométrico cujos pontos focais acompanham o ponteiro">
      <rect x="20" y="18" width="280" height="144" rx="10" fill="#13151d" stroke="#8b5cf6" stroke-opacity="0.45" />
      <line x1="20" y1="90" x2="300" y2="90" stroke="#8b5cf6" stroke-opacity="0.14" stroke-dasharray="4 4" />
      <line x1="160" y1="18" x2="160" y2="162" stroke="#8b5cf6" stroke-opacity="0.14" stroke-dasharray="4 4" />
      <g data-eye="left" transform="translate(108 90)">
        <circle r="34" fill="#0d0e13" stroke="#8be9fd" stroke-opacity="0.55" stroke-width="1.6" />
        <circle r="22" fill="none" stroke="#8b5cf6" stroke-opacity="0.3" stroke-dasharray="3 3" />
        <g data-pupil>
          <circle r="11" fill="#8b5cf6" />
          <circle cx="3" cy="-3" r="3" fill="#e879f9" />
        </g>
      </g>
      <g data-eye="right" transform="translate(212 90)">
        <circle r="34" fill="#0d0e13" stroke="#8be9fd" stroke-opacity="0.55" stroke-width="1.6" />
        <circle r="22" fill="none" stroke="#8b5cf6" stroke-opacity="0.3" stroke-dasharray="3 3" />
        <g data-pupil>
          <circle r="11" fill="#8b5cf6" />
          <circle cx="3" cy="-3" r="3" fill="#e879f9" />
        </g>
      </g>
      <text x="160" y="150" text-anchor="middle" fill="#8b92aa" font-family="monospace" font-size="10">MOVER PONTEIRO // RASTREIO LOCAL</text>
    </svg>
  `;

  const pupilas = Array.from(container.querySelectorAll("[data-pupil]"));
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let alvoX = 0;
  let alvoY = 0;
  let atualX = 0;
  let atualY = 0;
  let raf = null;

  const reduzido = () =>
    media.matches || document.documentElement.dataset.reducedMotion === "true";

  function aplicar(x, y) {
    pupilas.forEach((p) => p.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`));
  }

  function animar() {
    if (reduzido()) {
      atualX = 0;
      atualY = 0;
      aplicar(0, 0);
      raf = null;
      return;
    }
    atualX += (alvoX - atualX) * 0.16;
    atualY += (alvoY - atualY) * 0.16;
    aplicar(atualX, atualY);
    if (Math.hypot(alvoX - atualX, alvoY - atualY) > 0.08) {
      raf = requestAnimationFrame(animar);
    } else {
      raf = null;
    }
  }

  container.addEventListener("pointermove", (ev) => {
    if (reduzido()) return;
    const r = container.getBoundingClientRect();
    const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    const ny = ((ev.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    const ang = Math.atan2(ny, nx);
    const mag = Math.min(1, Math.hypot(nx, ny)) * 13;
    alvoX = Math.cos(ang) * mag;
    alvoY = Math.sin(ang) * mag;
    if (!raf) raf = requestAnimationFrame(animar);
  });

  container.addEventListener("pointerleave", () => {
    alvoX = 0;
    alvoY = 0;
    if (!raf) raf = requestAnimationFrame(animar);
  });

  window.addEventListener("ifm:motionchange", () => {
    if (reduzido()) aplicar(0, 0);
  });
}
