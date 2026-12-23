/**
 * uz-alifbo-ios-shortcut — Scriptable / iOS Shortcuts JavaScript moduli
 * O'RQ-1184 (21.10.2026) — Eski <-> Yangi o'zbek lotin alifbosi
 */

function eskiToYangi(text) {
  if (!text) return '';
  const protectedTokens = [];
  let res = String(text).replace(/(https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/gi, (m) => {
    const key = `\u0000${protectedTokens.length}\u0000`;
    protectedTokens.push(m);
    return key;
  });

  const ap = "['‘’ʻʼ`′]";
  res = res
    .replace(new RegExp(`O${ap}`, 'g'), 'Ö')
    .replace(new RegExp(`o${ap}`, 'g'), 'ö')
    .replace(new RegExp(`G${ap}`, 'g'), 'Ğ')
    .replace(new RegExp(`g${ap}`, 'g'), 'ğ')
    .replace(/SH/g, 'Ş')
    .replace(/Sh/g, 'Ş')
    .replace(/sh/g, 'ş')
    .replace(/CH/g, 'Ç')
    .replace(/Ch/g, 'Ç')
    .replace(/ch/g, 'ç');

  return res.replace(/\u0000(\d+)\u0000/g, (_, idx) => protectedTokens[Number(idx)]);
}

function isUpper(ch) {
  return Boolean(ch && ch === ch.toUpperCase() && ch !== ch.toLowerCase());
}

function yangiToEski(text) {
  if (!text) return '';
  let res = String(text)
    .replace(/Ö/g, 'Oʻ')
    .replace(/ö/g, 'oʻ')
    .replace(/Ğ/g, 'Gʻ')
    .replace(/ğ/g, 'gʻ')
    .replace(/ş/g, 'sh')
    .replace(/ç/g, 'ch');

  let out = '';
  for (let i = 0; i < res.length; i++) {
    const ch = res[i];
    if (ch === 'Ş' || ch === 'Ç') {
      const prev = i > 0 ? res[i - 1] : '';
      const next = i < res.length - 1 ? res[i + 1] : '';
      const allCaps = isUpper(next) || isUpper(prev);
      out += ch === 'Ş' ? (allCaps ? 'SH' : 'Sh') : (allCaps ? 'CH' : 'Ch');
    } else {
      out += ch;
    }
  }
  return out;
}

// Scriptable orqali iOS Shortcuts'dan chaqirilganda:
if (typeof args !== 'undefined' && typeof Script !== 'undefined') {
  const input = (args.shortcutParameter || args.plainTexts?.[0] || Pasteboard.paste() || '').toString();
  const mode = (args.queryParameters?.mode || 'auto').toLowerCase();
  const hasNew = /[ÖöĞğŞşÇç]/.test(input);
  const result = mode === 'toOld' ? yangiToEski(input)
    : mode === 'toNew' ? eskiToYangi(input)
    : (hasNew ? yangiToEski(input) : eskiToYangi(input));
  Pasteboard.copy(result);
  Script.setShortcutOutput(result);
  Script.complete();
}
