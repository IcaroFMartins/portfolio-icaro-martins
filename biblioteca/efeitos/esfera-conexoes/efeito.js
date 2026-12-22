/* Esfera de Conexões — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: globo de pontos e arcos em Canvas 2D sem Three.js.
 */
export function montarEsferaConexoes(container) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  canvas.setAttribute("aria-label", "Esfera de pontos com arcos entre nós");
  container.innerHTML = "";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");

  const pontos = [];
  const total = 150;
  const aureo = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < total; i++) {
    const y = 1 - (i / (total - 1)) * 2;
    const raio = Math.sqrt(1 - y * y);
    const theta = aureo * i;
    pontos.push({ x: Math.cos(theta) * raio, y, z: Math.sin(theta) * raio });
  }

  const pares = [
    [12, 64],
    [24, 110],
    [40, 128],
    [55, 92],
  ];

  let largura = 320;
  let altura = 220;
  let rotY = 0.4;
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

  function projetar(p, raioEsfera) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const rx = p.x * cosY - p.z * sinY;
    const rz = p.x * sinY + p.z * cosY;
    const ry = p.y;
    const escala = 2.4 / (2.4 - rz * 0.7);
    return {
      sx: largura / 2 + rx * raioEsfera * escala,
      sy: altura / 2 + ry * raioEsfera * escala,
      z: rz,
    };
  }

  function desenhar() {
    ctx.fillStyle = "#0f1118";
    ctx.fillRect(0, 0, largura, altura);

    const raio = Math.min(largura, altura) * 0.36;
    const proj = pontos.map((p) => projetar(p, raio));

    proj.forEach((pt) => {
      const frente = (pt.z + 1) / 2;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, 1 + frente * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(167, 139, 250, ${(0.22 + frente * 0.65).toFixed(2)})`;
      ctx.fill();
    });

    pares.forEach(([a, b], idx) => {
      const pa = proj[a];
      const pb = proj[b];
      const mx = (pa.sx + pb.sx) / 2;
      const my = (pa.sy + pb.sy) / 2 - 22;
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.quadraticCurveTo(mx, my, pb.sx, pb.sy);
      ctx.strokeStyle = idx === 0 ? "rgba(232, 121, 249, 0.72)" : "rgba(139, 233, 253, 0.65)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pa.sx, pa.sy, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#8be9fd";
      ctx.fill();
    });
  }

  function loop() {
    desenhar();
    if (!reduzido() && visivel) {
      rotY += 0.009;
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
