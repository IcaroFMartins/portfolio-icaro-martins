/* Fita Dobrável — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: faixa contida de curvas senoidais empilhadas em Canvas 2D.
 */
export function montarFitaDobravel(container) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  canvas.setAttribute("aria-label", "Fita luminosa contida dobrando no espaço");
  container.innerHTML = "";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");

  let largura = 320;
  let altura = 220;
  let tempo = 0.8;
  let visivel = true;
  let raf = null;

  const reduzido = () =>
    media.matches || document.documentElement.dataset.reducedMotion === "true";

  function redimensionar() {
    const r = container.getBoundingClientRect();
    largura = Math.max(200, Math.floor(r.width));
    altura = Math.max(160, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function desenhar() {
    ctx.fillStyle = "#0f1118";
    ctx.fillRect(0, 0, largura, altura);

    const camadas = 14;
    const passos = 64;
    for (let c = 0; c < camadas; c++) {
      const f = c / (camadas - 1);
      ctx.beginPath();
      for (let i = 0; i <= passos; i++) {
        const u = i / passos;
        const x = u * largura;
        const dobra = Math.sin(u * Math.PI * 2.1 + tempo + f * 1.1) * 34;
        const torcao = Math.cos(u * Math.PI * 1.3 - tempo * 0.7) * (f - 0.5) * 44;
        const y = altura * 0.5 + dobra + torcao;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      if (c === Math.floor(camadas / 2)) {
        ctx.strokeStyle = "rgba(232, 121, 249, 0.75)";
        ctx.lineWidth = 1.6;
      } else if (c % 2 === 0) {
        ctx.strokeStyle = `rgba(139, 92, 246, ${(0.22 + f * 0.55).toFixed(2)})`;
        ctx.lineWidth = 1.15;
      } else {
        ctx.strokeStyle = `rgba(139, 233, 253, ${(0.18 + (1 - f) * 0.48).toFixed(2)})`;
        ctx.lineWidth = 1.05;
      }
      ctx.stroke();
    }
  }

  function loop() {
    desenhar();
    if (!reduzido() && visivel) {
      tempo += 0.02;
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function sincronizar() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    desenhar();
    if (!reduzido() && visivel) raf = requestAnimationFrame(loop);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visivel = entries[0]?.isIntersecting ?? true;
      sincronizar();
    }).observe(container);
  }

  window.addEventListener("resize", () => {
    redimensionar();
    desenhar();
  });
  window.addEventListener("ifm:motionchange", sincronizar);

  redimensionar();
  sincronizar();
}
