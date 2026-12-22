# Biblioteca Pessoal de Efeitos e Modelos — Ícaro Ferreira Martins

## Autoria

| Pessoa | Responsabilidade |
| --- | --- |
| Ícaro Ferreira Martins | Concepção da biblioteca, definição da identidade cyber pessoal, revisão das regras de licença e exemplos autorais |
| William Falenski | Coautoria no projeto DKINF utilizado como exemplo real nos modelos de documentação e apresentação |
| Agente local de código | Implementação inicial dos demos, prompts de reconstrução e moldes reutilizáveis sob diretrizes do autor |

## Estrutura

- `catalogo.json`: arquivo único de dados com nome, função, tipo de acesso (`gratuito` ou `pago_futuro`), licença e estado de todos os itens.
- `licencas/LICENCA-GRATUITA-IFM.md`: rascunho v0.2 da licença exclusiva para itens gratuitos (pendente de aprovação).
- `efeitos/`:
  - 3 itens gratuitos completos (`rodape-caracteres`, `abertura-monograma`, `menu-camaleao`) com `demo.html`, `efeito.css`, `efeito.js`, `PROMPT.md`, `MOVIMENTO.md` e `CONFERENCIA.md`.
  - 8 efeitos de vitrine (`olhar-vetorial`, `espiral-cartoes`, `superficie-reativa`, `lanterna-camadas`, `recuo-mosaico`, `orbita-cartoes`, `esfera-conexoes`, `fita-dobravel`) com `demo.html` e `efeito.js`.
- `modelos/`: 5 moldes com campos `{entre_chaves}` e exemplos preenchidos (`readme-projeto`, `cartao-projeto`, `pagina-projeto`, `secao-site`, `elemento-cyber`).

## Como testar localmente

A partir da raiz do repositório:

```bash
python3 -m http.server 8080
```

Acesse `http://127.0.0.1:8080/biblioteca.html` ou abra diretamente qualquer `demo.html` dentro de `biblioteca/efeitos/`.

## Tecnologia e requisitos

- HTML5, CSS3, SVG e JavaScript ES Modules sem dependências externas.
- Pausa automática em `prefers-reduced-motion: reduce` e quando fora da área visível (`IntersectionObserver`).

## Licença

- **Gratuitos:** cobertos apenas após aprovação final de `licencas/LICENCA-GRATUITA-IFM.md` e marcação explícita em `catalogo.json`.
- **Vitrine futura:** todos os direitos reservados; preço e licença comercial a definir por Ícaro Ferreira Martins.

## Pendências

- Aprovação da licença gratuita v1.0 (incluindo decisão sobre uso em projetos de clientes).
- Escrita dos pacotes completos (`PROMPT.md`, `MOVIMENTO.md` e `CONFERENCIA.md`) para os 8 efeitos de vitrine quando forem empacotados como produto futuro.
- Definição de preço comercial futuro.
