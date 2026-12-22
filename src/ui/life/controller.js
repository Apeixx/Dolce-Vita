import { begin, act, resume, cleanName } from '../../engine/life/sim.js'
import { preferences, sound } from '../../platform/local.js'
import { loadSimulation, persist, download } from '../../platform/simulation.js'
import { header, sidebar, create, home, journal } from './home.js'
import { career, school, finance, assets, people, routine } from './management.js'
import { l, t, button, icon, link, sub, count, fills, page } from './components.js'
import { labels } from '../../content/index.js'
const root = document.querySelector('#game')
const modal = document.querySelector('dialog')
const input = document.querySelector('input[type="file"]')
let game = loadSimulation()
const fresh = () => ({
  face: 0,
  city: 0,
  name: t.defaults[0],
  goal: 'freedom',
  background: 'grant',
  seed: crypto.getRandomValues(new Uint32Array(1))[0],
})
const ui = {
  config: fresh(),
  page: game ? 'life' : 'create',
  prefs: preferences(),
  saved: true,
  amount: 500,
  day: 0,
}
let pending
const views = {
  life: home,
  career,
  school,
  assets,
  people,
  week: routine,
  money: finance,
  diary: (s) => [s, ...s.past.slice().reverse()].map((j) => journal(j)).join(''),
}
function draw() {
  document.body.classList.toggle('large', !!ui.prefs.text)
  const s = game
  const toolbar =
    !s || ui.page === 'life' || ui.page === 'week'
      ? ''
      : `<div class="row toolbar">${page('life', icon('ArrowLeft', 15) + l.back)}${s.ended ? '' : '<div>' + fills(s) + ' ' + count(s) + '</div>'}</div>`
  root.innerHTML =
    header(s, ui) +
    (s
      ? `<main class="wrap">${sidebar(s, ui)}<article>${toolbar}${views[ui.page](s, ui)}</article></main>`
      : create(ui))
}
function go(name) {
  ui.page = name
  if (name === 'week') {
    ui.draft = [...game.week]
    ui.day = 0
  }
  draw()
  window.scrollTo(0, 0)
}
function reset(s) {
  game = s
  ui.saved = persist(s, true)
  ui.previous = null
  ui.span = 0
  go('life')
}
function flash(text) {
  const prior = document.querySelector('.toast')
  prior?.remove()
  const el = document.createElement('div')
  el.className = 'toast'
  el.setAttribute('role', 'status')
  el.textContent = text
  document.body.append(el)
  setTimeout(() => el.remove(), 3600)
}
function run(args) {
  const key = args[0]
  const prev = game
  const next = act(game, ...args)
  game = next
  ui.saved = persist(game)
  ui.span = key === 'advance' ? game.q - prev.q : 0
  ui.balance = game.cash - prev.cash
  if (['advance', 'heir', 'week', 'choice'].includes(key)) go('life')
  else draw()
  if (!['advance', 'choice', 'heir', 'week'].includes(key) && next.log.length > prev.log.length)
    flash(t.memory(game, next.log.at(-1)))
  if (ui.prefs.sound) sound(key === 'advance')
}
function dialog(body, action, heading = labels.settings) {
  pending = action
  modal.innerHTML =
    '<div class="row"><h2 id="settings-title">' +
    heading +
    '</h2>' +
    button('close', icon('X'), 'tool', '', 'aria-label="' + labels.close + '"') +
    '</div>' +
    body +
    (action
      ? '<div class="actions">' +
        button('close', l.cancel) +
        button('yes', labels.go, 'primary') +
        '</div>'
      : '')
  if (!modal.open) modal.showModal()
}
function settings() {
  const toggle = (k) =>
    button(k, labels[k] + '<strong>' + (ui.prefs[k] ? labels.on : labels.off) + '</strong>', 'toggle')
  dialog(
    toggle('text') +
      toggle('sound') +
      '<h3>' +
      labels.help +
      '</h3>' +
      sub(l.help) +
      sub(labels.storage) +
      '<div class="actions">' +
      (game ? button('export', icon('Download') + labels.export) : '') +
      button('import', icon('Upload') + labels.import) +
      '</div>' +
      '<div class="row">' +
      link('legacy', l.legacyMode) +
      (game ? link('restart', l.restart) : '') +
      '</div>'
  )
}
function restart() {
  dialog(
    sub(l.confirm),
    () => {
      ui.previous = game
      game = null
      ui.config = fresh()
      go('create')
    },
    l.restart
  )
}
function limits() {
  const amount = document.querySelector('#amount')
  ui.amount = amount.valueAsNumber
  for (const btn of document.querySelectorAll('[data-limit]')) {
    btn.disabled =
      !Number.isSafeInteger(ui.amount) || ui.amount <= 0 || ui.amount > Number(btn.dataset.limit)
    btn.title = btn.disabled ? t.info.noMoney : ''
  }
}
function click(key, a, b) {
  const c = ui.config
  switch (key) {
    case 'nav':
      go(a)
      break
    case 'face':
      if (t.defaults.includes(c.name)) c.name = t.defaults[a]
      c.face = Number(a)
      draw()
      break
    case 'city':
      c.city = Number(a)
      draw()
      break
    case 'goal':
    case 'background':
      c[key] = a
      draw()
      break
    case 'begin':
      c.name = c.name.trim()
      if (!cleanName(c.name)) {
        flash(l.invalidName)
        document.querySelector('#name').focus()
        break
      }
      reset(begin(c))
      break
    case 'return':
      game = ui.previous
      go('life')
      break
    case 'day':
      ui.day = Number(a)
      draw()
      break
    case 'set':
      ui.draft[ui.day] = a
      draw()
      break
    case 'week':
      run(['week', ui.draft])
      break
    case 'settings':
      settings()
      break
    case 'sound':
    case 'text':
    case 'audio': {
      const k = key === 'audio' ? 'sound' : key
      ui.prefs[k] = !ui.prefs[k]
      preferences(ui.prefs)
      draw()
      if (modal.open) settings()
      if (ui.prefs.sound) sound(false)
      break
    }
    case 'legacy':
      location.hash = 'costa'
      location.reload()
      break
    case 'restart':
      restart()
      break
    case 'close':
      modal.close()
      break
    case 'yes':
      modal.close()
      pending()
      break
    case 'export':
      download(game)
      break
    case 'import':
      input.click()
      break
    case 'amount':
      ui.amount = Number(a)
      draw()
      break
    case 'bank':
      run(['bank', a, ui.amount])
      break
    default: {
      const args = [key]
      if (a !== undefined)
        args.push(['choice', 'heir', 'advance', 'social', 'move'].includes(key) ? Number(a) : a)
      if (b !== undefined) args.push(b)
      if (
        ['open', 'sellFirm', 'retire', 'drop', 'sale', 'quit', 'move', 'heir'].includes(key) ||
        ['leave', 'marry'].includes(b) ||
        ['own', 'cash'].includes(a) ||
        key === 'adopt'
      ) {
        const detail =
          key === 'open'
            ? t.venture.pitch
            : key === 'heir'
              ? t.info.small
              : key === 'drop'
                ? t.info.train
                : key === 'retire'
                  ? t.info.retire
                  : key === 'sale'
                    ? t.info.house
                    : b === 'leave'
                      ? t.info.ties
                      : ''
        dialog(sub(detail + ' ' + l.settled), () => run(args), t.nav.life)
      } else run(args)
    }
  }
}
root.classList.add('sim')
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-move]')
  if (!button || button.disabled) return
  const id = button.dataset.move
  try {
    click(...id.split(':'))
  } catch (err) {
    console.error(err)
    flash(l.error)
  }
  if (!e.detail)
    (modal.open ? modal : root)
      .querySelector('[data-move="' + id + '"]')
      ?.focus({ preventScroll: true })
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'name') ui.config.name = e.target.value
  if (e.target.id === 'amount') limits()
})
input.addEventListener('change', async () => {
  const file = input.files[0]
  if (!file) return
  try {
    if (file.size > 3000000) throw Error()
    const data = JSON.parse(await file.text())
    const next = resume(data)
    dialog(sub(l.replace), () => reset(next), labels.import)
  } catch {
    dialog(sub(l.invalid + ' ' + l.legacyMode + ' · v0.1'), null, labels.import)
  }
  input.value = ''
})
draw()
