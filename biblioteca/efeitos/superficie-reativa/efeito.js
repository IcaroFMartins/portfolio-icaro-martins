/* Superfície Reativa — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: malha fluida em Canvas 2D sensível ao ponteiro.
 */
export function montarSuperficieReativa(container) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  canvas.setAttribute("aria-label", "Malha fluida reativa ao cursor");
  container.innerHTML = "";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let largura = 320;
  let altura = 220;
  let px = 0.5;
  let py = 0.5;
  let t = 0;
  let visivel = true;
  let raf = null;

  function redimensionar() {
    const r = container.getBoundingClientRect();
    largura = Math.max(200, Math.floor(r.width));
    altura = Math.max(160, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function reduzido() {
    return media.matches || document.documentElement.dataset.reducedMotion === "true";
  }

  function desenharQuadro() {
    ctx.fillStyle = "#0f1118";
    ctx.fillRect(0, 0, largura, altura);

    const linhas = 11;
    const pontos = 28;
    const fx = px * largura;
    const fy = py * altura;

    for (let l = 0; l < linhas; l++) {
      const baseY = ((l + 1) / (linhas + 1)) * altura;
      ctx.beginPath();
      for (let p = 0; p <= pontos; p++) {
        const x = (p / pontos) * largura;
        const dist = Math.hypot(x - fx, baseY - fy);
        const empurrao = Math.exp(-dist * dist / 4200) * 22;
        const onda = Math.sin(p * 0.35 + t + l * 0.55) * (reduzido() ? 2.5 : 5.5);
        const y = baseY + onda - empurrao * (baseY < fy ? 0.55 : -0.55);
        if (p === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = l % 3 === 0 ? "rgba(139, 233, 253, 0.55)" : "rgba(139, 92, 246, 0.55)";
      ctx.lineWidth = l === 5 ? 1.8 : 1.1;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(fx, fy, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#e879f9";
    ctx.fill();
  }

  function loop() {
    desenharQuadro();
    if (!reduzido() && visivel) {
      t += 0.035;
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function sincronizar() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    desenharQuadro();
    if (!reduzido() && visivel) raf = requestAnimationFrame(loop);
  }

  container.addEventListener("pointermove", (ev) => {
    const r = container.getBoundingClientRect();
    px = Math.max(0.05, Math.min(0.95, (ev.clientX - r.left) / Math.max(1, r.width)));
    py = Math.max(0.05, Math.min(0.95, (ev.clientY - r.top) / Math.max(1, r.height)));
    if (reduzido()) desenharQuadro();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visivel = entries[0]?.isIntersecting ?? true;
      sincronizar();
    }).observe(container);
  }

  window.addEventListener("resize", () => {
    redimensionar();
    desenharQuadro();
  });
  window.addEventListener("ifm:motionchange", sincronizar);

  redimensionar();
  sincronizar();
}
