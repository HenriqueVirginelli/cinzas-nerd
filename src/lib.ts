import charutos from './data/charutos.json';

export type Charuto = (typeof charutos)[number];
export const todos = charutos as Charuto[];
export const porId = (id: string) => todos.find((c) => c.id === id);

export const PAISES = [
  { slug: 'cuba', nome: 'Cuba' },
  { slug: 'republica-dominicana', nome: 'República Dominicana' },
  { slug: 'nicaragua', nome: 'Nicarágua' },
  { slug: 'honduras', nome: 'Honduras' },
  { slug: 'brasil', nome: 'Brasil' },
];
export const FORCAS = ['suave', 'suave-média', 'média', 'média-forte', 'forte'];
export const TIPOS: Record<string, string> = { robusto: 'Robusto', corona: 'Corona', toro: 'Toro', torpedo: 'Torpedo e belicoso', figurado: 'Figurado', churchill: 'Churchill', outro: 'Outro' };
export const FAIXAS: Record<string, string> = { 'ate-50': 'Até R$ 50', '50-150': 'R$ 50 a 150', '150-300': 'R$ 150 a 300', 'acima-300': 'Acima de R$ 300', 'sem': 'Sem preço de referência' };
export const CRITERIOS: Record<string, string> = { construcao: 'Construção', queima: 'Queima', complexidade: 'Complexidade', custo_beneficio: 'Custo-benefício' };

export type Forma = 'parejo' | 'torpedo' | 'perfecto' | 'cunha';
export function forma(c: Pick<Charuto, 'tipo' | 'vitolaDescricao'>): Forma {
  const d = c.vitolaDescricao.toLowerCase();
  if (/cunha|chisel/.test(d)) return 'cunha';
  if (/perfecto/.test(d)) return 'perfecto';
  if (c.tipo === 'torpedo' || /torpedo|pir[aâ]mide|belicoso/.test(d)) return 'torpedo';
  return 'parejo';
}

export function tomCapa(capa: string | null): 'escura' | 'clara' | 'media' {
  const t = (capa ?? '').toLowerCase();
  if (/maduro|oscuro|escura|broadleaf|preta/.test(t) && !/natural/.test(t)) return 'escura';
  if (/connecticut|claro/.test(t)) return 'clara';
  return 'media';
}

// Linha que entra no nome: descrições como "linha principal" ou "Línea Clásica" ficam de fora
export const linhaNome = (c: Charuto) => (c.linha && !/^(linha|línea|produção|a verificar)/i.test(c.linha) && !c.vitola.includes(c.linha) ? c.linha : '');
export const marcaCurta = (c: Charuto) => c.marca.replace(/\s*\(.*\)\s*/, '');
export const nomeCompleto = (c: Charuto) => `${marcaCurta(c)} ${linhaNome(c)} ${c.vitola}`.replace(/\s+/g, ' ').trim();
export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const virgula = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const dataBR = (iso: string) => { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }); };
export const pol = (mm: number) => (mm / 25.4).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
export const diametroMm = (bitola: number) => Math.round(bitola * 0.397 * 10) / 10;
export const ancora = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
