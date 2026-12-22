# Prompt de Reconstrução — Tela de Abertura IFM

**Autoria:** Ícaro Ferreira Martins  
**Licença:** rascunho em `biblioteca/licencas/LICENCA-GRATUITA-IFM.md` (sujeito à aprovação do autor).

## Instrução para o agente de código

Inspecione primeiro o arquivo de entrada e o logotipo ou monograma do projeto atual. Pergunte antes de implementar:
1. Qual nome ou monograma SVG do projeto vai no centro da abertura?
2. A abertura deve rodar só na primeira visita da sessão (`sessionStorage`) ou a cada recarga?
3. Qual duração máxima aceita (recomendado: `900ms` a `1200ms`)?
4. Quais cores de fundo, borda e barra devem ser lidas das variáveis CSS existentes?

## Especificação técnica para implementar do zero

- Mantenha o conteúdo principal da página presente no HTML desde o primeiro carregamento; a abertura é apenas uma camada sobreposta temporária.
- Desenhe o monograma em SVG inline leve (< 1 KB), sem imagem externa pesada.
- Inclua barra de progresso animada via `requestAnimationFrame` com desaceleração cúbica (`ease-out`) e leitura percentual em fonte monoespaçada.
- Sempre ofereça um botão "Pular abertura" alcançável por teclado (`Tab` + `Enter`).
- Quando `prefers-reduced-motion: reduce` estiver ativo, não execute animação longa: exiba estado completo por no máximo `220ms` ou libere de imediato.
- Ao concluir, aplique `aria-hidden="true"` e `pointer-events: none` na camada para não bloquear clique nem leitor de tela.
