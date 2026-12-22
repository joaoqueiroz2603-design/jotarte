# Comissões · JOJO_HTML

Página de comissões de ilustração de JOJO_HTML (João Oliveira). Feita só com HTML, CSS e um pouco de JavaScript: não tem login nem banco de dados, e a página não coleta nada de quem visita. Os pedidos vão por um formulário do Google.

## Como abrir
Abra o arquivo `index.html` no navegador.

## Idioma e moeda
* Quem usa o navegador em português, ou está num fuso horário do Brasil, vê a página em português, com preços em reais.
* O resto vê em inglês, com preços em dólares.
* Os botões PT e EN no topo trocam na hora, e a escolha fica salva no navegador da pessoa.
* Para mandar o link já num idioma, acrescente `?lang=pt` ou `?lang=en` no fim do endereço.

## O que trocar
1. **Formulário:** no `index.html`, procure por `FORMULÁRIO` e cole o link do seu Google Forms.
2. **Preços:** procure por `PREÇO`. Cada preço aparece duas vezes, em reais e em dólares.
3. **Instagram:** procure por `INSTAGRAM`.

## Como trocar uma arte
1. Recorte a arte em half body e salve em `img/artes/` com o mesmo nome da antiga (por exemplo, `reyna.webp`). Se for PNG ou JPG, troque também a extensão no `index.html` (no `href` e no `src` da arte).
2. Se o tamanho mudar, atualize `width` e `height` da `<img>`.
3. Se o rosto ficar cortado no card, ajuste `style="--foco: 50% 50%"` no link da arte. O primeiro número move a imagem para os lados; o segundo, para cima e para baixo.

## Estrutura
* `index.html`: conteúdo, nos dois idiomas
* `style.css`: visual (as cores ficam no começo do arquivo)
* `script.js`: escolha do idioma e visor das artes
* `img/`: favicon e artes

## Créditos
As fan arts mostram personagens de terceiros (Riot Games, Crypton Future Media e outros). Os personagens pertencem aos seus donos; a página não tem ligação com eles.
