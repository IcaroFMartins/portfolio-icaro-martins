/* Espiral de Cartões — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: cartões em hélice vertical com controle deslizante e modo linear acessível.
 */
export function montarEspiralCartoes(container, sliderEl) {
  const itens = [
    { cod: "01", titulo: "DKINF" },
    { cod: "02", titulo: "Senhas CLI" },
    { cod: "03", titulo: "Organizador" },
    { cod: "04", titulo: "Contador" },
    { cod: "05", titulo: "Trilha Web" },
  ];

  container.innerHTML = "";
  container.style.perspective = "700px";
  const palco = document.createElement("div");
  palco.style.cssText =
    "position:relative;width:100%;height:100%;transform-style:preserve-3d;display:grid;place-items:center;";
  container.appendChild(palco);

  const cartoes = itens.map((item) => {
    const el = document.createElement("div");
    el.style.cssText =
      "position:absolute;width:142px;padding:0.55rem 0.7rem;border-radius:6px;background:#13151d;border:1px solid rgba(167,139,250,0.42);font-family:monospace;font-size:0.74rem;color:#edeef5;transition:transform 180ms ease, opacity 180ms ease;";
    el.innerHTML = `<span style="color:#8be9fd">${item.cod}</span> · ${item.titulo}`;
    palco.appendChild(el);
    return el;
  });

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let progresso = sliderEl ? Number(sliderEl.value) / 100 : 0.35;

  function render() {
    const reduzido =
      media.matches || document.documentElement.dataset.reducedMotion === "true";

    cartoes.forEach((el, i) => {
      if (reduzido) {
        const y = (i - 2) * 34;
        el.style.transform = `translate3d(0px, ${y}px, 0px)`;
        el.style.opacity = "1";
        el.style.zIndex = String(10 - i);
        return;
      }
      const ang = (i * 0.85) + progresso * Math.PI * 2;
      const x = Math.sin(ang) * 74;
      const z = Math.cos(ang) * 58;
      const y = (i - 2) * 28;
      const escala = 0.84 + ((z + 58) / 116) * 0.24;
      const opacidade = 0.48 + ((z + 58) / 116) * 0.52;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y}px, ${z.toFixed(1)}px) scale(${escala.toFixed(2)})`;
      el.style.opacity = opacidade.toFixed(2);
      el.style.zIndex = String(Math.round(z + 100));
    });
  }

  if (sliderEl) {
    sliderEl.addEventListener("input", () => {
      progresso = Number(sliderEl.value) / 100;
      render();
    });
  }

  window.addEventListener("ifm:motionchange", render);
  render();
}
