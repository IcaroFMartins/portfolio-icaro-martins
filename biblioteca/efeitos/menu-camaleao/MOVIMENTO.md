# Valores de Movimento — Menu Camaleão

| Parâmetro | Valor padrão | Motivo técnico |
| --- | --- | --- |
| Abertura de altura (`grid-template-rows`) | `260 ms`, `cubic-bezier(0.2, 0.8, 0.2, 1)` | Expansão firme sem depender de `max-height` arbitrário |
| Transição de formato (`border-radius`) | `260 ms`, `999px -> 12px` | Transformação limpa entre barra compacta e painel |
| Transição de borda e fundo | `200 ms`, `ease` | Feedback sutil de estado ativo |
| Modo `prefers-reduced-motion` | `transition: none` | Alternância instantânea sem interpolação |
