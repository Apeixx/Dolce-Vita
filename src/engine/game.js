import {
  age,
  budget,
  cast,
  children,
  counts,
  defaultWeek,
  activities,
  lives,
  sibling,
} from './world.js'
import { chapters, sequel, events } from './events.js'

const bound = (x) => Math.min(100, Math.max(0, x))
export const isFirst = (s) => s.who === 'lia'
export function start(seed = Math.random()) {
  return {
    version: 1,
    seed,
    who: 'lia',
    q: 0,
    start: 0,
    phase: 'choose',
    week: [...defaultWeek],
    cash: 4280,
    job: 'chef',
    skill: 25,
    health: 74,
    risk: 0,
    bonds: { elio: 58, alma: 68, teo: 62 },
    choices: {},
    log: [
      { q: -176, type: 'birth' },
      { q: -104, type: 'past' },
      { q: 0, type: 'today' },
    ],
    history: [],
    end: null,
  }
}
export function chapterStarts(s) {
  return [
    s.start,
    (cast[s.who].born + (isFirst(s) ? 59 : 62) - 2025) * 4,
    (cast[s.who].born + 74 - 2025) * 4,
  ]
}
export function current(s) {
  const starts = chapterStarts(s)
  const chapter = starts.findLastIndex((t) => t <= s.q)
  const offset = s.q - starts[chapter]
  const book = isFirst(s) ? chapters : sequel
  if (s.phase === 'ended') return null
  return chapter === 2 && offset >= 4 ? book[3][offset - 4] : (book[chapter][offset] ?? null)
}
export const nextChapter = (s) => chapterStarts(s).find((t) => t > s.q)
export function plan(s, week) {
  if (s.phase === 'ended' || week.length !== 7 || !week.every((a) => activities.includes(a)))
    throw Error('week')
  return { ...s, week: [...week] }
}

function connect(s, person, change) {
  for (const id of Object.keys(s.bonds)) {
    if (!person || id === person) s.bonds[id] = bound(s.bonds[id] + change)
  }
}
export function decide(state, index) {
  const e = current(state)
  const option = e?.options[index]
  if (state.phase !== 'choose' || !option) throw Error('choice')
  const s = structuredClone(state)
  s.choices[e.id] = index
  if (e.id === 'will') s.favourite = s.bonds.alma > s.bonds.elio ? 'alma' : 'elio'
  s.cash += option.c ?? 0
  s.health = bound(s.health + (option.h ?? 0))
  s.skill = bound(s.skill + (option.k ?? 0))
  s.job = option.job ?? s.job
  s.risk += option.risk ?? 0
  connect(s, e.person, option.b ?? 0)
  s.log.push({ q: s.q, type: 'choice', id: e.id, index })
  s.phase = 'resolved'
  return s
}

function tick(s) {
  const days = counts(s.week)
  const { net } = budget(s)
  const was = lives(s)
  const previousCash = s.cash
  const previousSkill = s.skill
  const previousHealth = s.health
  s.cash += net
  const talent = (isFirst(s) ? s.seed : 1 - s.seed) > 0.5
  s.skill = bound(s.skill + days.craft * (talent ? 1.55 : 0.85) - 0.38)
  const stress = Math.max(0, days.work - 4) * 2 + (s.cash < 0 ? 1.15 : 0)
  const frailty = age(s) >= 70 ? 2 : age(s) >= 60 ? 1 : 0.35
  s.health = bound(s.health + days.walk * 0.76 + days.rest * 0.94 - stress - frailty - 0.7)
  connect(s, null, days.family ? days.family * 0.72 - 0.63 : -1.2)
  s.q++
  for (const p of lives(s)) {
    if (p.stage !== was.find((w) => w.id === p.id).stage)
      s.log.push({ q: s.q, type: 'person', id: p.id, stage: p.stage })
  }
  if (previousHealth >= 35 && s.health < 35) s.log.push({ q: s.q, type: 'tired' })
  if (previousSkill < 55 && s.skill >= 55) s.log.push({ q: s.q, type: 'skill' })
  if (s.risk && s.q - s.start === 9) {
    s.cash -= 2700
    s.log.push({ q: s.q, type: isFirst(s) ? 'audit' : 'claim' })
    s.risk = 0
  }
  if (previousCash >= 0 && s.cash < 0) s.log.push({ q: s.q, type: 'debt' })
  else if (previousCash > -10000 && s.cash <= -10000) s.log.push({ q: s.q, type: 'arrears' })
  // A bounded final year keeps even the longest path within the authored story.
  const last = chapterStarts(s)[2]
  if (s.q === last + 4) s.end = last + 5 + Math.min(3, Math.floor(s.health / 35 + s.seed * 1.25))
  if (s.q === s.end) {
    s.phase = 'ended'
    s.log.push({ q: s.q, type: 'death' })
  }
}
export function advance(state, skip = false) {
  if (state.phase === 'ended' || (current(state) && state.phase !== 'resolved')) throw Error('pending')
  const s = structuredClone(state)
  const from = s.q
  const balance = s.cash
  s.phase = 'choose'
  // Stop on new signs, even during a long passage. A player may deliberately
  // continue in debt, but gets a second warning before it becomes severe.
  do {
    const before = s.log.length
    tick(s)
    if (
      s.log.slice(before).some((e) => ['debt', 'arrears', 'audit', 'claim', 'tired'].includes(e.type))
    )
      break
  } while (skip && !current(s) && s.phase !== 'ended')
  if (s.q > from + 1)
    s.log.push({ q: s.q, type: 'passage', count: s.q - from, amount: s.cash - balance })
  return s
}

export function inherit(state, id) {
  if (!isFirst(state) || state.phase !== 'ended' || !children.includes(id)) throw Error('heir')
  const other = sibling(id)
  const s = start(state.seed)
  s.who = id
  s.q = s.start = state.q
  s.job = cast[id].job
  const favourite = state.favourite
  const share = state.choices.will === 0 ? 0.5 : favourite === id ? 0.75 : 0.25
  s.cash = 6500 + Math.floor(Math.max(0, state.cash) * share)
  s.bonds = { [other]: bound(30 + Math.round(state.bonds[other] / 2) - (share === 0.5 ? 0 : 20)) }
  s.skill = state.bonds[id] >= 67 ? 42 : 24
  s.history = [structuredClone(state)]
  s.log.push({ q: s.q, type: 'legacy', amount: s.cash - 6500 })
  return s
}
export function sign(s) {
  if (s.health < 35) return 'tired'
  if (s.risk) return isFirst(s) ? 'auditHint' : 'claimHint'
  if (s.cash < 0) return 'debt'
  if (Object.values(s.bonds).some((b) => b < 35)) return 'distance'
  if (age(s) >= 74) return 'winter'
  if (s.skill >= 55) return 'skill'
  if (s.q === s.start) return isFirst(s) ? 'first' : 'inherit'
  const d = counts(s.week)
  if (d.work > 4) return 'strain'
  if (!d.family) return 'alone'
  if (d.craft > 0 && (isFirst(s) ? s.seed : 1 - s.seed) > 0.5) return 'talent'
  return ['steady', 'quiet', 'pace', 'home'][s.q % 4]
}

// Saves are plain data. Reject unsupported versions before the UI touches them.
export function restore(data) {
  const s = JSON.parse(data)
  function validEntry(e) {
    if (!Number.isInteger(e.q)) return false
    switch (e.type) {
      case 'person':
        return (
          ['teo', ...children].includes(e.id) &&
          Number.isInteger(e.stage) &&
          e.stage >= 0 &&
          e.stage <= 8
        )
      case 'choice':
        return (
          Object.hasOwn(events, e.id) && Number.isInteger(e.index) && !!events[e.id].options[e.index]
        )
      case 'passage':
        return Number.isInteger(e.count) && Number.isFinite(e.amount)
      case 'legacy':
        return Number.isFinite(e.amount)
      default:
        return [
          'birth',
          'past',
          'today',
          'debt',
          'arrears',
          'tired',
          'skill',
          'death',
          'audit',
          'claim',
        ].includes(e.type)
    }
  }
  function valid(life, first) {
    return (
      life?.version === 1 &&
      (first ? isFirst(life) : children.includes(life.who)) &&
      ['choose', 'resolved', 'ended'].includes(life.phase) &&
      Array.isArray(life.week) &&
      life.week.length === 7 &&
      life.week.every((a) => activities.includes(a)) &&
      [life.seed, life.cash, life.health, life.skill, life.start, life.q, life.risk].every(
        Number.isFinite
      ) &&
      ['owner', 'chef', 'caterer', 'editor', 'musician'].includes(life.job) &&
      Number.isInteger(life.start) &&
      (first ? life.start === 0 : life.start >= 125 && life.start <= 128) &&
      life.seed >= 0 &&
      life.seed < 1 &&
      (life.q < chapterStarts(life)[2] + 4
        ? life.end === null
        : Number.isInteger(life.end) &&
          life.end >= chapterStarts(life)[2] + 5 &&
          life.end <= chapterStarts(life)[2] + 8 &&
          life.q <= life.end) &&
      (life.phase === 'ended') === (life.q === life.end) &&
      Number.isInteger(life.q) &&
      life.q >= life.start &&
      age(life) <= 76 &&
      Object.entries(life.choices).every(
        ([id, i]) => Number.isInteger(i) && events[id]?.options?.[i]
      ) &&
      Object.entries(life.bonds).every(
        ([id, n]) => ['teo', ...children].includes(id) && Number.isFinite(n)
      ) &&
      Array.isArray(life.log) &&
      life.log.every(validEntry) &&
      Array.isArray(life.history) &&
      (first
        ? life.history.length === 0
        : life.history.length === 1 &&
          valid(life.history[0], true) &&
          life.history[0].phase === 'ended' &&
          life.history[0].q === life.start) &&
      (life.phase !== 'resolved' || life.choices[current(life)?.id] != null)
    )
  }
  if (!valid(s, isFirst(s))) throw Error('save')
  return s
}
