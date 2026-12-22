# Valores de Movimento — Tela de Abertura IFM

| Parâmetro | Valor padrão | Motivo técnico |
| --- | --- | --- |
| Duração total da barra | `1100 ms` | Curta o bastante para não atrasar leitura da primeira dobra |
| Curva de progresso | `1 - (1 - t)^3` (`easeOutCubic`) | Início ágil e acomodação limpa antes da saída |
| Pausa final em 100% | `120 ms` | Permite leitura do estado concluído antes do desaparecimento |
| Transição de saída (`opacity`) | `280 ms`, `cubic-bezier(0.2, 0.8, 0.2, 1)` | Saída firme sem sensação arrastada |
| Modo `prefers-reduced-motion` | Sem transição CSS, liberação em `220 ms` | Evita animação contínua e libera o conteúdo rápido |
