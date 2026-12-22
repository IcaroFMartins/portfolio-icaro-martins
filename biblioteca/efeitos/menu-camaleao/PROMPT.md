# Prompt de Reconstrução — Menu Camaleão

**Autoria:** Ícaro Ferreira Martins  
**Licença:** rascunho em `biblioteca/licencas/LICENCA-GRATUITA-IFM.md` (sujeito à aprovação do autor).

## Instrução para o agente de código

Analise o cabeçalho e a lista de rotas existentes no projeto antes de alterar código. Pergunte primeiro:
1. Quais links reais (máximo 5 ou 6) entram no painel expandido?
2. O menu fica fixo no topo ou centralizado em uma barra flutuante?
3. Quais variáveis CSS do projeto definem fundo, borda, foco e botão principal?
4. Existe algum atalho de teclado global que conflite com a tecla `Escape`?

## Especificação técnica para implementar do zero

- Construa um `<nav>` com botão de alternância (`aria-expanded`, `aria-controls`) e painel interno controlado por `grid-template-rows: 0fr -> 1fr` (evita cálculo manual de altura e reflow pesado).
- Alterne o raio de borda entre formato de cápsula fechada (`999px`) e cartão aberto (`12px`) em `260ms`.
- Use o atributo `inert` no painel fechado para impedir foco por `Tab` em links invisíveis.
- Ao abrir, mova o foco para o primeiro link; ao pressionar `Escape`, feche e devolva o foco ao botão disparador.
- Em `prefers-reduced-motion: reduce`, remova todas as transições CSS mantendo a mudança imediata de estado.
