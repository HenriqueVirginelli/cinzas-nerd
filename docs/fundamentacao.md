# Cinzas Nerd: fundamentação (conteúdo e estrutura)

Versão 1, 18/12/2026. Base: a pesquisa da Fase 1 (`../pesquisa/`).

## 1. Princípios que vêm da lei

A pesquisa jurídica (`../pesquisa/legislacao.md`) define o formato do site:

- **É um almanaque, não uma vitrine.** Nada de "compre", "oferta", "imperdível", "promoção", contagem regressiva ou chamada para consumo. O texto informa e opina.
- **Sem patrocínio, sem permuta e sem afiliado.**
- **Sem links de compra e sem nomes de lojas online** (decidido em 18/12). Cada ficha mostra só a faixa de preço de referência, com a data da consulta.
- **+18 na entrada**, sem gravar data de nascimento (só um "sim, tenho 18" num cookie de sessão, explicando por que perguntamos).
- **Advertência sanitária fixa** no rodapé de toda página e na ficha de cada charuto.
- **Marcas só por nome.** Nada de logo, anel ou foto oficial. As ilustrações são nossas, genéricas (silhueta por vitola).

## 2. Mapa do site

```
/                          Home
/entrada                   Verificação +18 (aparece antes de qualquer página)
/charutos                  Catálogo com filtros
/charutos/[id]             Ficha do charuto
/perfis                    Por onde começar: iniciante, intermediário, avançado
/ocasioes                  Por ocasião
/guias/armazenamento       Guia de armazenamento
/guias/degustacao          Guia de degustação
/glossario                 Glossário nerd
/como-avaliamos            Método de avaliação
/sobre                     Quem escreve, por que existe, aviso legal
/fontes                    Todas as fontes e o que ficou "a verificar"
```

Navegação no celular: barra inferior fixa com 4 itens (Charutos, Guias, Glossário, Mais). No desktop vira cabeçalho.

## 3. Home

Ordem dos blocos, pensada para 375px:

1. **Abertura**: nome, uma frase do que é ("Um almanaque de charutos para quem gosta de saber por que a cinza não cai") e acesso direto ao catálogo.
2. **Por onde começar**: três cartões de perfil (iniciante, intermediário, avançado).
3. **Ficha em destaque**: um charuto por semana, sorteado da lista (determinístico pela data, sem servidor).
4. **Atalhos para os guias**: armazenamento e degustação.
5. **Verbete do dia** do glossário.
6. Rodapé com advertência, aviso legal e link para fontes.

## 4. Catálogo e filtros

- **Filtros:** marca, origem (país), tipo de vitola, força (5 níveis), ocasião, faixa de preço (até R$ 50, R$ 50 a 150, R$ 150 a 300, acima de R$ 300, "sem preço"), nível.
- **Comportamento:** filtros em gaveta inferior no celular, barra lateral no desktop. A URL guarda o estado (`?origem=nicaragua&forca=forte`), então dá para compartilhar uma busca. O contador ("12 charutos") atualiza ao vivo e é anunciado ao leitor de tela.
- **Ordenação:** nota Cinzas, força, bitola, comprimento, preço.
- **Estado vazio:** "Nenhum charuto com esses filtros. Tire a força 'forte' ou a origem 'Brasil' para ver mais." (sugere qual filtro remover, calculado).
- **Cartão do charuto:** silhueta em escala real relativa (o comprimento e a bitola do desenho seguem os dados), marca, vitola, país, barra de força e nota.

## 5. Ficha do charuto

Seções, nesta ordem:

1. **Cabeçalho**: marca, linha, vitola, país. Silhueta em escala com régua (mm e polegadas).
2. **Ficha técnica**: tabela com comprimento, bitola, capa, capote, tripa, força, corpo, tempo de fumo. Cada campo tem um ícone de fonte (abre a URL). Campo sem confirmação aparece como "a verificar", em estilo próprio, nunca vazio.
3. **Descrição**: 80 a 150 palavras, no tom da casa.
4. **Notas de sabor**: chips. Ao tocar, mostram o verbete do glossário ("cedro", "couro").
5. **Avaliação Cinzas**: quatro critérios com nota e uma frase de justificativa cada (seção 6).
6. **Como guardar este**: umidade e cuidados específicos (ex.: capa maduro mais oleosa, figurados frágeis na ponta).
7. **Como apreciar este**: corte sugerido para a vitola, ocasião, harmonização.
8. **Preço de referência**: faixa e data da consulta, com a frase "preço de referência em dezembro de 2026, pode ter mudado". Sem nome de loja e sem link.
9. **Fontes** e divergências entre fontes.
10. **Parecidos**: 3 charutos com perfil próximo (mesma força e notas em comum).
11. Advertência sanitária.

## 6. Sistema de avaliação: Nota Cinzas

**Transparência primeiro:** ninguém do site fumou os charutos para esta versão. A nota é uma síntese declarada de avaliações publicadas (Cigar Aficionado, Halfwheel, Cigar Journal e similares) mais critérios objetivos. A página "Como avaliamos" diz isso com todas as letras. Quando houver degustação própria, a ficha ganha o selo "provado por nós".

| Critério | Peso | O que mede | De onde vem |
|---|---|---|---|
| Construção | 25% | Enrolamento, firmeza, tiragem, ausência de pontos moles | Comentários de construção nas reviews |
| Queima | 25% | Linha de queima reta, cinza firme, quantos retoques precisou | Comentários de queima nas reviews |
| Complexidade | 30% | Quantas notas distintas e se o charuto muda entre os terços | Notas de sabor e descrição de terços nas reviews |
| Custo-benefício | 20% | Qualidade dos três critérios acima dividida pela faixa de preço | Cálculo nosso, preço de referência |

- Escala de 0 a 10, em meio ponto. Nota final é a média ponderada, com uma casa.
- **Âncoras** para não virar chute: 9 a 10 = referência da categoria; 7 a 8,5 = muito bom, sem falha relevante; 5 a 6,5 = correto, com uma falha citada; abaixo de 5 = problema recorrente citado por mais de uma fonte.
- **Justificativa obrigatória**: cada critério tem uma frase e a fonte. Sem fonte para o critério, ele fica "sem dados" e a nota final é calculada só com os outros, com aviso.
- **Custo-benefício** é relativo à categoria: um Dona Flor de R$ 45 compete com charutos até R$ 50, não com um Cohiba.

## 7. Recomendações

**Por perfil** (regra: força + tamanho + preço):

- **Iniciante:** força suave ou suave-média, até 50 minutos, preço baixo ou médio. Texto: o que esperar no primeiro charuto, por que não tragar, como saber se gostou.
- **Intermediário:** média e média-forte, vitolas variadas para comparar capas.
- **Avançado:** forte, ligero alto, figurados, charutos para comparar safras.

**Por ocasião:** café da manhã de domingo (curtos e suaves), depois do almoço, com café, com destilado, fim de semana longo (90 min ou mais), ocasião especial, primeiro charuto de um amigo.

Cada página lista 4 a 6 charutos com uma linha explicando a escolha.

## 8. Guias

**Armazenamento** (tópicos; números com fonte na redação final):
- Por que charuto precisa de umidade: a folha é viva e troca água com o ar.
- Faixa ideal de umidade relativa e temperatura, e o que acontece fora dela.
- Tipos de umidor: caixa de cedro, tupperdor, armário. Por que cedro espanhol.
- Como temperar um umidor novo.
- Umidificação: espuma, gel, pacotes de duas vias.
- Higrômetro: como calibrar (teste do sal).
- Problemas: mofo contra plume (bloom), besouro do tabaco, charuto seco ou úmido demais e como recuperar.
- Clima brasileiro: verão úmido do litoral, ar seco do cerrado.

**Degustação:**
- Cortes: reto, em V, perfurador. Qual combina com cada vitola.
- Acendimento: tostar o pé, chama suave, isqueiro jato vs fósforo de cedro.
- Ritmo: uma tragada por minuto, sem tragar para o pulmão, retro-olfação.
- Os três terços.
- Cinza: quando deixar cair, por que não bater.
- Harmonização: café, rum, uísque, cachaça envelhecida, chocolate amargo, água com gás.
- Como apagar: deixar apagar sozinho.

## 9. Glossário nerd (lista inicial de 40 verbetes)

Anilla, bitola (ring gauge), bloom/plume, box-pressed, capa, capote, cedro espanhol, claro, colorado, corojo, criollo 98, culebra, figurado, foot, galera, habano (semente), higrômetro, ligero, maduro, Mata Fina, Mata Norte, oscuro, parejo, perfecto, pé, pirâmide, retro-olfação, robusto, seco, Sumatra, tercio, torcedor, tripa longa e curta, tupperdor, umidor, Vuelta Abajo, viso, vitola de galera, vitola de salida, volado.

Formato: termo, pronúncia quando útil, definição em 1 a 3 frases, "na prática" (por que importa) e links para charutos que exemplificam.

## 10. Conteúdo de cada charuto (modelo de dados)

O `charutos.json` da pesquisa vira uma content collection do Astro com este esquema (validado no build):

```
id, marca, linha, vitola{nome,tipo}, pais, regiao,
comprimento_mm, bitola, capa, capote, tripa, forca, corpo,
notas_sabor[], tempo_fumo_min{min,max} | "a verificar",
preco_ref{faixa, data, fonte} | null,
ocasioes[], nivel,
avaliacao{construcao, queima, complexidade, custo_beneficio: {nota, justificativa, fonte}},
descricao, como_guardar, como_apreciar,
fontes{campo: url[]}, divergencias[],
```

Qualquer valor "a verificar" é um tipo próprio, não texto solto, para o site mostrar com o estilo certo e a página /fontes listar automaticamente.

## 11. Tom de voz

**Quem fala:** um amigo que leu demais sobre charuto e acha isso engraçado. Sabe a diferença entre ligero e seco, mas explica sem fazer você se sentir burro.

| Somos | Não somos | Exemplo certo | Exemplo errado |
|---|---|---|---|
| Entendidos | Pedantes | "Capa maduro é fermentada por mais tempo, por isso escura e adocicada." | "Como todo conhecedor sabe, o maduro..." |
| Curiosos | Enciclopédicos | "Ninguém sabe ao certo por que se chama 'Robusto'. A gente procurou." | "Robusto: vitola de 124 x 50." (só isso) |
| Bem-humorados | Palhaços | "Bitola 60: menos charuto, mais tora." | "Esse charuto é TOP DEMAIS!!" |
| Honestos | Vendedores | "Dados de construção: a verificar. Não achamos fonte boa." | "Construção impecável!" (sem fonte) |

**Regras práticas:**
- Frases curtas, voz ativa, "você".
- Uma piada por bloco, no máximo. Nenhuma piada em advertência, aviso legal ou +18.
- Proibido: "experiência única", "elevar", "jornada", "universo de sabores", "verdadeira obra-prima", travessões em série, listas de três adjetivos.
- Termos técnicos em itálico na primeira vez e com link para o glossário.
- Nenhum verbo de compra: "comprar", "garanta", "aproveite".

## 12. Microtextos fixos

**Entrada +18**
- Título: "Antes de entrar"
- Texto: "Este site fala de charutos, produto de tabaco. A lei brasileira proíbe a venda para menores de 18 anos, e o conteúdo aqui é só para adultos. Não guardamos sua resposta além desta visita."
- Botões: "Tenho 18 anos ou mais" / "Sou menor de 18"
- Se menor: "Combinado. Volte quando fizer 18. Enquanto isso, que tal um bom livro?" (sem link para o site)

**Advertência fixa (rodapé e fichas)** — texto final depende da redação oficial da IN 332/2024, ainda "a verificar":
- "O Ministério da Saúde adverte: fumar causa câncer, doenças do coração e outras doenças graves. Charuto também faz mal, mesmo sem tragar. Proibida a venda a menores de 18 anos."

**Aviso legal (rodapé e /sobre)**
- "Cinzas Nerd é um projeto pessoal e editorial. Não vendemos, não recebemos de fabricantes ou lojas e não fazemos propaganda. Nomes de marcas pertencem aos donos e aparecem só para identificar o produto. As ilustrações são nossas."

**Campo "a verificar"**
- Rótulo: "a verificar"
- Dica ao tocar: "Não achamos uma fonte confiável para este dado. Sabe de uma? Conte pra gente."

## 13. Decisões que tomei (pode corrigir)

- Nota Cinzas como síntese declarada de reviews, com pesos acima.
- Advertência em toda página, mesmo sem exigência legal expressa para sites.
- +18 sem guardar data de nascimento.
- 40 verbetes no glossário na v1.
- "Ficha da semana" na home sem servidor.
- Sem comentários de leitores na v1 (evita moderação e risco de propaganda de terceiros).
