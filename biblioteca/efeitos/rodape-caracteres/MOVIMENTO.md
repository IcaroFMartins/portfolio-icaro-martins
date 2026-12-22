# Valores de Movimento — Rodapé de Caracteres

| Parâmetro | Valor padrão | Motivo técnico |
| --- | --- | --- |
| Intervalo de atualização | `140 ms` (~7 quadros/s) | Ritmo de terminal discreto com baixo gasto de bateria |
| Incremento de fase por ciclo | `0.24 rad` | Onda lenta sem piscar agressivo |
| Frequência espacial horizontal | `0.28 rad/coluna` | Cria duas a três cristas visíveis em 54 colunas |
| Defasagem por linha | `0.85 rad/linha` | Dá leitura diagonal suave sem ruído visual |
| Raio de influência do cursor | `1 / 2.1` da largura normalizada | Realce local contido ao redor do ponteiro |
| Modo `prefers-reduced-motion` | Intervalo desligado (`0 Hz`), quadro estático | Respeita sensibilidade a movimento mantendo estética |
