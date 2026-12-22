/* Integração de Superfície Reativa e Lanterna de Camadas na seção de projetos — Ícaro Ferreira Martins */
import { montarSuperficieReativa } from "../../biblioteca/efeitos/superficie-reativa/efeito.js";
import { montarLanternaCamadas } from "../../biblioteca/efeitos/lanterna-camadas/efeito.js";

/* 1. Superfície Reativa na faixa de navegação/filtro dos projetos */
const bandaProjetos = document.getElementById("faixa-nav-projetos");
const fundoSuperficie = document.getElementById("projetos-superficie");
const botoesFiltro = Array.from(document.querySelectorAll("[data-project-filter]"));
const cartoes = Array.from(document.querySelectorAll("[data-project-card]"));
const contadorEl = document.getElementById("projetos-contador");

let controleSuperficie = null;
if (bandaProjetos && fundoSuperficie) {
  controleSuperficie = montarSuperficieReativa(fundoSuperficie, {
    linhas: 8,
    mostrarPonto: false,
    intensidade: 0.85,
    decorativo: true,
    escutarElemento: bandaProjetos,
  });
}

function aplicarFiltro(categoria, botaoAtivo) {
  let visiveis = 0;
  cartoes.forEach((card) => {
    const cat = card.dataset.category || "";
    const mostrar = categoria === "todos" || cat === categoria;
    card.hidden = !mostrar;
    if (mostrar) visiveis += 1;
  });

  botoesFiltro.forEach((btn) => {
    btn.setAttribute("aria-pressed", btn === botaoAtivo ? "true" : "false");
  });

  if (contadorEl) {
    contadorEl.textContent = `Exibindo ${visiveis} de ${cartoes.length} projetos`;
  }

  if (controleSuperficie && bandaProjetos && botaoAtivo) {
    const rBanda = bandaProjetos.getBoundingClientRect();
    const rBtn = botaoAtivo.getBoundingClientRect();
    if (rBanda.width > 0) {
      const centroX = (rBtn.left + rBtn.width / 2 - rBanda.left) / rBanda.width;
      controleSuperficie.focarNormalizado(centroX, 0.5);
    }
  }
}

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    aplicarFiltro(btn.dataset.projectFilter, btn);
  });
  btn.addEventListener("focus", () => {
    if (!controleSuperficie || !bandaProjetos) return;
    const rBanda = bandaProjetos.getBoundingClientRect();
    const rBtn = btn.getBoundingClientRect();
    if (rBanda.width > 0) {
      controleSuperficie.focarNormalizado(
        (rBtn.left + rBtn.width / 2 - rBanda.left) / rBanda.width,
        0.5
      );
    }
  });
});

/* 2. Lanterna de Camadas no destaque DKINF: visão da fase <-> matriz 30x30 e arquitetura C */
const inspetorDkinf = document.getElementById("dkinf-lanterna");
const botaoRaioX = document.getElementById("dkinf-alternar-camada");

if (inspetorDkinf) {
  const camadaTelaJogo = `
    <svg viewBox="0 0 380 238" width="100%" height="100%" aria-hidden="true" style="position:absolute;inset:0;">
      <rect width="380" height="238" fill="#11131b" />
      <rect x="14" y="14" width="352" height="24" rx="3" fill="#181b26" stroke="#8b5cf6" stroke-opacity="0.3" />
      <text x="24" y="30" fill="#edeef5" font-family="monospace" font-size="10">DKINF // FASE 01</text>
      <text x="244" y="30" fill="#8be9fd" font-family="monospace" font-size="10">VIDAS: 3  PTS: 150</text>

      <!-- Plataformas superiores e saída -->
      <rect x="34" y="72" width="236" height="9" rx="2" fill="#8b5cf6" fill-opacity="0.72" />
      <rect x="284" y="46" width="24" height="35" rx="2" fill="#1a1d28" stroke="#8be9fd" stroke-width="1.6" />
      <text x="291" y="68" fill="#8be9fd" font-family="monospace" font-size="10">F</text>

      <!-- Escada superior -->
      <path d="M236 72 V128 M250 72 V128 M236 86 H250 M236 100 H250 M236 114 H250" stroke="#adb3c7" stroke-width="1.5" />

      <!-- Plataforma do meio e barril -->
      <rect x="78" y="128" width="268" height="9" rx="2" fill="#8b5cf6" fill-opacity="0.72" />
      <circle cx="152" cy="118" r="8" fill="#e879f9" fill-opacity="0.85" />
      <circle cx="152" cy="118" r="3" fill="#11131b" />

      <!-- Escada inferior -->
      <path d="M108 128 V186 M122 128 V186 M108 142 H122 M108 156 H122 M108 170 H122" stroke="#adb3c7" stroke-width="1.5" />

      <!-- Plataforma base e jogador -->
      <rect x="26" y="186" width="328" height="10" rx="2" fill="#8b5cf6" fill-opacity="0.82" />
      <rect x="52" y="166" width="14" height="20" rx="2" fill="#8be9fd" />

      <text x="26" y="220" fill="#8b92aa" font-family="monospace" font-size="10">CAMADA 01 // TELA RAYLIB · PASSE O PONTEIRO PARA VER A MATRIZ</text>
    </svg>
  `;

  const camadaArquitetura = `
    <svg viewBox="0 0 380 238" width="100%" height="100%" role="img" aria-label="Camada técnica revelando a matriz 30 por 30 do mapa1.txt e módulos C do DKINF">
      <defs>
        <pattern id="dkinf-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#8b5cf6" stroke-opacity="0.22" stroke-width="0.8" />
        </pattern>
      </defs>
      <rect width="380" height="238" fill="url(#dkinf-grid)" />
      <rect x="14" y="14" width="352" height="24" rx="3" fill="#0d0e13" stroke="#8be9fd" stroke-opacity="0.45" />
      <text x="24" y="30" fill="#8be9fd" font-family="monospace" font-size="10">CAMADA 02 // mapa1.txt (30x30) + indk.c + placar.bin</text>

      <!-- Representação da matriz de caracteres reais do mapa -->
      <text x="34" y="79" fill="#b49cff" font-family="monospace" font-size="11">Z Z Z Z Z Z Z Z Z Z Z Z Z Z D . . F</text>
      <text x="236" y="96" fill="#8be9fd" font-family="monospace" font-size="11">H</text>
      <text x="236" y="114" fill="#8be9fd" font-family="monospace" font-size="11">H</text>
      <text x="78" y="135" fill="#b49cff" font-family="monospace" font-size="11">Z D Z Z E Z Z Z Z Z Z Z S Z Z Z Z Z</text>
      <text x="108" y="154" fill="#8be9fd" font-family="monospace" font-size="11">H</text>
      <text x="108" y="172" fill="#8be9fd" font-family="monospace" font-size="11">H</text>
      <text x="26" y="194" fill="#b49cff" font-family="monospace" font-size="11">Z P Z Z Z S Z Z Z Z C Z Z Z Z Z Z Z Z Z</text>

      <!-- Ligações entre módulos -->
      <rect x="24" y="46" width="118" height="20" rx="3" fill="#13151d" stroke="#8b5cf6" stroke-opacity="0.55" />
      <text x="32" y="60" fill="#edeef5" font-family="monospace" font-size="9.5">fgets() -> mapa[30][30]</text>

      <rect x="192" y="146" width="162" height="22" rx="3" fill="#13151d" stroke="#e879f9" stroke-opacity="0.55" />
      <text x="200" y="160" fill="#e879f9" font-family="monospace" font-size="9.5">fwrite() -> placar.bin</text>

      <text x="26" y="220" fill="#8be9fd" font-family="monospace" font-size="10">indk.h · indk.c · main.c · fallback de sprites ativo</text>
    </svg>
  `;

  montarLanternaCamadas(inspetorDkinf, {
    camadaBaseHtml: camadaTelaJogo,
    camadaReveladaHtml: camadaArquitetura,
    raio: 76,
    botaoAlternar: botaoRaioX,
  });
}
