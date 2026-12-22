import { age, year, cast, lives, world, activities, budget, children } from '../engine/world.js'
import { current, sign, isFirst, nextChapter } from '../engine/game.js'
import {
  labels as l,
  days,
  habits,
  stories,
  jobs,
  names,
  people,
  ties,
  money,
  signed,
  quarter,
  signs,
  weather,
  notes,
  remembrance,
} from '../content/index.js'
import { icon, sun, sprig } from './icons.js'

const habitsArt = {
  work: 'BriefcaseBusiness',
  family: 'Heart',
  craft: 'Feather',
  walk: 'Footprints',
  rest: 'Moon',
}
const nav = { story: 'BookOpen', routine: 'CalendarDays', people: 'UsersRound', journal: 'NotebookPen' }
const btn = (action, label, cls = '', attrs = '') =>
  `<button class="${cls}" data-action="${action}" ${attrs}>${label}</button>`
const tool = (action, name, label) =>
  btn(action, icon(name, 20), 'tool', `aria-label="${label}" title="${label}"`)
const line = (label, value) => `<div class="line"><span>${label}</span><strong>${value}</strong></div>`
const back = () => btn('story', icon('ArrowLeft', 16) + l.life, 'link')
function face(s, id = s.who) {
  const a = age(s, id)
  const phase = a < 6 ? 0 : a < 14 ? 1 : a < 27 ? 2 : a < 46 ? 3 : a < 68 ? 4 : 5
  return `<div class="face" style="--col:${cast[id].face};--row:${phase}"></div>`
}
function header({ page, prefs }, ended) {
  return `<header><div class="wrap">
    ${btn('story', sun() + 'Dolce Vita', 'brand')}
    <nav>${Object.entries(nav)
      .filter(([id]) => !ended || id !== 'routine')
      .map(([id, n]) => btn(id, icon(n, 19) + l[id], '', page === id ? 'aria-current="page"' : ''))
      .join('')}</nav>
    <div class="tools">${tool('sound', prefs.sound ? 'Volume2' : 'VolumeX', l.sound)}${tool('settings', 'Settings', l.settings)}</div>
    </div></header>`
}
function profile(s, saved) {
  return `<aside><section class="panel profile"><div class="portrait">${sprig}${face(s)}${sprig}</div>
    <h2>${names[s.who]}</h2><div class="location">${icon('MapPin', 15)}${l.location}</div>
    <div class="stats">${line(icon('Cake') + l.age, age(s) + ' ' + l.years)}
    ${line(icon('BriefcaseBusiness') + l.job, jobs[s.job])}
    ${line(icon('Wallet') + l.balance, money(s.cash))}</div>
    ${
      s.phase === 'ended'
        ? ''
        : `<div class="week"><div class="row"><h3>${l.weekly}</h3>${tool('routine', 'PencilLine', l.edit)}</div>
    ${btn('routine', s.week.map((a, i) => `<span title="${days[i]} · ${habits[a][0]}">${days[i][0]}<i class="${a}">${icon(habitsArt[a], 16)}</i></span>`).join(''), 'mini', 'aria-label="' + l.edit + '"')}</div>`
    }
    </section>
    ${s.phase === 'ended' ? '' : `<section class="panel thought"><h3>${icon('Feather', 19)}${l.signs}</h3><p>${signs[sign(s)]}</p></section>`}
    <div class="saved" role="status">${icon(saved ? 'CloudCheck' : 'CloudOff', 16)}${saved ? l.saved : l.failed}</div>
    ${saved ? '' : '<p>' + l.unsaved + '</p>'}</aside>`
}
function hero(scene, s) {
  return `<div class="hero ${scene}"><div class="date">${icon('CalendarDays', 16)}${quarter(s.q)}</div></div>`
}
const tag = (text, category = '') =>
  `<div class="tag">${sun()}${text}${category ? '<span>' + category + '</span>' : ''}</div>`
const choice = (action, ic, text, extra = '') =>
  btn(action, icon(ic, 21) + '<span>' + text + '</span>' + extra + icon('ChevronRight', 19), 'choice')
function scene(s) {
  const e = current(s)
  if (!e) return quiet(s)
  const [category, title, body, ...options] = stories[e.id]
  const done = s.phase === 'resolved'
  const index = s.choices[e.id]
  const remaining = e.options[index]?.c
  const resolved = () =>
    `<p>${options[index][1]}</p><div class="row result"><span>${icon('Check')}${l.noted}${remaining ? ' · ' + signed(remaining) : ''}</span>${btn('advance', l.advance + icon('ArrowRight'), 'primary')}</div>`
  const pending = () =>
    `<p>${typeof body === 'function' ? body(s) : body}</p><div class="choices">${options.map(([text], i) => choice('pick-' + i, e.icons[i], text)).join('')}</div>`
  return `<section class="panel event">${hero(e.scene, s)}<div class="reading">
    ${tag(done ? l.outcome : l.event, category)}<h1>${title}</h1>${done ? resolved() : pending()}</div></section>`
}
function forecast(s, week) {
  const b = budget(s, week)
  return `<div class="forecast"><h3>${l.city}</h3><p>${weather[world(s.q).id]}</p>
    ${line(l.earn, money(b.income))}${line(l.cost, signed(-b.expenses))}${b.interest ? line(l.interest, signed(-b.interest)) : ''}
    ${line(l.delta, signed(b.net))}
    ${s.cash + b.net < 0 ? '<p>' + l.debt + '</p>' : ''}</div>`
}
function quiet(s) {
  const warning = s.log.findLast(
    (e) => e.q === s.q && ['debt', 'arrears', 'tired', 'claim', 'audit'].includes(e.type)
  )
  return `<section class="panel event">${hero('city', s)}<div class="reading">${tag(l.quiet)}
    <h1>${warning ? l.warning : l.quietTitle}</h1><p>${warning ? entry(s, warning) : l.quietIntro}</p>${forecast(s, s.week)}
    <div class="actions">${btn('routine', l.review, 'link')}${btn('advance', l.advance, 'secondary')}${btn('skip', l.skip + ' ' + year(nextChapter(s)) + icon('ArrowRight'), 'primary')}</div>
    <small>${l.upcoming}</small></div></section>`
}
function entry(s, e) {
  if (e.type === 'choice') return stories[e.id][3 + e.index][1]
  if (e.type === 'person') return people[e.id][e.stage]
  const text = notes[e.type] ?? signs[e.type]
  return typeof text === 'function' ? text(e) : text
}
function journal(s, preview = false) {
  const list = s.log.slice().reverse()
  return `<section class="panel journal"><div class="row"><h2>${icon('BookOpen', 22)}${preview ? l.diary : names[s.who]}</h2>
    ${preview ? btn('journal', l.view + icon('ArrowRight', 16), 'link') : ''}</div>
    <ol>${(preview ? list.slice(0, 2) : list).map((e) => `<li><h4>${l.ageAt} ${year(e.q) - cast[s.who].born}<span>·</span>${quarter(e.q)}</h4><p>${entry(s, e)}</p></li>`).join('')}</ol></section>`
}
function routine(s, ui) {
  const { draft, day } = ui
  const modified = draft.some((a, i) => s.week[i] !== a)
  return `<section class="panel reading"><div class="row">${tag(l.routine)}${back()}</div>
    <h1>${l.weekly}</h1><p>${l.pace}</p>
    <div class="planner">${draft.map((a, i) => btn('day-' + i, days[i].slice(0, 3) + icon(habitsArt[a], 22) + habits[a][0], a, 'aria-pressed="' + (i === day) + '"')).join('')}</div>
    <h2>${days[day]}</h2><div class="habits">${activities.map((a) => btn('set-' + a, icon(habitsArt[a], 20) + '<strong>' + habits[a][0] + '</strong><span>' + habits[a][1] + '</span>' + (draft[day] === a ? icon('Check') : ''), a, 'aria-pressed="' + (draft[day] === a) + '"')).join('')}</div>
    <div class="actions">${btn('story', l.cancel, 'secondary')}${btn('apply', l.apply + icon('Check'), 'primary', modified ? '' : 'disabled')}</div>
    ${forecast(s, draft)}</section>`
}
function peopleView(s) {
  return `<section class="reading panel"><div class="row">${tag(l.people)}${back()}</div><h1>${l.family}</h1>
    <p>${l.peopleIntro}</p>${lives(s)
      .map(
        (p) => `<div class="person">${face(s, p.id)}<div><h2>${names[p.id]}</h2>
    <strong>${isFirst(s) ? ties[p.id] : ties[p.id === 'alma' ? 'sister' : 'brother']} · ${p.years} ${l.years} · ${ties[p.close]}</strong>
    <p>${people[p.id][p.stage]}</p></div></div>`
      )
      .join('')}</section>`
}
function ending(s) {
  return `<section class="panel event">${hero('desk', s)}<div class="reading">${tag(l.end)}
  <h1>${names[s.who]} · ${cast[s.who].born}–${year(s.q)}</h1>
  ${remembrance(s, age(s))
    .map((t) => '<p>' + t + '</p>')
    .join('')}
  ${line(l.estate, money(Math.max(0, s.cash)))}
  ${
    isFirst(s)
      ? `<div class="choices">${children.map((id) => btn('heir-' + id, face(s, id) + '<span>' + l.heirs + ' ' + names[id] + '</span>' + icon('ChevronRight'), 'choice')).join('')}</div>`
      : `<h2>${l.complete}</h2><div class="actions">${btn('journal', l.finish, 'secondary')}${btn('restart', l.again, 'primary')}</div>`
  }
  </div></section>`
}
export function render(s, ui) {
  const body =
    ui.page === 'journal'
      ? `<div class="row shelf"><h1>${l.diary}</h1>${back()}</div>` +
        [s, ...s.history].map((life) => journal(life)).join('')
      : ui.page === 'people'
        ? peopleView(s)
        : ui.page === 'routine'
          ? routine(s, ui)
          : (s.phase === 'ended' ? ending(s) : scene(s)) + journal(s, true)
  return (
    header(ui, s.phase === 'ended') +
    `<main class="wrap">${profile(s, ui.saved)}<article>${body}</article></main>`
  )
}
export function settings(prefs, mode) {
  const toggle = (id) =>
    btn(
      id,
      l[id] + '<strong>' + (prefs[id] ? l.on : l.off) + '</strong>',
      'toggle',
      'aria-pressed="' + !!prefs[id] + '"'
    )
  return (
    `<div class="row"><h2 id="settings-title">${l.settings}</h2>${tool('close', 'X', l.close)}</div>` +
    (mode
      ? `<p>${l[mode]}</p><div class="actions">${btn('close', l.cancel, 'secondary')}${mode === 'invalid' ? '' : btn('confirm', l.go, 'primary')}</div>`
      : `${toggle('text')}${toggle('sound')}<h3>${l.help}</h3><p>${l.instructions}</p><p>${l.storage}</p>
    <div class="actions">${btn('export', icon('Download') + l.export, 'secondary')}${btn('import', icon('Upload') + l.import, 'secondary')}</div>
    ${btn('restart', icon('RotateCcw') + l.restart, 'link')}`)
  )
}
