/* ---------- icons: inlined Lucide subset (src/00-icons.js), rendered to inline svg ---------- */
import { ICONS } from 'virtual:icons';
import { esc } from './utils.js';

export const _icCache = {};
export function ic(name, size = 16, cls = '') {
  const k = name + '|' + size + '|' + cls;
  if (_icCache[k]) return _icCache[k];
  const inner = ICONS[name] || '<rect x="5" y="5" width="14" height="14" rx="3"/>';
  return (_icCache[k] =
    `<svg class="i ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`);
}
/* Tarhfam brand: bold Latin text wordmark replaces the old SVG logo everywhere. */
export const LOGO_D = '';
export const LOGO = (h = 22) =>
  `<span class="logo brand-text" style="font:800 ${h}px/1 'Geist',system-ui,sans-serif;letter-spacing:-.04em;direction:ltr;display:inline-flex;align-items:center" role="img" aria-label="Tarhfam">Tarhfam</span>`;
export const MARK = (px = 22) =>
  `<span class="brand-text" style="font:800 ${Math.max(9, Math.round(px * 0.58))}px/1 'Geist',system-ui,sans-serif;letter-spacing:-.04em;direction:ltr;color:currentColor;display:inline-flex;align-items:center;line-height:1">Tarhfam</span>`;
export function wsLogo(w, px = 22) {
  return w && w.brand
    ? `<span class="ws-logo brand" style="width:auto;height:${px}px;background:transparent;border-radius:0;display:inline-flex;align-items:center">${MARK(px)}</span>`
    : `<span class="ws-logo" style="--c:${w.c};width:${px}px;height:${px}px;font-size:${Math.max(9, Math.round(px * 0.46))}px">${esc(w.name[0])}</span>`;
}
