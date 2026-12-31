/* Japanese has no spaces, and a browser may end a line inside a word. phrase() puts a mark where a line may end: before a word that starts a new phrase, never before a particle or an ending. */
const words = new Intl.Segmenter('ja', { granularity: 'word' });
const START = /^[\u4E00-\u9FFF々〇\u30A1-\u30FAA-Za-z0-9（「『]/, KANA = /^[\u3041-\u309F]+$/;
const LITTLE = /^(の|は|が|を|も|に|で|と|へ|や|か|ね|よ|から|まで|だけ|など|ほど|より|しか|です|ます|て|た|ない)$/;
export const phrase = (text, mark = '<wbr>') => {
  const s = [...words.segment(text)].map(x => x.segment);
  return s.map((x, i) => {
    const last = s[i - 1] || '', before = s[i - 2] || '', next = s[i + 1] || '';
    if (!last || /^[）」』、。・！？…ー]/.test(x) || /[（「『]$/.test(last) || /^([0-9]+|[おご])$/.test(last)) return x;
    if (/^か$/.test(last) && /[0-9]$/.test(before) || last === 'に' && /間$/.test(before) && /^合/.test(x)) return x;   // 1か月, 間に合う
    const start = START.test(x) || /^[おご]$/.test(x) && /^[\u4E00-\u9FFF]/.test(next) || /^[おご][\u4E00-\u9FFF]/.test(x);   // ご予約, in one piece or in two
    const ok = /[、。・！？]$/.test(last) || KANA.test(last) && start || /^(は|が|を|も|へ|には|では)$/.test(last) && KANA.test(x) && !LITTLE.test(x)
      || /[\u4E00-\u9FFF々]$/.test(last) && /^[\u30A1-\u30FA（]/.test(x) || /[\u30A1-\u30FAー]$/.test(last) && (/^（/.test(x) || /^[\u4E00-\u9FFF]{2}/.test(x));   // ギフト券 stays one word
    return (ok ? mark : '') + x;
  }).join('');
};
