# Desafio Kakegurui — Pedra, Papel e Tesoura

Jogo de **Pedra, Papel e Tesoura contra a CPU** com visual inspirado em Kakegurui, feito durante a **Imersão Dev da Alura (2025)**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
© 2026 Matheus Brasil. Todos os direitos reservados.

## Demo

- **Jogo:** <https://math4ez.github.io/desafio-kakegurui/src/>
- **Versão original no CodePen:** <https://codepen.io/Matheus-Brasil-the-sasster/full/wBvRrYO>
- O endereço raiz (<https://math4ez.github.io/desafio-kakegurui/>) **não** abre o jogo: não há `index.html` na raiz do repositório, então o GitHub Pages serve apenas a página padrão do tema Jekyll. O jogo fica em `src/`.

## Prints

![Verificação de idade](docs/screenshots/verificacao-idade.png)

![Tela do jogo](docs/screenshots/jogo.png)

## O que o jogo faz

- Antes de jogar, pede **confirmação de maioridade (18 anos)**, por causa do tema de cassino. A confirmação fica salva no `localStorage` (`ageVerified`); quem responde que não tem 18 anos é redirecionado para o Google.
- O jogador escolhe **Pedra, Papel ou Tesoura** e a CPU sorteia a jogada dela. Vitória, derrota ou empate aparecem com efeito de máquina de escrever.
- **Placar** de Usuário x CPU, com botão **Reiniciar**.
- **Cartas de baralho caindo** ao fundo, que reagem ao movimento do mouse e ao "vento", e podem ser clicadas (explodem em confetes).
- **Confetes** quando o usuário vence a rodada.
- O histórico das últimas 10 rodadas é guardado em memória (não é exibido na tela).

## Tecnologias

- **HTML, CSS e JavaScript puros** — sem frameworks e sem build.
- Fontes **Bebas Neue** e **Luckiest Guy** (Google Fonts).
- Imagens de fundo e do logotipo hospedadas no **postimg.cc**.

## Como rodar localmente

```bash
git clone https://github.com/math4ez/desafio-kakegurui.git
cd desafio-kakegurui/src
python3 -m http.server 8000
```

Depois abra <http://localhost:8000> no navegador. Também dá para abrir o arquivo `src/index.html` direto no navegador, mas o ideal é servir por HTTP. É preciso estar online: fontes e imagens vêm de serviços externos.

## Estrutura de arquivos

```text
desafio-kakegurui/
├── LICENSE
├── README.md
└── src/
    ├── index.html   # tela do jogo (botões, placar, resultado)
    ├── script.js    # regras, placar, cartas caindo, confetes, verificação de idade
    └── style.css    # tema escuro/rosa, cartas, animações
```

## Limitações e observações

- O arquivo `src/index.html` agora é um documento HTML completo, com `<head>` e `<link rel="stylesheet" href="style.css">`, igual à versão original do CodePen — o jogo abre com a estilização completa (antes ele aparecia sem estilo porque o CSS existia no repo mas nunca era carregado).
- A imagem do logotipo (`title.png`, hospedada no postimg.cc) **retorna 404** e não aparece — no lugar fica o ícone de imagem quebrada.
- O jogo não tem testes automatizados nem sistema de build.
- Os textos da interface estão em português; o tema é inspirado no anime Kakegurui.

## Licença

© 2026 Matheus Brasil. Todos os direitos reservados. Este código é disponibilizado apenas para visualização no portfólio; não é permitido copiar, usar, modificar ou redistribuir sem autorização prévia.
