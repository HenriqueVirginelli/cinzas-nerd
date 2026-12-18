# Cinzas Nerd: design system (direção B, Ficha de campo)

Versão 1, 18/12/2026. Escolhida pelo Henras entre três direções. Não se baseia em sites de referência reais: foi decidida a partir do assunto (pranchas botânicas, guias de campo, fichas de RPG e almanaques).

## Ideia

Um guia de campo do charuto. Cada charuto é um espécime: medido, desenhado em escala, anotado. O site parece um caderno de herbário impresso com cuidado, não uma loja. A ousadia fica em um lugar só: **a prancha técnica em escala** (silhueta SVG gerada pelos dados, com régua em mm e chamadas para capa, capote, tripa e anel). O resto é quieto.

Elementos de C adaptados: a fumaça vira um traço de tinta que sobe da prancha da home (canvas 2D, para sozinha) e a barra de leitura é um charuto que queima.

## Cor

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--papel` | #E3E5D3 | #131B15 | Fundo de tudo (herbário de dia, herbário à noite) |
| `--folha` | #F4F4E8 | #1C2620 | Superfície das fichas e da gaveta de filtros |
| `--tinta` | #1E2B20 | #E3E5D3 | Texto principal, bordas, régua (11,5:1 / 13,7:1) |
| `--tinta-2` | #3A4A36 | #A8B5A0 | Texto secundário (7,4:1 / 8,2:1) |
| `--claro` | #5F7A2A | #9DB85A | Preenchimento de barras e chips ativos (não é texto; 3,8:1) |
| `--link` | #4E6620 | #9DB85A | Links e foco (5,1:1 / 7,9:1) |
| `--maduro` | #6B4226 | #C9A55A | Silhueta do charuto, detalhe de força forte |
| `--marca-texto` | #F2DC5D | #F2DC5D | Só para "a verificar" (texto sempre `--tinta` claro: 10,7:1) |

Regras: sem gradiente, sem sombra difusa, sem blur. Profundidade é borda de 1 a 2px em `--tinta`. O amarelo nunca é decoração: ele significa "dado sem fonte".

## Tipografia

- **Barlow Condensed** 500 e 600: títulos, rótulos de ficha, números, chips, navegação. Lembra etiqueta de herbário e régua técnica.
- **Literata** 400 e 600: texto corrido, descrições, guias, glossário.
- Pesos no site todo: 400, 500, 600. Nunca 700.
- Escala (razão 1,25, base 16px): 12 (só meta e legal), 14 (secundário), 16 (corpo), 20, 25, 31, 39, 48 (h1 da home).
- Entrelinha: títulos 1,05 a 1,15; corpo 1,6; meta 1,4.
- Linhas de texto até 68 caracteres (`max-width: 34rem` no corpo).
- Rótulos em caixa normal (sentence case). Nada de caixa alta espaçada.
- Fontes servidas pelo próprio site (@fontsource), com `font-display: swap` e subset latin.

## Espaço e grade

- Escala de 4px: 4, 8, 12, 16, 24, 32, 48, 64.
- Margem lateral: 16px no celular, 24px a partir de 768px, conteúdo até 1280px.
- Três larguras: estreita (375), média (768), larga (1280). Nenhuma outra.
- Celular: uma coluna. Catálogo: 1 coluna em 375, 2 em 768, 3 em 1280. Ficha: prancha em cima no celular, ao lado da tabela no desktop.

## Forma

- Raio 0 em fichas, tabelas e pranchas (papel cortado). Raio 2px só em chips e botões, para não parecer furo.
- Bordas: 2px `--tinta` para contornos de ficha, 1px `#C9CCB4` (escuro: #2E3A31) para divisórias de linha de tabela.

## Componentes

- **Prancha** (`<Prancha>`): SVG gerado de `comprimento_mm` e `bitola`. Escala única no site inteiro (o maior charuto cabe na largura), para comparar tamanho de verdade entre fichas. Forma da cabeça por tipo de vitola (parejo, torpedo, perfecto, chisel). Chamadas com linha fina. Textura de veios por traços, sem imagem.
- **Ficha técnica**: `<table>` real com `<th scope="row">`. Campo "a verificar" vira marca-texto amarelo com botão que explica o que significa.
- **Barra de atributo**: 10 segmentos; nota em meio ponto preenche meio segmento. Número ao lado, sempre visível (a cor não é a única pista).
- **Chip de filtro**: `<button aria-pressed>`, 44px de altura, borda 1,5px; ativo = fundo `--tinta`, texto `--folha`, com um tique.
- **Botões**: primário (fundo `--tinta`, texto `--folha`), secundário (borda), discreto (só texto sublinhado). Estados: hover (fundo `--claro` 15%), foco (anel 2px `--link` com 2px de folga), pressionado (desloca 1px), desabilitado (40%).
- **Verbete**: termo em Barlow 600, definição em Literata, "na prática" em `--tinta-2`.
- **Advertência**: bloco `--tinta` com texto `--folha`, 14px, peso 600, em todo rodapé e em toda ficha.
- **Portão +18**: tela cheia `--papel`, prancha ao fundo, dois botões grandes.

## Ícones e imagens

- Ícones: traço de 1,5px desenhados à mão em SVG, só onde têm função (menu, fechar, filtro, fonte externa). Nada de emoji.
- Nenhuma imagem de marca. Todas as ilustrações são SVG gerados.

## Movimento

Duracões: 100, 150, 200, 300ms. Entrada ease-out, saída ease-in. Só `transform` e `opacity`.

| Momento | O que acontece | Reduzido |
|---|---|---|
| Troca de página | "Queima de folha": a página antiga queima de cima para baixo (máscara com borda irregular) e revela a nova; uma faixa de brasa desce junto com a borda. Ao voltar, queima de baixo para cima. O cabeçalho fica parado e a prancha do cartão voa até a ficha (`view-transition-name` por id). 700ms, exceção documentada: a queima precisa ser lida | Troca instantânea |
| Filtro | Cartões que saem: opacity 150ms ease-in; os que ficam deslizam para a nova posição (FLIP, 200ms); contador troca o número | Troca instantânea, contador anunciado por `aria-live` |
| Barras de nota | Segmentos acendem em sequência, 30ms cada, quando entram na tela (uma vez) | Já aparecem cheias |
| Prancha | Régua e chamadas se desenham (stroke-dashoffset via transform-friendly técnica), 300ms, uma vez | Estática |
| Fumaça da home | Canvas 2D, 3 fios de tinta que sobem e somem; roda 8s após carregar e de novo se o usuário tocar na prancha; pausa fora da tela | Não renderiza |
| Prancha da home | Ao rolar os primeiros 75vh, o charuto queima: a cinza avança do pé até antes do anel, a brasa anda junto e a fumaça nasce dela (scroll-driven, `scaleX`/`translateX`) | Charuto inteiro, sem fumaça |
| Catálogo e listas | Cada ficha entra como carta distribuída na mesa: sobe 48px, vem levemente de lado e com giro de 2° que endireita (scroll-driven `view()`, propriedades `translate`/`rotate` para não brigar com o FLIP) | Estática |
| Barra de leitura | Charuto no topo que queima com o scroll (scroll-driven animation em CSS, `scaleX`) | Barra estática simples |

Timelines vão em variáveis (`--tl-raiz`, `--tl-vista`): o minificador junta `animation-timeline` no atalho `animation`, e o Chrome descarta a regra inteira.

Nenhum loop infinito. Nada depende só de movimento para ter sentido.

## Acessibilidade

WCAG 2.2 AA. Contraste conferido na tabela de cor. Alvos de 44px. Foco visível. HTML semântico. `lang="pt-BR"`. Prancha com `role="img"` e descrição textual gerada ("Robusto de 140 mm e bitola 50").
