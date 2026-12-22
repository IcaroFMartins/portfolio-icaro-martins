# Prompt de Reconstrução — Rodapé de Caracteres

**Autoria:** Ícaro Ferreira Martins  
**Licença:** rascunho em `biblioteca/licencas/LICENCA-GRATUITA-IFM.md` (sujeito à aprovação do autor).

## Instrução para o agente de código

Leia primeiro a estrutura de estilos, tokens de cor e rodapé do projeto atual. Antes de alterar arquivos, faça no máximo quatro perguntas curtas:
1. Em qual componente ou arquivo de rodapé a faixa entra?
2. Quantas linhas visíveis (padrão: 3 a 5) e qual paleta do projeto usar?
3. Deve reagir ao cursor no desktop e ficar estática no toque?
4. Há algum elemento no rodapé que não pode mudar de altura?

## Especificação técnica para implementar do zero

- Construa uma faixa decorativa em `<pre aria-hidden="true">` (ou com `aria-label` curto se for demonstração) usando fonte monoespaçada já presente no projeto.
- Mantenha a matriz contida dentro da largura do contêiner (`overflow: hidden; white-space: pre`) para nunca causar rolagem horizontal no celular.
- Use uma escala pequena de caracteres ordenados por densidade visual (ex.: ` `, `·`, `:`, `-`, `=`, `+`, `*`, `#`).
- Calcule cada célula combinando uma onda senoidal suave com a distância até a posição normalizada do cursor (`pointermove`).
- Limite a atualização automática a um intervalo leve (`140ms` a `180ms`) para baixo uso de CPU.
- Desligue completamente o intervalo quando `prefers-reduced-motion: reduce` estiver ativo ou quando o usuário acionar pausa manual, mantendo um quadro estático legível.
- Não instale bibliotecas externas nem carregue fontes de terceiros sem autorização.
