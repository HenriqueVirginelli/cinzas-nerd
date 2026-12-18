// Junta dados/pesquisa.json (fatos com fonte) e dados/textos.json (texto editorial e notas)
// em src/data/charutos.json, no formato que o site usa. Rode: npm run dados
import { readFileSync, writeFileSync } from 'node:fs';

const AV = 'a verificar';
const pesquisa = JSON.parse(readFileSync(new URL('../dados/pesquisa.json', import.meta.url)));
const textos = JSON.parse(readFileSync(new URL('../dados/textos.json', import.meta.url)));

export const PESOS = { construcao: 0.25, queima: 0.25, complexidade: 0.3, custo_beneficio: 0.2 };
export const FORCAS = ['suave', 'suave-média', 'média', 'média-forte', 'forte'];
const PAISES = { 'Cuba': 'cuba', 'República Dominicana': 'republica-dominicana', 'Nicarágua': 'nicaragua', 'Honduras': 'honduras', 'Brasil': 'brasil' };

export const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const vazio = (v) => v == null || (typeof v === 'string' && v.trim().toLowerCase().startsWith(AV));
const val = (v) => (vazio(v) ? null : v);

// Tira do texto exibido as menções a fontes: elas ficam só na aba Fontes
const FONTE_RE = /\b(CA|CI|Cigar Aficionado|C\.Gars|James Fox|StarkeZigarren|Cigars International|Cigar Country|rauchr|Casa del Puro|JR Cigars|Cigars Direct|cubancigarwebsite|Habanos|segundo)\b|['"]/;
// Divergências aparecem na aba Fontes: sem URL solta e sem nome de loja brasileira
export function textoPublico(t) {
  return String(t).replace(/\s*Fontes?:\s*https?:\/\/\S+(\s*;\s*https?:\/\/\S+)*\.?/g, '').replace(/\bda Charutos e Tabacos\b/g, 'de uma loja brasileira').replace(/\bCharutos e Tabacos\b/g, 'uma loja brasileira').trim();
}
export function limpo(v) {
  if (vazio(v)) return null;
  let s = String(v);
  s = s.replace(/\s*\(([^()]*)\)/g, (m, dentro) => (FONTE_RE.test(dentro) ? '' : m));
  s = s.replace(/\s*[;—]\s*[^;—]*\b(segundo|lista|Cigars International|James Fox|C\.Gars)\b.*$/, '').replace(/,\s*segundo\b.*$/, '');
  s = s.replace(/\s*\b(CA|CI)\b\s*$/, '').replace(/[;,—\s]+$/, '').trim();
  return s || null;
}

export function tipoVitola(t) {
  t = (t || '').toLowerCase();
  if (/torpedo|pir[aâ]mide|belicoso/.test(t)) return 'torpedo';
  if (/perfecto|figurado|chisel|cunha/.test(t)) return 'figurado';
  if (/petit corona|corona/.test(t)) return 'corona';
  if (/churchill/.test(t)) return 'churchill';
  if (/^toro/.test(t) || (/toro/.test(t) && !/robusto/.test(t))) return 'toro';
  if (/robusto|rothschild/.test(t)) return 'robusto';
  return 'outro';
}

export function tempo(t) {
  if (vazio(t)) return null;
  const n = String(t).match(/\d+/g);
  if (!n) return null;
  const [a, b] = [Number(n[0]), Number(n[1] ?? n[0])];
  return { min: a, max: b, texto: String(t) };
}

export function preco(p) {
  if (!p || typeof p !== 'object' || vazio(p.valor)) return null;
  const m = String(p.valor).match(/R\$\s*([\d.]+),(\d{2})/);
  if (!m) return null;
  const v = Number(m[1].replace(/\./g, '') + '.' + m[2]);
  const faixa = v <= 50 ? 'ate-50' : v <= 150 ? '50-150' : v <= 300 ? '150-300' : 'acima-300';
  return { valor: v, faixa, derivado: /derivado/.test(p.valor), data: p.data_consulta };
}

export function nota(aval) {
  let soma = 0, peso = 0;
  for (const [k, w] of Object.entries(PESOS)) if (aval[k]) { soma += aval[k].nota * w; peso += w; }
  return peso ? Math.round((soma / peso) * 10) / 10 : null;
}

// Lojas brasileiras online não aparecem no site (decisão jurídica: sem nomes nem links de lojas)
const LOJAS_BR = /charutosetabacos\.net|comprarcharutos\.com\.br|tabacariacarioca\.com\.br|tabacocia\.com\.br|charutaria\.com\.br/;
function urls(f) { return (Array.isArray(f) ? f : [f]).filter((u) => typeof u === 'string' && u.startsWith('http') && !LOJAS_BR.test(u)); }

function fontesPorCampo(fontes) {
  const campos = { medidas: /dimens|vitola|todos/, capa: /capa|todos/, capote: /capote|todos/, tripa: /tripa|todos/, forca: /forca|todos/, corpo: /corpo|todos/, notas: /notas|todos/, tempo: /tempo|todos/, regiao: /regiao|todos/, preco: /preco|todos/ };
  const out = {};
  for (const [campo, re] of Object.entries(campos)) {
    out[campo] = [...new Set(Object.entries(fontes).filter(([k]) => re.test(k) && !/nao_lida/.test(k)).flatMap(([, v]) => urls(v)))];
  }
  return out;
}

const todas = (fontes) => [...new Set(Object.values(fontes).flatMap(urls))];

function avaliacao(a, fontes) {
  const lista = todas(fontes);
  const out = {};
  for (const k of Object.keys(PESOS)) {
    const c = a?.[k];
    if (!c) { out[k] = null; continue; }
    const [n, justificativa, chave] = c;
    const fonte = chave === 'preco' ? null : lista.find((u) => u.replace(/[^a-z]/g, '').includes(chave)) ?? null;
    out[k] = { nota: n, justificativa, fonte };
  }
  return out;
}

export function montar() {
  return pesquisa.map((x) => {
    const t = textos[x.id];
    if (!t) throw new Error(`Falta texto editorial para ${x.id}`);
    const forca = limpo(x.forca);
    const av = avaliacao(t.aval, x.fontes);
    const bitola = typeof x.bitola === 'number' ? x.bitola : Number(String(x.bitola).match(/\d+/)?.[0]) || null;
    return {
      id: x.id,
      marca: x.marca,
      linha: String(x.linha).replace(/\s*\(.*\)\s*/g, ''),
      vitola: x.vitola.nome,
      vitolaDescricao: x.vitola.tipo,
      tipo: tipoVitola(x.vitola.tipo),
      pais: x.pais,
      paisSlug: PAISES[x.pais] ?? slug(x.pais),
      regiao: limpo(x.regiao),
      comprimentoMm: x.comprimento_mm,
      bitola,
      bitolaAproximada: typeof x.bitola !== 'number',
      capa: limpo(x.capa),
      capote: limpo(x.capote),
      tripa: limpo(x.tripa),
      forca,
      forcaIndice: forca ? FORCAS.indexOf(forca) + 1 : null,
      corpo: limpo(x.corpo),
      notas: x.notas_sabor,
      tempo: tempo(x.tempo_fumo_min),
      preco: preco(x.faixa_preco_brl),
      ocasioes: x.ocasioes,
      nivel: vazio(x.nivel) ? null : String(x.nivel).replace(/\s*\(.*\)/, '').trim(),
      nivelEstimado: /estimad|a verificar/.test(String(x.nivel)),
      descricao: t.descricao,
      comoApreciar: t.como_apreciar,
      avaliacao: av,
      notaCinzas: nota(av),
      criteriosAvaliados: Object.values(av).filter(Boolean).length,
      resumoFontes: x.resumo_avaliacoes,
      divergencias: (x.divergencias ?? []).map(textoPublico),
      fontesCampo: fontesPorCampo(x.fontes),
      fontes: todas(x.fontes),
    };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dados = montar();
  writeFileSync(new URL('../src/data/charutos.json', import.meta.url), JSON.stringify(dados, null, 1) + '\n');
  writeFileSync(new URL('../src/data/glossario.json', import.meta.url), readFileSync(new URL('../dados/glossario.json', import.meta.url)));
  console.log(`${dados.length} charutos gravados em src/data/charutos.json`);
}
