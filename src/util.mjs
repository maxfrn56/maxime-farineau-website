/** Petits utilitaires de gabarit — aucune dépendance. */

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Concatène des fragments en ignorant null / false / undefined. */
export const html = (strings, ...values) =>
  strings.reduce((out, str, i) => {
    let v = values[i];
    if (Array.isArray(v)) v = v.join('');
    if (v === null || v === undefined || v === false) v = '';
    return out + str + v;
  }, '');

export const pad2 = (n) => String(n).padStart(2, '0');

/** Tronque proprement une meta description (sans couper un mot). */
export function clip(text, max = 158) {
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:·—-]+$/, '') + '…';
}

/** JSON-LD sûr à injecter dans une balise <script>. */
export const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/** Insécables françaises avant ? ! : ; et dans les guillemets. */
export function typo(text) {
  return String(text)
    .replace(/ ([?!:;])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/ »/g, '\u00a0»');
}
