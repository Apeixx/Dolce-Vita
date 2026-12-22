import { start, restore, advance, decide, inherit, plan } from '../engine/game.js'
import { load, save, preferences, exportSave, sound } from '../platform/local.js'
import { render, settings } from './view.js'

const root = document.querySelector('#game')
const modal = document.querySelector('dialog')
const input = document.querySelector('input')
let game = load()
let incoming = null
const ui = { page: 'story', prefs: preferences(), saved: save(game) }
function draw() {
  document.body.classList.toggle('large', !!ui.prefs.text)
  root.innerHTML = render(game, ui)
}
function go(page) {
  ui.page = page
  ui.draft = [...game.week]
  ui.day = 0
  draw()
  window.scrollTo(0, 0)
}
function commit(next, replace = false) {
  game = next
  ui.saved = save(game, replace)
  go('story')
}
function show(mode) {
  modal.innerHTML = settings(ui.prefs, mode)
  if (!mode)
    modal.insertAdjacentHTML(
      'beforeend',
      '<div><button class="link" data-action="sim">Play the life simulator</button></div>'
    )
  if (!modal.open) modal.showModal()
}
function toggle(key) {
  ui.prefs[key] = !ui.prefs[key]
  preferences(ui.prefs)
  draw()
  if (modal.open) show()
}
const actions = {
  sim: () => {
    location.hash = ''
    location.reload()
  },
  story: () => go('story'),
  routine: () => go(game.phase === 'ended' ? 'story' : 'routine'),
  people: () => go('people'),
  journal: () => go('journal'),
  day: (i) => {
    ui.day = Number(i)
    draw()
  },
  set: (a) => {
    ui.draft[ui.day] = a
    draw()
  },
  apply: () => commit(plan(game, ui.draft)),
  pick: (i) => commit(decide(game, Number(i))),
  advance: () => commit(advance(game)),
  skip: () => commit(advance(game, true)),
  heir: (id) => commit(inherit(game, id)),
  sound: () => toggle('sound'),
  text: () => toggle('text'),
  settings: () => show(),
  close: () => modal.close(),
  export: () => exportSave(game),
  import: () => input.click(),
  restart: () => {
    incoming = null
    show('confirm')
  },
  confirm: () => {
    modal.close()
    commit(incoming ?? start(), true)
    incoming = null
  },
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]')
  if (!button) return
  const [action, value] = button.dataset.action.split('-')
  actions[action](value)
  if (ui.prefs.sound) sound(['advance', 'skip', 'heir'].includes(action))
  if (e.detail === 0) {
    const container = modal.open ? modal : root
    const focus =
      container.querySelector('[data-action="' + button.dataset.action + '"]') ??
      container.querySelector('article button,button.primary')
    focus?.focus({ preventScroll: true })
  }
})
input.addEventListener('change', async () => {
  const file = input.files[0]
  if (!file) return
  try {
    if (file.size > 1000000) throw Error('size')
    incoming = restore(await file.text())
    render(incoming, { ...ui, page: 'story' })
    show('replace')
  } catch {
    incoming = null
    show('invalid')
  }
  input.value = ''
})
modal.addEventListener('click', (e) => {
  const b = modal.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    modal.close()
})
go('story')
