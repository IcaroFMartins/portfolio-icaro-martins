/* Superfície Reativa — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: malha fluida em Canvas 2D sensível ao ponteiro e foco.
 */
export function montarSuperficieReativa(container, opcoes = {}) {
  const numLinhas = opcoes.linhas || 11;
  const mostrarPonto = opcoes.mostrarPonto !== false;
  const opacidadeFundo = opcoes.fundo || "#0f1118";
  const intensidade = opcoes.intensidade || 1;
  const alvoEventos = opcoes.escutarElemento || container;

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  if (opcoes.decorativo) {
    canvas.setAttribute("aria-hidden", "true");
  } else {
    canvas.setAttribute("aria-label", "Malha fluida reativa ao cursor");
  }
  container.innerHTML = "";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let largura = 320;
  let altura = 220;
  let px = 0.5;
  let py = 0.5;
  let alvoX = 0.5;
  let alvoY = 0.5;
  let t = 0;
  let visivel = true;
  let raf = null;

  function redimensionar() {
    const r = container.getBoundingClientRect();
    largura = Math.max(180, Math.floor(r.width));
    altura = Math.max(88, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function reduzido() {
    return media.matches || document.documentElement.dataset.reducedMotion === "true";
  }

  function desenharQuadro() {
    ctx.fillStyle = opacidadeFundo;
    ctx.fillRect(0, 0, largura, altura);

    const pontos = 30;
    const fx = px * largura;
    const fy = py * altura;

    for (let l = 0; l < numLinhas; l++) {
      const baseY = ((l + 1) / (numLinhas + 1)) * altura;
      ctx.beginPath();
      for (let p = 0; p <= pontos; p++) {
        const x = (p / pontos) * largura;
        const dist = Math.hypot(x - fx, baseY - fy);
        const empurrao = Math.exp((-dist * dist) / 4600) * 20 * intensidade;
        const onda = Math.sin(p * 0.34 + t + l * 0.55) * (reduzido() ? 2 : 5 * intensidade);
        const y = baseY + onda - empurrao * (baseY < fy ? 0.55 : -0.55);
        if (p === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        l % 3 === 0 ? "rgba(139, 233, 253, 0.42)" : "rgba(139, 92, 246, 0.48)";
      ctx.lineWidth = l === Math.floor(numLinhas / 2) ? 1.6 : 1;
      ctx.stroke();
    }

    if (mostrarPonto) {
      ctx.beginPath();
      ctx.arc(fx, fy, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#e879f9";
      ctx.fill();
    }
  }

  function loop() {
    px += (alvoX - px) * 0.14;
    py += (alvoY - py) * 0.14;
    desenharQuadro();
    if (!reduzido() && visivel) {
      t += 0.032;
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function sincronizar() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (reduzido()) {
      px = alvoX;
      py = alvoY;
    }
    desenharQuadro();
    if (!reduzido() && visivel) raf = requestAnimationFrame(loop);
  }

  alvoEventos.addEventListener("pointermove", (ev) => {
    const r = alvoEventos.getBoundingClientRect();
    alvoX = Math.max(0.05, Math.min(0.95, (ev.clientX - r.left) / Math.max(1, r.width)));
    alvoY = Math.max(0.1, Math.min(0.9, (ev.clientY - r.top) / Math.max(1, r.height)));
    if (reduzido()) {
      px = alvoX;
      py = alvoY;
      desenharQuadro();
    }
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

  return {
    focarNormalizado(x, y = 0.5) {
      alvoX = Math.max(0.05, Math.min(0.95, x));
      alvoY = Math.max(0.1, Math.min(0.9, y));
      if (reduzido()) {
        px = alvoX;
        py = alvoY;
        desenharQuadro();
      }
    },
  };
}
