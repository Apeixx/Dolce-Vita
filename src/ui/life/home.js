import {
  button,
  link,
  page,
  title,
  group,
  row,
  line,
  sub,
  delta,
  need,
  portrait,
  panorama,
  eyebrow,
  displayName,
  schedule,
  fills,
  select,
  count,
  icon,
  sun,
  t,
  l,
  quarter,
  esc,
} from './components.js'
import { money, labels } from '../../content/index.js'
import {
  age,
  npcAge,
  kids,
  level,
  market,
  owns,
  budget,
  ambitions,
  promotion,
  worth,
} from '../../engine/life/economy.js'
import {
  goals,
  backgrounds,
  sign,
  heirShare,
  outingCost,
  outings,
  projectTarget,
} from '../../engine/life/sim.js'
import { stories } from '../../engine/life/events.js'

const navIcons = [
  'BookOpen',
  'BriefcaseBusiness',
  'GraduationCap',
  'Landmark',
  'Armchair',
  'UsersRound',
  'NotebookPen',
]
export function header(s, ui) {
  const tool = (key, label, ic) =>
    button(key, icon(ic, 20), 'tool', '', 'aria-label="' + label + '" title="' + label + '"')
  return `<header><div class="wrap">${button(s ? 'nav:life' : 'nav:create', sun() + 'Dolce Vita', 'brand')}
  <nav>${
    s
      ? Object.entries(t.nav)
          .map(([k, label], i) =>
            s.ended && !['life', 'diary'].includes(k)
              ? ''
              : button(
                  'nav:' + k,
                  icon(navIcons[i], 17) + label,
                  '',
                  '',
                  ui.page === k ? 'aria-current="page"' : ''
                )
          )
          .join('')
      : ''
  }</nav>
  <div class="tools">${tool('audio', labels.sound, ui.prefs.sound ? 'Volume2' : 'VolumeX')}${tool('settings', labels.settings, 'Settings')}</div></div></header>`
}
export function create(u) {
  const c = u.config
  return `<main class="entry wrap"><section class="panel opening">
  ${panorama(c, true)}
  <div class="startGrid"><div><h1>${l.newLife}</h1><p>${l.start}</p>
  <div class="faces">${t.defaults.map((name, i) => select('face', i, portrait(i, 18) + '<span>' + name.split(' ')[0] + '</span>', c.face)).join('')}</div>
  <label>${l.name}<input id="name" required maxlength="32" autocomplete="off" value="${esc(c.name)}"></label>
  <h4>${l.city}</h4><div class="segments">${t.cities.map((name, i) => select('city', i, name, c.city)).join('')}</div></div>
  <div><h3>${icon('KeyRound')}${l.origin}</h3><div class="offers">${backgrounds.map((k, i) => select('background', k, '<b>' + t.origin[k][0] + '</b>' + sub(t.origin[k][1]) + icon(c.background === k ? 'CircleCheck' : ['GraduationCap', 'Route', 'Wallet'][i]), c.background)).join('')}</div>
  <h3>${icon('Compass')}${l.goal}</h3><div class="segments">${goals.map((k) => select('goal', k, t.goals[k][0], c.goal)).join('')}</div>
  ${sub(t.goals[c.goal].slice(1).join(' · '))}
  <div class="actions">${u.previous ? link('return', l.cancel) : ''}${button('begin', l.begin + icon('ArrowRight'), 'primary')}</div></div></div></section></main>`
}
export function sidebar(s, u) {
  const go = (n, label, cls) =>
    button(
      s.event ? 'nav:life' : 'advance:' + n,
      label,
      cls,
      s.event && u.page === 'life' ? l.pending : ''
    )
  return `<aside><section class="panel bio"><div class="identity">${portrait(s.face, age(s))}<div><h2>${displayName(s)}</h2><p>${l.age} ${age(s)} · ${t.cities[s.city]}</p></div></div>
  <div class="details">${line(icon('BriefcaseBusiness', 16) + t.nav.career, t.occupation(s))}
  ${line(icon('House', 16) + l.house, t.places[s.home])}
  ${line(icon('Wallet', 16) + l.balance, money(s.cash))}
  ${line(icon('Landmark', 16) + l.net, money(worth(s)))}</div>
  ${
    s.ended
      ? ''
      : `<div class="week"><div class="row"><h3>${l.day}</h3>${page('week', icon('PencilLine', 17))}</div>${schedule(s)}</div>
  <div class="turn">${line(quarter(s.q), fills(s) + ' ' + s.free + '/2')}
  ${s.event ? button('nav:life', l.pending + icon('ArrowRight'), 'primary', u.page === 'life' ? l.pending : '') : go(1, l.next + icon('ArrowRight'), 'primary')}
  ${s.event ? '' : '<div class="fast">' + go(4, l.year + icon('ChevronsRight', 15), 'link') + go(16, l.years + icon('ChevronsRight', 15), 'link') + '</div>'}</div>`
  }</section>
  ${s.ended ? '' : `<section class="panel thought"><h3>${icon('Feather')}${l.mind}</h3><p>${t.signs[sign(s)]}</p></section>`}
  <div class="saved">${icon(u.saved ? 'CloudCheck' : 'CloudOff', 16)}${u.saved ? labels.saved : labels.unsaved}</div></aside>`
}
function eventCard(s) {
  const [name, body, ...answers] = t.scenes[s.event]
  return `<section class="panel event">${panorama(s)}<div class="reading">${eyebrow(l.chooseLife)}<h1>${name}</h1><p>${body}</p>
   <div class="choices">${answers
     .map(([label], i) => {
       const e = stories[s.event].options[i]
       const ic = e.cash
         ? 'Coins'
         : e.progress
           ? 'GraduationCap'
           : e.friend || e.love || e.children
             ? 'Heart'
             : e.art
               ? 'Feather'
               : 'Compass'
       return button(
         'choice:' + i,
         icon(ic, 20) +
           '<span>' +
           label +
           '</span>' +
           (e.cash ? delta(e.cash) : '') +
           icon('ChevronRight'),
         'choice'
       )
     })
     .join('')}</div></div></section>`
}
const acts = [
  'BriefcaseBusiness',
  'Stethoscope',
  'TrainFront',
  'Paintbrush',
  'UsersRound',
  'Music',
  'GraduationCap',
  'Heart',
]
function activity(s) {
  return group(
    l.use,
    sub(l.openTime) +
      '<div class="events">' +
      outings
        .map((k, i) => {
          const fee = outingCost(s, k)
          const reason =
            need(s, fee, k) ||
            (k === 'show' && s.art < projectTarget(s)
              ? l.gallery
              : k === 'lesson' && !s.school
                ? l.enroll
                : '')
          const extra =
            k === 'show'
              ? s.art + '/' + projectTarget(s)
              : k === 'shift'
                ? delta(owns(s, 'car') || owns(s, 'scooter') ? 765 : 490)
                : fee
                  ? money(fee)
                  : ''
          return button(
            'outing:' + k,
            icon(acts[i], 19) +
              '<div><b>' +
              t.activities[k][0] +
              '</b>' +
              sub(t.activities[k][1]) +
              '</div><small>' +
              extra +
              '</small>',
            'activity',
            reason
          )
        })
        .join('') +
      '</div>',
    '<span>' + fills(s) + count(s) + '</span>'
  )
}
export function journal(s, short = false) {
  const list = s.log.slice().reverse()
  return group(
    short ? l.notes : displayName(s),
    '<ol>' +
      (short ? list.slice(0, 4) : list)
        .map(
          (e) =>
            `<li><h4>${quarter(e.q)} · ${l.age} ${Math.floor((e.q - s.born) / 4)}</h4><p>${t.memory(s, e)}</p></li>`
        )
        .join('') +
      '</ol>',
    short ? page('diary', labels.view + icon('ArrowRight', 16)) : ''
  ).replace('panel sheet', 'panel sheet journal')
}
export function targets(s) {
  const k = s.goal
  return group(
    t.goals[k][0],
    '<div class="aim">' +
      ambitions[k](s)
        .map(
          (yes, i) =>
            '<span class="' +
            (yes || s.achieved.includes(k) ? 'reached' : '') +
            '">' +
            icon(yes || s.achieved.includes(k) ? 'CircleCheck' : 'Target', 18) +
            t.goals[k][i + 1] +
            '</span>'
        )
        .join('') +
      '</div>',
    l.aim
  )
}
export function home(s, u) {
  if (s.ended) return ending(s) + journal(s, true)
  const changes = s.log.filter(
    (e) =>
      e.q >= s.q - (u.span || 0) &&
      [
        'operatingLoss',
        'closure',
        'promotion',
        'degree',
        'choice',
        'lost',
        'eligible',
        'birthday',
        'warning',
        'loss',
        'met',
        'adult',
        'left',
        'arrival',
        'paid',
        'out',
        'symptom',
        'debt',
        'workout',
        'ready',
        'ambition',
        'news',
        'child',
      ].includes(e.id)
  )
  const last = changes.slice(-3)
  const outlook = t.season[market(s.q).id]
  const result = u.span
    ? '<div class="report">' +
      quarter(s.q - u.span) +
      ' → ' +
      quarter(s.q) +
      ' ' +
      delta(u.balance) +
      '</div>'
    : ''
  const summary = `<section class="panel event">${panorama(s)}
    <div class="reading">${eyebrow(t.districts[s.city] + ' · ' + quarter(s.q))}
    <h1>${last.length ? l.brief : outlook[0]}</h1>
    ${last.map((e) => '<p>' + t.memory(s, e) + '</p>').join('')}${result}
    <div class="outlook"><div>${icon('Sun', 20)}<p>${outlook[1]}</p></div>${page('money', delta(budget(s).net) + icon('ChevronRight', 16))}</div>
    <div class="shortcuts">${page('week', icon('CalendarDays') + l.edit)}${page('career', icon('BriefcaseBusiness') + (s.company ? t.venture.business : promotion(s)?.ready ? l.rank : l.job))}${page('school', icon('GraduationCap') + (s.school ? t.degrees[s.school.id] : l.school))}</div></div></section>`
  const report =
    s.event && u.span && last.length
      ? group(l.result, last.map((e) => sub(t.memory(s, e))).join('') + result)
      : ''
  return (
    (s.event ? eventCard(s) : summary) +
    report +
    (s.event ? targets(s) + activity(s) : activity(s) + targets(s)) +
    journal(s, true)
  )
}
function ending(s) {
  return `<section class="panel event">${panorama(s)}<div class="reading">${eyebrow(l.life)}
   <h1>${displayName(s)} · ${2025 + Math.floor(s.born / 4)}–${2025 + Math.floor(s.q / 4)}</h1>
   <p>${t.retrospective(s, age(s), kids(s).length)}</p>
   <div class="details">${line(l.estate, money(Math.max(0, worth(s))))}${line(l.skills, s.degrees.map((id) => t.degrees[id]).join(', ') || '—')}${line(l.done, s.achieved.map((id) => t.goals[id][0]).join(', ') || '—')}</div>
   ${kids(s).some((p) => npcAge(s, p) < 18) ? sub(t.info.small) : ''}<div class="choices">${kids(s)
     .map((p) =>
       button(
         'heir:' + p.id,
         portrait(p.face, npcAge(s, p)) +
           '<span>' +
           l.heirs +
           ' ' +
           t.who(p) +
           ' · ' +
           Math.max(18, npcAge(s, p)) +
           '</span>' +
           money(heirShare(s)) +
           icon('ChevronRight'),
         'choice'
       )
     )
     .join('')}</div>
   <div class="actions">${page('diary', l.legacy)}${button('restart', l.again, 'primary')}</div></div></section>`
}
