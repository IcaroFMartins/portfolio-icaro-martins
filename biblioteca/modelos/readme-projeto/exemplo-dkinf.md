<!-- Exemplo preenchido — Autoria do modelo: Ícaro Ferreira Martins | Projeto exemplificado: DKINF (Ícaro Ferreira Martins e William Falenski) -->
# DKINF — Jogo 2D de Plataforma em C

## Autoria
| Pessoa | Responsabilidade |
| --- | --- |
| Ícaro Ferreira Martins | Desenvolvimento do jogo em C, estrutura de mapas, lógica e documentação |
| William Falenski | Coautoria no desenvolvimento do jogo em C, mecânicas e integração em Raylib |

## O que este projeto faz
Implementa um jogo arcade de plataforma 2D em C utilizando Raylib, com leitura externa de mapas 30×30 em texto simples e salvamento dos melhores placares em arquivo binário.

## Como rodar localmente
```bash
make && ./dkinf
```

## Tecnologias utilizadas
- Linguagem C
- Biblioteca gráfica e de áudio Raylib
- Makefile para compilação local

## Estrutura principal
- `indk.h` / `indk.c`: structs, estados do jogador, inimigos, barris e leitura de mapas.
- `main.c`: inicialização da janela Raylib e laço principal do jogo.
- `mapa1.txt` / `mapa2.txt`: matrizes 30×30 das fases.
- `placar.bin`: persistência binária do ranking ordenado por pontuação e tempo.

## Licença
A definir pelos autores antes de publicação pública.

## Pendências conhecidas
- Empacotar binário ou guia de instalação da Raylib para Windows e distribuições Linux adicionais.
- Publicar repositório limpo sem arquivos temporários de compilação (`*.o`).
