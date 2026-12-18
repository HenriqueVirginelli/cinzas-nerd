import test from 'node:test';
import assert from 'node:assert/strict';
import { tipoVitola, tempo, preco, nota, montar, slug, limpo } from '../scripts/build-data.mjs';

test('tipoVitola classifica formatos', () => {
  assert.equal(tipoVitola('toro / robusto extra (vitola de galera Cañonazo)'), 'toro');
  assert.equal(tipoVitola('torpedo / pirâmide'), 'torpedo');
  assert.equal(tipoVitola('petit corona (vitola de galera Mareva)'), 'corona');
  assert.equal(tipoVitola('figurado (cabeça em cunha/chisel)'), 'figurado');
  assert.equal(tipoVitola('robusto curto (rothschild)'), 'robusto');
});

test('tempo lê faixas e ignora "a verificar"', () => {
  assert.deepEqual(tempo('45–60 (James Fox)'), { min: 45, max: 60, texto: '45–60 (James Fox)' });
  assert.equal(tempo('≈ 55 (C.Gars Ltd)').min, 55);
  assert.equal(tempo('a verificar'), null);
});

test('preco extrai valor e faixa', () => {
  assert.deepEqual(preco({ valor: 'R$ 1.305,00 (unidade)', data_consulta: '2026-12-18' }).faixa, 'acima-300');
  assert.equal(preco({ valor: 'R$ 45,00 (R$ 40,50 à vista)' }).valor, 45);
  assert.equal(preco({ valor: '≈ R$ 171,96 por unidade (derivado da caixa)' }).derivado, true);
  assert.equal(preco('a verificar'), null);
});

test('nota pondera só os critérios com dados', () => {
  assert.equal(nota({ construcao: { nota: 8 }, queima: { nota: 6 }, complexidade: null, custo_beneficio: null }), 7);
  assert.equal(nota({ construcao: null, queima: null, complexidade: null, custo_beneficio: null }), null);
});

test('slug remove acentos', () => assert.equal(slug('República Dominicana'), 'republica-dominicana'));

test('todo charuto tem texto, medidas e id único', () => {
  const d = montar();
  assert.ok(d.length >= 20 && d.length <= 30);
  assert.equal(new Set(d.map((x) => x.id)).size, d.length);
  for (const x of d) {
    assert.ok(x.descricao.length > 80, x.id);
    assert.ok(x.comprimentoMm > 80 && x.comprimentoMm < 250, x.id);
    assert.ok(x.bitola >= 30 && x.bitola <= 70, x.id);
    assert.ok(!/comprar|garanta|aproveite|oferta/i.test(x.descricao + x.comoApreciar), `${x.id} usa verbo de compra`);
  }
});


test('limpo tira menções a fontes do texto exibido', () => {
  assert.equal(limpo("médio (James Fox: 'Body: Medium')"), 'médio');
  assert.equal(limpo('Cuba (Vuelta Abajo)'), 'Cuba (Vuelta Abajo)');
  assert.equal(limpo("média-forte ('mittelkräftig', StarkeZigarren)"), 'média-forte');
  assert.equal(limpo('Vuelta Abajo (Pinar del Río) — capa, capote e tripa, segundo James Fox'), 'Vuelta Abajo (Pinar del Río)');
  assert.equal(limpo("Equador (CA); Cigars International lista 'Ecuador Connecticut e Ecuador Sungrown' para a linha"), 'Equador');
  assert.equal(limpo('Habano Oscuro (CI); país Equador (CA)'), 'Habano Oscuro; país Equador');
  assert.equal(limpo('a verificar'), null);
});

test('força exibida é sempre do vocabulário', () => {
  for (const c of montar()) if (c.forca) assert.ok(['suave', 'suave-média', 'média', 'média-forte', 'forte'].includes(c.forca), `${c.id}: ${c.forca}`);
});

test('nenhuma loja brasileira online aparece nas fontes', () => {
  for (const c of montar()) assert.ok(!c.fontes.some((u) => /\.com\.br|charutosetabacos/.test(u)), c.id);
});

test('divergências sem URL solta nem nome de loja brasileira', () => {
  for (const c of montar()) for (const d of c.divergencias) assert.ok(!/https?:|Charutos e Tabacos|\.com\.br/.test(d), `${c.id}: ${d}`);
});
