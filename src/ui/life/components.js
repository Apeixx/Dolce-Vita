import { icon, sun } from '../icons.js'
import { life as t, quarter, signed } from '../../content/index.js'
import { age } from '../../engine/life/economy.js'
export { icon, sun, t, quarter }
export const l = t.copy
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export function button(id, content, cls = 'secondary', reason = '', attrs = '') {
  return `<button type="button" data-move="${id}" class="${cls}" ${reason ? 'disabled title="' + esc(reason) + '"' : ''} ${attrs}>${content}</button>`
}
export const link = (id, label) => button(id, label, 'link')
export const page = (id, label) => link('nav:' + id, label)
export const title = (label, extra = '') => `<div class="row"><h2>${label}</h2>${extra}</div>`
export const group = (label, content, extra = '') =>
  `<section class="panel sheet">${title(label, extra)}${content}</section>`
export const line = (name, value) =>
  `<div class="line"><span>${name}</span><strong>${value}</strong></div>`
export const sub = (v) => `<p class="hint">${v}</p>`
export const eyebrow = (v) => `<div class="tag">${sun()}${v}</div>`
export const row = (name, meta, action = '', art = '') =>
  `<div class="listing">${art ? '<div class="symbol">' + icon(art, 21) + '</div>' : ''}<div class="describe"><strong>${name}</strong>${meta ? sub(meta) : ''}</div>${action}</div>`
export const delta = (n) => `<span class="${n < 0 ? 'minus' : 'plus'}">${signed(n)}</span>`
export const need = (s, cost = 0, use = '') =>
  cost > 0 && s.cash < cost
    ? l.cost
    : use && s.used.includes(use)
      ? l.used
      : use && !s.free
        ? l.wait
        : ''
export const portrait = (face, years) =>
  `<span class="personArt" style="--x:${face};--y:${years < 16 ? 0 : years < 38 ? 1 : years < 66 ? 2 : 3}"></span>`
export function panorama(s, creation = false) {
  return `<div class="panorama coast${s.city}"><span class="date">${icon('CalendarDays', 16)}${creation ? '2025' : quarter(s.q)}</span><div class="place">${icon('MapPin', 16)}${t.cities[s.city]}, ${l.italy}</div></div>`
}
export const miniIcons = {
  work: 'BriefcaseBusiness',
  study: 'BookOpen',
  friends: 'Heart',
  exercise: 'Footprints',
  rest: 'Moon',
  create: 'Paintbrush',
}
export const schedule = (s) =>
  button(
    'nav:week',
    s.week
      .map(
        (k, i) =>
          `<span title="${t.days[k][0]}">${t.routineDays[i][0]}<i class="${k}">${icon(miniIcons[k], 16)}</i></span>`
      )
      .join(''),
    'mini',
    '',
    'aria-label="' + l.edit + '"'
  )
export const displayName = (s) => esc(t.full(s))
export const count = (s) => s.free + ' ' + (s.free === 1 ? l.action : l.actions)
export const select = (id, value, label, selected, cls = '') =>
  button(id + ':' + value, label, 'pick ' + cls, '', 'aria-pressed="' + (selected === value) + '"')
export const fills = (s) =>
  `<span class="slots" title="${count(s)}"><i class="${s.free > 0 ? 'lit' : ''}"></i><i class="${s.free > 1 ? 'lit' : ''}"></i></span>`
