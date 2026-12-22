/* Órbita de Cartões — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: anel elíptico de cartões orbitando com controle de pausa.
 */
export function montarOrbitaCartoes(container, botaoPausa) {
  const itens = ["DKINF", "Senhas", "Arquivos", "Palavras", "Web", "Lab"];
  container.innerHTML = "";

  const palco = document.createElement("div");
  palco.style.cssText = "position:relative;width:100%;height:100%;display:grid;place-items:center;";
  container.appendChild(palco);

  const anel = document.createElement("div");
  anel.style.cssText =
    "position:absolute;width:236px;height:96px;border-radius:50%;border:1px dashed rgba(139,233,253,0.28);pointer-events:none;";
  palco.appendChild(anel);

  const nos = itens.map((titulo, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = titulo;
    btn.style.cssText =
      "position:absolute;padding:0.35rem 0.65rem;border-radius:5px;border:1px solid rgba(167,139,250,0.45);background:#13151d;color:#edeef5;font-family:monospace;font-size:0.72rem;cursor:pointer;";
    btn.addEventListener("focus", () => {
      pausadoFoco = true;
      sincronizar();
    });
    btn.addEventListener("blur", () => {
      pausadoFoco = false;
      sincronizar();
    });
    palco.appendChild(btn);
    return { el: btn, offset: (i / itens.length) * Math.PI * 2 };
  });

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let angulo = 0;
  let pausadoManual = false;
  let pausadoFoco = false;
  let visivel = true;
  let raf = null;

  const parado = () =>
    pausadoManual ||
    pausadoFoco ||
    media.matches ||
    document.documentElement.dataset.reducedMotion === "true";

  function posicionar() {
    nos.forEach((n) => {
      const a = n.offset + angulo;
      const x = Math.cos(a) * 114;
      const y = Math.sin(a) * 44;
      const prof = (Math.sin(a) + 1) / 2;
      const escala = 0.78 + prof * 0.3;
      const op = 0.45 + prof * 0.55;
      n.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${escala.toFixed(2)})`;
      n.el.style.opacity = op.toFixed(2);
      n.el.style.zIndex = String(Math.round(prof * 20));
    });
  }

  function loop() {
    posicionar();
    if (!parado() && visivel) {
      angulo += 0.012;
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function sincronizar() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    posicionar();
    if (!parado() && visivel) raf = requestAnimationFrame(loop);
  }

  if (botaoPausa) {
    botaoPausa.addEventListener("click", () => {
      pausadoManual = !pausadoManual;
      botaoPausa.setAttribute("aria-pressed", pausadoManual ? "true" : "false");
      botaoPausa.textContent = pausadoManual ? "Retomar órbita" : "Pausar órbita";
      sincronizar();
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visivel = entries[0]?.isIntersecting ?? true;
      sincronizar();
    }).observe(container);
  }

  window.addEventListener("ifm:motionchange", sincronizar);
  sincronizar();
}
