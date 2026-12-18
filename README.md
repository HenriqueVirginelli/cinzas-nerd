# Cinzas Nerd

Almanaque pessoal de charutos: fichas técnicas com fonte para cada dado, Nota Cinzas com critérios explícitos, guias de armazenamento e degustação e um glossário nerd. Site estático em [Astro](https://astro.build), publicado no Netlify.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # testes dos dados
npm run build    # gera dist/
```

## Editar os charutos

Os dados ficam em `dados/`, em JSON:

| Arquivo | O que tem |
|---|---|
| `dados/pesquisa.json` | Os fatos: medidas, capa, capote, tripa, força, notas, preço de referência, e a URL de onde veio cada um. Campo sem fonte leva o texto `"a verificar"`. |
| `dados/textos.json` | O texto editorial de cada charuto (descrição, como apreciar) e as notas de cada critério, no formato `[nota, "justificativa", "chave-da-fonte"]` ou `null` quando não há dado. |
| `dados/glossario.json` | Os verbetes. `ver` lista ids de charutos que exemplificam o termo. |

`npm run dados` (rodado sozinho no `dev` e no `build`) junta os arquivos em `src/data/`. Não edite `src/data/` à mão.

Para adicionar um charuto: crie o objeto em `pesquisa.json` com um `id` novo e o texto em `textos.json` com o mesmo `id`. O build falha se faltar o texto.

## Regras do conteúdo

- Sem links de compra, sem nomes de lojas online e sem verbos de venda (o teste `npm test` barra "comprar", "garanta", "aproveite" e "oferta"). Motivo: Lei 9.294/1996 e RDC Anvisa 840/2023. Ver `docs/legislacao.md`.
- Advertência sanitária em toda página e em toda ficha.
- Verificação de idade na entrada, guardada só na sessão do navegador.
- Nenhuma imagem de marca. As pranchas são SVG gerado a partir das medidas.

## Documentos

- `DESIGN.md`: design system (cores, tipografia, componentes, movimento).
- `docs/fundamentacao.md`: arquitetura, sistema de avaliação, tom de voz.
- `docs/legislacao.md`, `docs/catalogo.md`, `docs/lojas.md`: pesquisa da Fase 1.

## Publicar no Netlify

O `netlify.toml` já tem o comando (`npm run build`) e a pasta (`dist`). No Netlify: Add new site, Import an existing project, escolha este repositório e confirme.
