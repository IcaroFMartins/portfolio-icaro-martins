# Portfólio Pessoal e Biblioteca — Ícaro Ferreira Martins

## Autoria

| Pessoa | Responsabilidade |
| --- | --- |
| Ícaro Ferreira Martins | Concepção, direção de identidade pessoal, revisão de escopo, validação de licença e projetos autorais (web, Python e biblioteca) |
| William Falenski | Coautoria no projeto acadêmico DKINF citado em destaque e nos exemplos de modelos |
| Andrews Gabriel Silvino Rodrigues | Sócio na Lastro Node (design e redes sociais da Lastro Node pertencem a ele e ficam fora deste portfólio pessoal) |
| Agente local de código | Apoio na escrita inicial dos arquivos HTML, CSS, JavaScript e documentação conforme especificações do autor |

## O que este repositório contém

- `index.html`: página inicial do portfólio pessoal de Ícaro Ferreira Martins (estudante de Ciência da Computação na UFRGS, Porto Alegre).
- `biblioteca.html`: página pública da biblioteca própria de efeitos e modelos reutilizáveis.
- `privacidade.html`: política simples em português declarando ausência atual de rastreadores e regra de consentimento prévio para medição futura.
- `assets/`: tokens de cor da identidade cyber pessoal (grafite, violeta, ciano frio e magenta contido), estilos base e scripts.
- `biblioteca/`: catálogo único (`catalogo.json`), rascunho da licença gratuita (`licencas/LICENCA-GRATUITA-IFM.md`), 3 itens gratuitos completos, 8 efeitos de vitrine e 5 modelos reutilizáveis.

## Como rodar localmente

Por usar módulos ES (`import`/`export`) e leitura de `biblioteca/catalogo.json`, sirva a pasta por HTTP local:

```bash
python3 -m http.server 8080
```

Abra no navegador:
- Portfólio: `http://127.0.0.1:8080/index.html`
- Biblioteca: `http://127.0.0.1:8080/biblioteca.html`
- Privacidade: `http://127.0.0.1:8080/privacidade.html`

## Tecnologias utilizadas

- HTML5 semântico com foco acessível por teclado (`skip-link`, `:focus-visible`, `inert`, `details/summary`).
- CSS3 com variáveis próprias, grade técnica sutil e respeito a `prefers-reduced-motion`.
- JavaScript modular puro (ES Modules) e Canvas 2D / SVG leve, sem frameworks nem pacotes externos.

## Hospedagem planejada (ainda não publicada)

Estrutura 100% estática pronta para publicação futura gratuita em **Cloudflare Pages** ou **Firebase Hosting**, com espelhamento de código no GitHub após aprovação local.

## Licença

**Pendente de decisão final de Ícaro Ferreira Martins.**
- Itens marcados como gratuitos no `biblioteca/catalogo.json` apontam para o rascunho `biblioteca/licencas/LICENCA-GRATUITA-IFM.md` (v0.2), ainda sujeito a confirmação do autor.
- Demais páginas, textos, identidade visual e efeitos de vitrine permanecem com todos os direitos reservados até definição expressa.

## O que ficou pendente antes de publicar

- Confirmar o texto final da licença gratuita (em especial se o uso comercial em projetos de clientes será mantido na v1.0).
- Definir o endereço de e-mail público para o bloco de contato em `index.html`.
- Escolher entre Cloudflare Pages ou Firebase Hosting e definir o nome do repositório público no GitHub.
- Decidir ajustes visuais ou estruturais após revisão da comparação com a referência.
- Definir preço futuro dos efeitos de vitrine quando o pacote comercial estiver pronto.
