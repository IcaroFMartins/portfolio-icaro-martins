/* Recuo para Mosaico — autoria: Ícaro Ferreira Martins
 * Efeito de vitrine reconstruído do zero: quadro central recua revelando grade 3x3 ao redor.
 */
export function montarRecuoMosaico(container, sliderEl) {
  const rotulos = [
    "C / Raylib", "Python CLI", "GitHub",
    "Cloudflare", "DKINF", "Firebase",
    "Lab Linux", "CSS / SVG", "Biblioteca"
  ];

  container.innerHTML = "";
  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:270px;height:186px;transform-origin:center center;transition:transform 140ms ease;";

  rotulos.forEach((nome, idx) => {
    const cel = document.createElement("div");
    const destaque = idx === 4;
    cel.style.cssText = `
      display:grid;place-items:center;border-radius:5px;font-family:monospace;font-size:0.68rem;text-align:center;padding:0.25rem;
      background:${destaque ? "#1a1d28" : "#13151d"};
      border:1px solid ${destaque ? "#8b5cf6" : "rgba(167,139,250,0.22)"};
      color:${destaque ? "#8be9fd" : "#adb3c7"};
    `;
    cel.textContent = nome;
    grid.appendChild(cel);
  });

  container.appendChild(grid);

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let valor = sliderEl ? Number(sliderEl.value) / 100 : 0.45;

  function render() {
    const reduzido =
      media.matches || document.documentElement.dataset.reducedMotion === "true";
    const escala = reduzido ? 0.92 : 1.95 - valor * 1.05;
    grid.style.transform = `scale(${escala.toFixed(2)})`;
  }

  if (sliderEl) {
    sliderEl.addEventListener("input", () => {
      valor = Number(sliderEl.value) / 100;
      render();
    });
  }

  window.addEventListener("ifm:motionchange", render);
  render();
}
