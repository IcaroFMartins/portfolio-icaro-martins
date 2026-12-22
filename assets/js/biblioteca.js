/* Inicialização das demonstrações vivas da página biblioteca.html — Ícaro Ferreira Martins */
import { iniciarRodapeCaracteres } from "../../biblioteca/efeitos/rodape-caracteres/efeito.js";
import { iniciarAberturaMonograma } from "../../biblioteca/efeitos/abertura-monograma/efeito.js";
import { iniciarMenuCamaleao } from "../../biblioteca/efeitos/menu-camaleao/efeito.js";

import { montarOlharVetorial } from "../../biblioteca/efeitos/olhar-vetorial/efeito.js";
import { montarEspiralCartoes } from "../../biblioteca/efeitos/espiral-cartoes/efeito.js";
import { montarSuperficieReativa } from "../../biblioteca/efeitos/superficie-reativa/efeito.js";
import { montarLanternaCamadas } from "../../biblioteca/efeitos/lanterna-camadas/efeito.js";
import { montarRecuoMosaico } from "../../biblioteca/efeitos/recuo-mosaico/efeito.js";
import { montarOrbitaCartoes } from "../../biblioteca/efeitos/orbita-cartoes/efeito.js";
import { montarEsferaConexoes } from "../../biblioteca/efeitos/esfera-conexoes/efeito.js";
import { montarFitaDobravel } from "../../biblioteca/efeitos/fita-dobravel/efeito.js";

/* Gratuitos */
const asciiGrid = document.getElementById("bib-ascii-grid");
if (asciiGrid) {
  const controleAscii = iniciarRodapeCaracteres(asciiGrid, { colunas: 34, linhas: 4 });
  const btnAscii = document.getElementById("bib-ascii-pausa");
  if (btnAscii) {
    btnAscii.addEventListener("click", () => {
      const pausado = controleAscii.alternarPausa();
      btnAscii.setAttribute("aria-pressed", pausado ? "true" : "false");
      btnAscii.textContent = pausado ? "Retomar" : "Pausar";
    });
  }
}

const loaderBox = document.getElementById("bib-loader-box");
if (loaderBox) {
  const controleLoader = iniciarAberturaMonograma(loaderBox, { duracaoMs: 950 });
  const btnReplay = document.getElementById("bib-loader-replay");
  if (btnReplay) {
    btnReplay.addEventListener("click", () => controleLoader.repetir());
  }
}

const morphMenu = document.getElementById("bib-morph-menu");
if (morphMenu) {
  iniciarMenuCamaleao(morphMenu);
}

/* Vitrine de 8 efeitos */
const olhar = document.getElementById("demo-olhar");
if (olhar) montarOlharVetorial(olhar);

const espiral = document.getElementById("demo-espiral");
if (espiral) montarEspiralCartoes(espiral, document.getElementById("slider-espiral"));

const superficie = document.getElementById("demo-superficie");
if (superficie) montarSuperficieReativa(superficie);

const lanterna = document.getElementById("demo-lanterna");
if (lanterna) montarLanternaCamadas(lanterna);

const mosaico = document.getElementById("demo-mosaico");
if (mosaico) montarRecuoMosaico(mosaico, document.getElementById("slider-mosaico"));

const orbita = document.getElementById("demo-orbita");
if (orbita) montarOrbitaCartoes(orbita, document.getElementById("btn-orbita-pausa"));

const esfera = document.getElementById("demo-esfera");
if (esfera) montarEsferaConexoes(esfera);

const fita = document.getElementById("demo-fita");
if (fita) montarFitaDobravel(fita);

/* Confere contagem viva a partir do catálogo único */
fetch("biblioteca/catalogo.json")
  .then((r) => (r.ok ? r.json() : null))
  .then((dados) => {
    if (!dados || !Array.isArray(dados.itens)) return;
    const resumo = document.getElementById("resumo-catalogo");
    if (!resumo) return;
    const gratuitos = dados.itens.filter((i) => i.grupo === "gratuito").length;
    const vitrine = dados.itens.filter((i) => i.grupo === "vitrine").length;
    const modelos = dados.itens.filter((i) => i.grupo === "modelo").length;
    const linha = document.createElement("span");
    linha.className = "term-line";
    linha.innerHTML = `<span class="term-key">catalogo_ativo:</span> ${dados.itens.length} itens (${gratuitos} gratuitos · ${vitrine} vitrine · ${modelos} modelos)`;
    resumo.appendChild(linha);
  })
  .catch(() => {
    /* Mantém resumo estático caso aberto fora de servidor HTTP */
  });
