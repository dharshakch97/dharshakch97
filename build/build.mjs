// Draws the pictures in ../assets. Edit the words here, then run: npm install && npm run build
// Text becomes outlines, because GitHub does not load web fonts inside images.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';
import * as icons from 'simple-icons';

const font = w => {
  const b = readFileSync(new URL(`node_modules/@fontsource/familjen-grotesk/files/familjen-grotesk-latin-${w}-normal.woff`, import.meta.url));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const F = { 500: font(500), 700: font(700) };
const INK = '#1c1a17', CREAM = '#fff6e6', RED = '#ff5a36', GOLD = '#ffc53d', NAVY = '#12304f', SKY = '#8fe3ff';

const width = (s, size, w = 500) => F[w].getAdvanceWidth(s, size);
const text = (s, x, y, size, fill = INK, w = 500) => `<path fill="${fill}" d="${F[w].getPath(s, x, y, size).toPathData(1)}"/>`;
const wrap = (s, size, max) => s.split(' ').reduce((l, word) => {
  const next = l.at(-1) ? `${l.at(-1)} ${word}` : word;
  if (width(next, size) > max) l.push(word); else l[l.length - 1] = next;
  return l;
}, ['']);
const para = (s, x, y, size, max, fill) => wrap(s, size, max).map((l, i) => text(l, x, y + i * size * 1.35, size, fill)).join('');
const rect = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const save = (name, w, h, label, bg, body, css = '') => writeFileSync(new URL(`../assets/${name}.svg`, import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">` +
  `<style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>` +
  `<clipPath id="c"><rect width="${w}" height="${h}" rx="28"/></clipPath><g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</g></svg>\n`);

const shuffled = (n, seed) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// Hero: name, what I do, a shadow figure typing at a desk, and a tile for each interest.
const line2 = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Each picture is drawn in a 64 x 64 box: a = main colour, b = tile colour.
const interests = [
  ['Movies', 'I watch a lot of them', GOLD, INK, (a, b) => rect(4, 26, 56, 34, 6, a) + `<g class="clap"><path d="M5 23L56 9l3 11L8 34z" fill="${a}"/><path d="M17 20l7 9M31 16l7 9M45 12l7 9" stroke="${b}" stroke-width="5"/></g><path d="M27 36v16l14-8z" fill="${b}"/>`],
  ['Code research', 'Always digging deeper', SKY, INK, (a, b) => `<circle cx="27" cy="27" r="23" fill="${a}"/>` + line2('M45 45L59 59', a, 9) + line2('M21 19l-8 8l8 8M33 19l8 8l-8 8', b, 5)],
  ['News', 'Hyderabad, AP, Telangana and India', CREAM, INK, (a, b) => `<path d="M4 8h44v42a8 8 0 0 0 8 8H12a8 8 0 0 1-8-8z" fill="${a}"/><path d="M52 20h8v30a4 4 0 0 1-8 0z" fill="${a}"/>` + rect(11, 16, 14, 14, 2, b) + line2('M31 18h10M31 28h10M12 38h29M12 47h29', b, 4)],
  ['Entertainment', 'What to see and do nearby', '#12304f', CREAM, (a, b) => `<path transform="rotate(-10 32 32)" d="M2 16h60v11a6 6 0 0 0 0 12v11H2V39a6 6 0 0 0 0-12z" fill="${a}"/><path transform="rotate(-10 32 32)" d="M27 21l3.6 8l8.6.9l-6.4 5.8l1.8 8.5l-7.600-4.300l-7.600 4.300l1.800-8.500l-6.400-5.800l8.600-.9z" fill="${b}"/><path transform="rotate(-10 32 32)" d="M48 20v28" stroke="${b}" stroke-width="3" stroke-dasharray="4 4"/>`],
  ['Social apps', 'Seeing what people share', '#ffc4d6', INK, (a, b) => `<path d="M12 4h40a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H30L16 61V48h-4A10 10 0 0 1 2 38V14A10 10 0 0 1 12 4z" fill="${a}"/><path class="beat" d="M32 40C20 31 17 26 17 21a8 8 0 0 1 15-4a8 8 0 0 1 15 4c0 5-3 10-15 19z" fill="${b}"/>`],
  ['Good vibes', 'Anything that feels fun', INK, CREAM, (a, b) => `<path d="M20 12L56 4v40" fill="none" stroke="${a}" stroke-width="7" stroke-linejoin="round"/><path d="M20 12v40" stroke="${a}" stroke-width="7"/><path d="M20 22L56 14" stroke="${a}" stroke-width="7"/><ellipse cx="13" cy="52" rx="11" ry="8.500" fill="${a}"/><ellipse cx="49" cy="44" rx="11" ry="8.500" fill="${a}"/>`],
];
// Drawn in a 520 x 430 box. The figure faces left, towards the laptop.
const desk = (x, y, s) => {
  const SOFT = '#3b352e';
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="270" cy="215" r="205" fill="${GOLD}"/>` +
    `<path class="glow" d="M122 172L272 104L300 250L146 268z" fill="${CREAM}" opacity=".45"/>` +
    // chair
    line2('M412 205C424 250 420 300 404 340', SOFT, 20) + line2('M318 352H408', SOFT, 20) + line2('M366 356V402M318 418L366 400L414 418', SOFT, 11) +
    // legs, body
    line2('M362 326H258L246 408', INK, 42) + line2('M246 412H214', INK, 22) + `<path d="M322 178C352 166 384 186 392 226C400 268 398 312 390 346H326C322 300 306 262 300 226C296 200 304 184 322 178z" fill="${INK}"/>` +
    // head, with hair and headphones
    `<g class="nod"><path d="M352 190L350 152C364 138 368 120 364 100C358 74 334 62 310 68C296 60 280 68 282 82C278 92 280 100 281 108L272 126L281 131L280 139L285 143C284 156 292 162 308 160L312 194z" fill="${INK}"/>` + line2('M322 66C346 70 354 92 346 112', CREAM, 8) + rect(328, 104, 25, 36, 12, CREAM) + '</g>' +
    // laptop, its light, and the desk
    line2('M146 274L120 174', INK, 11) + line2('M146 276H250', INK, 11) +
    rect(20, 283, 300, 16, 8, INK) + line2('M48 296V418', INK, 12) + line2('M294 298V418', INK, 12) +
    // mug
    `<path d="M58 246h36v30a8 8 0 0 1-8 8H66a8 8 0 0 1-8-8z" fill="${INK}"/>` + line2('M58 254c-14-2-14 20 0 18', INK, 6) + `<g class="steam">${line2('M70 234c-7-9 7-13 0-23M84 234c-7-9 7-13 0-23', CREAM, 5)}</g>` +
    // arms
    `<g class="type b">${line2('M334 262L238 266', INK, 24)}</g>` + line2('M344 212L338 264', SOFT, 32) + `<g class="type">${line2('M338 264L228 266', SOFT, 25)}</g></g>`;
};
function hero(name, W, H, narrow) {
  const pad = narrow ? 24 : 40, gap = narrow ? 12 : 16, tw = (W - 2 * pad - gap * 2) / 3, th = narrow ? 136 : 100, y0 = H - pad - 2 * th - gap;
  const tiles = interests.map(([t, note, bg, fg, art], i) => {
    const x = pad + (i % 3) * (tw + gap), y = y0 + Math.floor(i / 3) * (th + gap);
    if (narrow) return rect(x, y, tw, th, 20, bg) + `<g transform="translate(${x + tw / 2 - 30} ${y + 20}) scale(.94)">${art(fg, bg)}</g>` + text(t, x + tw / 2 - width(t, 23, 700) / 2, y + 114, 23, fg, 700);
    const top = y + (wrap(note, 19, tw - 108).length > 1 ? 34 : 46);
    return rect(x, y, tw, th, 20, bg) + `<g transform="translate(${x + 20} ${y + 23}) scale(.84)">${art(fg, bg)}</g>` + text(t, x + 94, top, 26, fg, 700) + para(note, x + 94, top + 25, 19, tw - 108, fg);
  }).join('');
  const line = 'Full stack engineer in Hyderabad, building APIs, web apps and the systems behind them.';
  const words = narrow ? text('Dharshak', 32, 118, 114, INK, 700) + para(line, 38, 178, 31, 530, INK)
    : text('Dharshak', 38, 158, 132, INK, 700) + para(line, 46, 214, 31, 560, INK);
  const css = '.type{transform-origin:338px 264px;animation:type .5s ease-in-out infinite alternate}.b{animation-delay:-.25s}@keyframes type{from{transform:rotate(-1.5deg)}to{transform:rotate(4deg)}}' +
    '.nod{transform-origin:334px 180px;animation:nod 2s ease-in-out infinite alternate}@keyframes nod{from{transform:rotate(-2deg)}to{transform:rotate(4deg)}}' +
    '.glow{animation:glow 3s ease-in-out infinite alternate}@keyframes glow{from{opacity:.3}to{opacity:.6}}' +
    '.steam{animation:steam 3s ease-out infinite}@keyframes steam{0%{transform:translateY(8px);opacity:0}40%{opacity:1}100%{transform:translateY(-14px);opacity:0}}' +
    '.clap{transform-origin:8px 32px;animation:clap 4s ease-in-out infinite}@keyframes clap{0%,70%,86%,100%{transform:none}78%{transform:rotate(-16deg)}}' +
    '.beat{transform-origin:32px 26px;animation:beat 1.6s ease-in-out infinite}@keyframes beat{0%,50%,100%{transform:none}25%{transform:scale(1.18)}}';
  save(name, W, H, `Dharshak. ${line} Interests: ${interests.map(i => i[0]).join(', ')}`, RED, desk(narrow ? 110 : 740, narrow ? 258 : 14, narrow ? 0.74 : 0.75) + words + tiles, css);
}
hero('hero', 1200, 600, false);
hero('hero-narrow', 600, 910, true);

const tag = (s, x, y, size, fg, bg) => rect(x, y, width(s, size) + size * 1.5, size * 1.9, size * 0.95, bg) + text(s, x + size * 0.75, y + size * 1.28, size, fg);
const tags = (list, x, y, size, fg, bg) => list.map(s => { const o = tag(s, x, y, size, fg, bg); x += width(s, size) + size * 1.5 + 10; return o; }).join('');

// Project cards are 540 x 500 and shown 270 wide, so three fit in a row and phones stack them.
const project = (name, title, about, list, bg, fg, tagFg, tagBg, art, css) => save(name, 540, 500, `${title}. ${about}`, bg,
  art + text(title, 28, 66, 48, fg, 700) + para(about, 30, 106, 27, 484, fg) + tags(list, 30, 162, 21, tagFg, tagBg), css);

// oneLauncher: the real home screen on a TV.
const shot = readFileSync(new URL('launcher.jpg', import.meta.url)).toString('base64');
const tv = (x, y, w) => {
  const h = w * 9 / 16, b = w * 0.012;
  return `<ellipse cx="${x + w / 2}" cy="${y + h + w * 0.075}" rx="${w * 0.42}" ry="${w * 0.014}" fill="#0b2038"/>` +
    `<path d="M${x + w * 0.2} ${y + h}l${-w * 0.045} ${w * 0.075}h${w * 0.022}l${w * 0.05} ${-w * 0.075}zM${x + w * 0.8} ${y + h}l${w * 0.045} ${w * 0.075}h${-w * 0.022}l${-w * 0.05} ${-w * 0.075}z" fill="#05101d"/>` +
    rect(x - b, y - b, w + 2 * b, h + 2.6 * b, b * 1.2, '#05101d') +
    `<path d="M${x} ${y - b + 1.5}h${w}" stroke="#4d6a88" stroke-width="2"/>` +
    `<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/jpeg;base64,${shot}"/>`;
};
const L = 'An Android TV home screen you set up from your phone.';
project('onelauncher', 'oneLauncher', L, ['React Native', 'Kotlin'], NAVY, CREAM, NAVY, SKY, rect(0, 452, 540, 48, 0, '#0e2742') + tv(66, 224, 408));

// Drop: its own window, with a file falling into the drop area.
const app = (x, y, w) => {
  const s = w / 480, u = (dx, dy, dw, dh, r, f, m) => rect(x + dx * s, y + dy * s, dw * s, dh * s, r * s, f, m), t = (str, dx, dy, z, f, wt) => text(str, x + dx * s, y + dy * s, z * s, f, wt);
  const entry = (dy, body, tagsLine, pin) => u(18, dy, 444, 84, 12, '#262626', `stroke="${pin ? '#d4a017' : '#3a3a3a'}" stroke-width="${2 * s}"`) + t(body, 36, dy + 37, 21, '#f0f0f0') + t(tagsLine, 36, dy + 65, 17, '#7fb2ea') + (pin ? t('Pinned', 392, dy + 65, 17, '#e3b53a') : '');
  return u(10, 14, 480, 460, 18, '#5cc3e6') + u(0, 0, 480, 460, 18, '#1a1a1a') +
    [['#ff5f57', 26], ['#febc2e', 48], ['#28c840', 70]].map(([f, cx]) => `<circle cx="${x + cx * s}" cy="${y + 27 * s}" r="${7 * s}" fill="${f}"/>`).join('') + t('Drop', 219, 34, 20, '#b5b5b5', 700) +
    u(18, 56, 444, 96, 12, '#1f2a3f', `stroke="#5a92f5" stroke-width="${2.5 * s}" stroke-dasharray="${9 * s} ${7 * s}"`) + t('Drag files here to save them', 118, 111, 20, '#8db4ff') +
    entry(168, 'docker compose up -d', 'docker, commands', true) + entry(264, 'Ideas for the weekend build', 'notes', false) + entry(360, 'wallpaper.png', 'files', false);
};
const file = (x, y, s) => `<g class="fall"><g transform="translate(${x} ${y}) rotate(-9) scale(${s})"><path d="M8 10h66l30 30v96a10 10 0 0 1-10 10H8a10 10 0 0 1-10-10V20A10 10 0 0 1 8 10z" fill="#4bb3d8"/><path d="M0 0h66l30 30v96a10 10 0 0 1-10 10H0a10 10 0 0 1-10-10V10A10 10 0 0 1 0 0z" fill="#fff"/><path d="M66 0l30 30H72a6 6 0 0 1-6-6z" fill="#c8dde6"/><path d="M8 54h70M8 74h70M8 94h44" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g></g>`;
const D = 'A desktop drop box for snippets, notes and files.';
const fall = '.fall{animation:fall 5s cubic-bezier(.45,0,.3,1) infinite}@keyframes fall{0%{transform:translate(0,-190px)}38%,82%{transform:none;opacity:1}95%{transform:translateY(26px);opacity:0}100%{transform:translate(0,-190px);opacity:0}}';
project('drop', 'Drop', D, ['Electron', 'SQLite', 'Express'], SKY, INK, SKY, INK, app(56, 232, 410) + file(432, 214, 0.8), fall);

// Sorting visualizer: five algorithms, the same list, each stopped after the same number of comparisons.
const N = 32, STOP = 110, STOPPED = Symbol('stopped');
const runs = {
  Bubble(a, lt) { for (let i = a.length - 1; i > 0; i--) for (let j = 0; j < i; j++) if (lt(a[j + 1], a[j])) [a[j], a[j + 1]] = [a[j + 1], a[j]]; },
  Insertion(a, lt) { for (let i = 1; i < a.length; i++) for (let j = i; j > 0 && lt(a[j], a[j - 1]); j--) [a[j], a[j - 1]] = [a[j - 1], a[j]]; },
  Selection(a, lt) { for (let i = 0; i < a.length; i++) { let m = i; for (let j = i + 1; j < a.length; j++) if (lt(a[j], a[m])) m = j; [a[i], a[m]] = [a[m], a[i]]; } },
  Merge(a, lt) {
    const go = (l, r) => {
      if (r - l < 2) return;
      const m = (l + r) >> 1; go(l, m); go(m, r);
      const out = []; let i = l, j = m;
      while (i < m && j < r) out.push(lt(a[j], a[i]) ? a[j++] : a[i++]);
      while (i < m) out.push(a[i++]);
      while (j < r) out.push(a[j++]);
      out.forEach((v, k) => { a[l + k] = v; });
    };
    go(0, a.length);
  },
  Quick(a, lt) {
    const go = (l, r) => {
      if (l >= r) return;
      const p = a[r]; let i = l;
      for (let j = l; j < r; j++) if (lt(a[j], p)) { [a[i], a[j]] = [a[j], a[i]]; i++; }
      [a[i], a[r]] = [a[r], a[i]]; go(l, i - 1); go(i + 1, r);
    };
    go(0, a.length - 1);
  },
};
const partial = fn => {
  const a = shuffled(N, 4242); let c = 0;
  try { fn(a, (p, q) => { if (c++ >= STOP) throw STOPPED; return p < q; }); } catch (e) { if (e !== STOPPED) throw e; }
  return a;
};
const lanes = (x, y, w, h, label, z) => Object.entries(runs).map(([name, fn], k) => {
  const top = y + k * h, step = (w - label) / N;
  return text(name, x, top + h * 0.74, z, INK, 700) + partial(fn).map((v, i) => {
    const bh = h * 0.8 * (0.12 + 0.88 * (v + 1) / N);
    return rect((x + label + i * step).toFixed(1), (top + h * 0.82 - bh).toFixed(1), (step * 0.76).toFixed(1), bh.toFixed(1), 2.5, v === i ? RED : INK);
  }).join('');
}).join('');
const S = 'Five algorithms race to sort one list. Red means in place.';
project('sorting', 'Sorting visualizer', S, ['JavaScript', 'Live demo'], GOLD, INK, GOLD, INK, lanes(30, 226, 480, 51, 122, 23));

// LeetCode by company: a search box and a problem list.
project('leetcode', 'LeetCode by company', 'Browse coding problems by the company that asks them.', ['TypeScript', 'Tailwind', 'Live demo'], RED, INK, CREAM, INK,
  rect(40, 226, 476, 300, 22, '#c93a1a') + rect(32, 220, 476, 300, 22, CREAM) + rect(52, 238, 436, 48, 24, '#fff') +
  `<circle cx="78" cy="260" r="9" fill="none" stroke="${INK}" stroke-width="4"/><path d="M85 267l8 8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` + text('Search companies', 106, 270, 23, '#6e6558') +
  [['Two Sum', 'Easy', SKY], ['LRU Cache', 'Medium', GOLD], ['Word Ladder II', 'Hard', '#ffc4d6']].map(([t, d, c], i) => text(t, 56, 334 + i * 60, 26, INK, 700) + tag(d, 484 - width(d, 20) - 30, 307 + i * 60, 20, INK, c) + (i < 2 ? rect(52, 354 + i * 60, 436, 3, 0, '#eadcc2') : '')).join(''));

// Notes: Markdown on the left, the finished note on the right.
project('notes', 'Notes', 'Write in Markdown, then preview the finished note.', ['React', 'Markdown'], INK, CREAM, INK, CREAM,
  rect(32, 222, 232, 300, 20, '#35302a') + rect(276, 222, 232, 300, 20, CREAM) +
  ['# Weekend', '- Watch a movie', '- **Try** Docker', '- Fix the bug'].map((t, i) => text(t, 50, 268 + i * 50, 24, i ? '#d9cdb8' : GOLD)).join('') + '<rect class="caret" x="184" y="398" width="4" height="26" fill="#ffc53d"/>' +
  text('Weekend', 296, 272, 34, INK, 700) + ['Watch a movie', 'Try Docker', 'Fix the bug'].map((t, i) => `<circle cx="302" cy="${310 + i * 50}" r="5" fill="${RED}"/>` + (i === 1 ? text('Try', 318, 368, 24, INK, 700) + text('Docker', 318 + width('Try ', 24, 700), 368, 24, INK) : text(t, 318, 318 + i * 50, 24, INK))).join(''),
  '.caret{animation:caret 1.1s steps(2,jump-none) infinite}@keyframes caret{from{opacity:1}to{opacity:0}}');

// Stash: the three videos from its icon, popping out of a folder.
{
  const PINK = '#ffc4d6', BERRY = '#a3123f';
  const defs = `<linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2fc0"/><stop offset=".55" stop-color="#d6246f"/><stop offset="1" stop-color="#f0642b"/></linearGradient>`;
  const clip = (cx, base, deg, fill, k) => `<g transform="translate(${cx} ${base}) rotate(${deg})"><g class="p${k}">${rect(-62, -330, 124, 230, 28, fill, 'stroke="#fff" stroke-width="9"')}<path transform="translate(0 -228) rotate(${-deg})" d="M-15 -21L22 0L-15 21Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/></g></g>`;
  // Drawn in a 480 x 400 box.
  const art = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<path d="M20 190a20 20 0 0 1 20-20h120l30 32h250a20 20 0 0 1 20 20v170H20z" fill="#7d0b2f"/>` +
    '<clipPath id="f"><path d="M-60-60h600v440h-600z"/></clipPath><g clip-path="url(#f)">' + clip(170, 400, -17, '#e0002d', 1) + clip(310, 400, 17, '#14191f', 3) + clip(240, 384, 0, 'url(#ig)', 2) + '</g>' +
    `<path d="M4 262a18 18 0 0 1 18-18h436a18 18 0 0 1 18 18l-14 122a18 18 0 0 1-18 16H36a18 18 0 0 1-18-16z" fill="${BERRY}"/><path d="M22 246h436" stroke="#d8447a" stroke-width="3" stroke-linecap="round"/>` +
    text('~/Movies/Stash', 240 - width('~/Movies/Stash', 34, 700) / 2, 336, 34, '#fff', 700) + '</g>';
  const css = '.p1,.p2,.p3{animation:pop 6s cubic-bezier(.3,1.3,.5,1) infinite}.p2{animation-delay:.25s}.p3{animation-delay:.5s}@keyframes pop{0%,6%{transform:translateY(190px)}16%,86%{transform:none}96%,100%{transform:translateY(190px)}}';
  const T = 'Save YouTube, Instagram and X videos to your own device.';
  project('stash', 'Stash', T, ['TypeScript', 'React', 'Docker'], PINK, INK, PINK, INK, defs + art(116, 222, 0.64), css);
}

// Backend: how the tools fit together. Dots move along each line in the direction things travel.
{
  const BLUE = '#1585b5', AMBER = '#c98500', SAND = '#f6e6c8';
  const icon = (key, x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s / 24})" fill="${fill}" d="${icons[key].path}"/>`;
  const wire = (d, c, cls) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" opacity=".35"/><path class="${cls}" d="${d}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 48"/>`;
  const node = (key, name, note, x, y, w, h, bg, fg, z) => rect(x, y, w, h, 20, bg) + icon(key, x + 20, y + 20, z * 1.55, fg) + text(name, x + 32 + z * 1.55, y + 20 + z * 1.12, z, fg, 700) + para(note, x + 20, y + 32 + z * 2.45, z * 0.8, w - 34, fg);
  const box = (x, y, w, h, z) => {
    const step = (h - z * 5.6) / 3;
    return rect(x, y, w, h, 24, INK) + icon('siDocker', x + 24, y + 20, z * 1.5, SKY) + text('Docker container', x + 36 + z * 1.5, y + 20 + z * 1.1, z, SKY, 700) +
      icon('siNodedotjs', x + 24, y + z * 3.3, z * 1.5, GOLD) + text('Node.js and Express', x + 36 + z * 1.5, y + z * 4.4, z, GOLD, 700) +
      ['Check who is asking', 'Run the business logic', 'Read and write data'].map((s, i) => rect(x + 20, y + z * 5.5 + i * step, w - 40, step - 12, 14, '#35322d') + text(s, x + 40, y + z * 5.5 + i * step + (step - 12) / 2 + z * 0.32, z * 0.92, CREAM)).join('');
  };
  const cloud = (x, y, w, h, tx, ty) => rect(x, y, w, h, 32, SAND) + icon('siAmazonwebservices', tx, ty, 58, INK);
  const css = '.in,.ship,.watch{animation:go 1.6s linear infinite}.ship{animation-duration:2.6s}.watch{animation-duration:2.1s}@keyframes go{from{stroke-dashoffset:48}to{stroke-dashoffset:0}}';
  const A = 'How a backend fits together: a React app calls a Node.js and Express API in a Docker container on AWS, backed by PostgreSQL and MongoDB. GitHub Actions ships it. Prometheus and Grafana watch it.';

  save('backend', 1200, 610, A, CREAM,
    cloud(372, 24, 804, 412, 1096, 30) +
    wire('M280 110H430', BLUE, 'ship') + wire('M280 320H430', RED, 'in') +
    wire('M770 335H815V160H870', RED, 'in') + wire('M770 335H870', RED, 'in') +
    wire('M530 400V515H600', AMBER, 'watch') + wire('M850 515H900', AMBER, 'watch') +
    node('siGithubactions', 'GitHub Actions', 'Tests, builds and ships each push', 24, 40, 270, 140, SKY, INK, 26) +
    node('siReact', 'React', 'Sends the request, shows the answer', 24, 250, 270, 140, RED, INK, 26) +
    box(424, 44, 352, 372, 26) +
    node('siPostgresql', 'PostgreSQL', 'Data with clear relations', 864, 100, 284, 120, '#fff', INK, 26) +
    node('siMongodb', 'MongoDB', 'Data that changes shape', 864, 275, 284, 120, '#fff', INK, 26) +
    text('Written in', 26, 478, 25, INK, 700) + ['TypeScript', 'JavaScript'].map((s, i) => icon(i ? 'siJavascript' : 'siTypescript', 26, 496 + i * 42, 32, INK) + text(s, 70, 521 + i * 42, 25, INK)).join('') +
    node('siPrometheus', 'Prometheus', 'Collects the metrics', 594, 456, 260, 118, GOLD, INK, 26) +
    node('siGrafana', 'Grafana', 'Shows what is off', 892, 456, 260, 118, GOLD, INK, 26), css);

  save('backend-narrow', 600, 1370, A, CREAM,
    cloud(20, 250, 560, 800, 500, 262) +
    wire('M154 200V330', BLUE, 'ship') + wire('M446 200V330', RED, 'in') +
    wire('M154 760V850', RED, 'in') + wire('M446 760V850', RED, 'in') +
    wire('M300 760V1110H154V1160', AMBER, 'watch') + wire('M280 1235H320', AMBER, 'watch') +
    node('siGithubactions', 'Actions', 'Tests, builds and ships each push', 24, 28, 264, 176, SKY, INK, 29) +
    node('siReact', 'React', 'Sends the request, shows the answer', 312, 28, 264, 176, RED, INK, 29) +
    box(44, 326, 512, 440, 31) +
    node('siPostgresql', 'PostgreSQL', 'Data with clear relations', 44, 846, 240, 176, '#fff', INK, 29) +
    node('siMongodb', 'MongoDB', 'Data that changes shape', 316, 846, 240, 176, '#fff', INK, 29) +
    node('siPrometheus', 'Prometheus', 'Collects the metrics', 24, 1156, 264, 176, GOLD, INK, 29) +
    node('siGrafana', 'Grafana', 'Shows when something is off', 312, 1156, 264, 176, GOLD, INK, 29), css);
}

// Tools
const stack = [['Node.js', 'siNodedotjs'], ['Express', 'siExpress'], ['TypeScript', 'siTypescript'], ['JavaScript', 'siJavascript'], ['Python', 'siPython'],
  ['Java', 'siOpenjdk'], ['React', 'siReact'], ['Tailwind CSS', 'siTailwindcss'], ['PostgreSQL', 'siPostgresql'], ['MongoDB', 'siMongodb'],
  ['Docker', 'siDocker'], ['AWS', 'siAmazonwebservices'], ['GitHub Actions', 'siGithubactions'], ['Prometheus', 'siPrometheus'], ['Grafana', 'siGrafana']];
const grid = (cols, W, cell, z, ic) => stack.map(([label, key], i) => {
  if (!icons[key]) throw new Error(`No icon: ${key}`);
  const cw = (W - 80) / cols, x = 40 + (i % cols) * cw, y = 34 + Math.floor(i / cols) * cell;
  return `<path transform="translate(${x + cw / 2 - ic / 2} ${y + 10}) scale(${ic / 24})" fill="${[GOLD, SKY, RED][Math.floor(i / 5)]}" d="${icons[key].path}"/>` + text(label, x + cw / 2 - width(label, z) / 2, y + ic + 44, z, CREAM);
}).join('');
const label = `Tools: ${stack.map(s => s[0]).join(', ')}`;
save('tools', 1200, 350, label, INK, grid(5, 1200, 100, 23, 40));
save('tools-narrow', 600, 640, label, INK, grid(3, 600, 118, 25, 44));

// Link buttons
for (const s of ['Portfolio', 'LinkedIn', 'X', 'Instagram', 'dev.to']) {
  const w = Math.round(width(s, 20, 700) + 44);
  writeFileSync(new URL(`../assets/link-${s.toLowerCase().replace('.', '')}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="44" viewBox="0 0 ${w} 44" role="img" aria-label="${s}">${rect(0, 0, w, 44, 22, GOLD)}${text(s, 22, 29, 20, INK, 700)}</svg>\n`);
}
