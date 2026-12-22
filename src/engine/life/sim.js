import {
  age,
  npcAge,
  paths,
  courses,
  goods,
  focuses,
  week,
  days,
  owns,
  cap,
  price,
  sold,
  worth,
  living,
  partner,
  kids,
  level,
  educationRate,
  promotion,
  available,
  ambitions,
  pay,
  opening,
  rates,
  businessValue,
} from './economy.js'
import { stories, draw } from './events.js'

export const backgrounds = ['grant', 'garage', 'nest']
export const goals = Object.keys(ambitions)
export const outings = ['shift', 'doctor', 'trip', 'make', 'party', 'show', 'lesson', 'volunteer']
export const cleanName = (name) => typeof name === 'string' && /^[\p{L}][\p{L} .’'-]{0,31}$/u.test(name)
const check = (ok) => {
  if (!ok) throw Error('invalid move')
}
function random(s) {
  s.rng = (Math.imul(s.rng, 1664525) + 1013904223) >>> 0
  return s.rng / 4294967296
}
const note = (s, id, ...args) => s.log.push({ q: s.q, id, args })
const talent = (s, i) => (s.gifts >> i) & 1
function person(s, role, years, face, bond = 48) {
  const id = s.people.length
  const born = s.q - years * 4
  let name = Math.floor(random(s) * 12)
  for (let n = 0; n < 12 && s.people.some((p) => p.name === name && p.face === face); n++)
    name = (name + 1) % 12
  const p = {
    id,
    role,
    face,
    born,
    name,
    bond,
    news: 0,
    career: Math.floor(random(s) * 8),
    death: born + 4 * (76 + Math.floor(random(s) * 20)),
    since: s.q,
  }
  s.people.push(p)
  return p
}
function life(q, born, name, face, city, goal, rng) {
  return {
    version: 2,
    q,
    born,
    name,
    face,
    city,
    goal,
    rng,
    gifts: rng % 256,
    health: 83,
    home: 'family',
    cash: 2150,
    savings: 0,
    fund: 0,
    loan: 0,
    mortgage: 0,
    payment: 0,
    earnings: 0,
    retired: false,
    items: [],
    bought: {},
    school: null,
    degrees: [],
    job: null,
    ranks: {},
    experience: {},
    people: [],
    week: [...week],
    used: [],
    free: 2,
    log: [],
    past: [],
    company: null,
    works: 0,
    art: 0,
    achieved: [],
    seen: [],
    event: null,
    nextEvent: q + 3,
    riskAt: null,
    ended: false,
    last: null,
    absence: 0,
    grant: false,
    arrival: null,
  }
}
export function begin({ name, face, city, background, goal, seed }) {
  check(
    cleanName(name) &&
      [0, 1, 2, 3].includes(face) &&
      [0, 1, 2].includes(city) &&
      backgrounds.includes(background) &&
      goals.includes(goal) &&
      Number.isSafeInteger(seed) &&
      seed >= 0 &&
      seed <= 4294967295
  )
  const s = life(0, -72, name, face, city, goal, seed)
  s.origin = { name, face, city, background, goal, seed }
  s.moves = []
  if (background === 'grant') s.grant = true
  if (background === 'garage') {
    s.items.push('scooter')
    s.bought.scooter = 0
  }
  if (background === 'nest') s.cash += 3000
  person(s, 'parent', 47, (face + 2) % 4, 72)
  person(s, 'friend', 19, (face + 1) % 4, 57)
  person(s, 'friend', 18, (face + 3) % 4, 46)
  s.event = 'first'
  note(s, 'start', background)
  return s
}
function spend(s, amount) {
  check(Number.isSafeInteger(amount) && amount >= 0 && s.cash >= amount)
  s.cash -= amount
}
function use(s, id) {
  check(s.free > 0 && !s.used.includes(id))
  s.free--
  s.used.push(id)
}
function change(p, amount) {
  if (p) p.bond = cap(p.bond + amount)
}
function resolve(s, index) {
  const id = s.event
  const effect = stories[id]?.options[index]
  check(!!effect && Number.isInteger(index))
  s.cash += effect.cash || 0
  s.health = cap(s.health + (effect.health || 0))
  s.art += effect.art || 0
  if (s.school) s.school.credits += effect.progress || 0
  else if (effect.progress) s.credit = effect.progress
  if (s.job) s.experience[s.job] += effect.xp || 0
  if (effect.clients && s.company)
    s.company.clients = Math.max(1.5, Math.min(10, s.company.clients + effect.clients))
  if (effect.quit) {
    if (s.company) {
      s.company = null
      note(s, 'closure')
    }
    s.job = null
    s.absence = 0
  }
  change(partner(s), effect.love || 0)
  if (effect.split && partner(s)) partner(s).role = 'ex'
  for (const p of living(s)) {
    if (p.role === 'child') change(p, effect.children || 0)
    if (p.role === 'friend') change(p, effect.friend || 0)
  }
  if (effect.risk) s.riskAt = s.q + 3 + Math.floor(random(s) * 4)
  if (id === 'audit') s.riskAt = null
  note(s, 'choice', id, index)
  s.seen.push(id)
  s.event = null
  s.nextEvent = s.q + 3 + Math.floor(random(s) * 5)
}
export function outingCost(s, id) {
  return {
    shift: 0,
    doctor: 180,
    trip: owns(s, 'car') ? 155 : 460,
    make: 115,
    party: 90,
    show: 0,
    lesson: 230,
    volunteer: 0,
  }[id]
}
export const projectTarget = (s) => (owns(s, 'studio') ? 4 : 6)
export const projectGain = (s) => 1 + Number(owns(s, 'piano')) + Number(owns(s, 'camera'))
function outing(s, id) {
  check(outings.includes(id))
  use(s, id)
  const cost = outingCost(s, id)
  if (cost) spend(s, cost)
  let delta = -cost
  if (id === 'shift') {
    delta = owns(s, 'scooter') || owns(s, 'car') ? 765 : 490
    s.health = cap(s.health - 4)
  }
  if (id === 'doctor') s.health = cap(s.health + 16)
  if (id === 'trip') {
    s.health = cap(s.health + 9)
    change(partner(s), 7)
  }
  if (id === 'make') s.art += projectGain(s)
  if (id === 'party') {
    const p = person(
      s,
      'friend',
      Math.max(18, age(s) + Math.floor(random(s) * 11) - 5),
      Math.floor(random(s) * 4)
    )
    note(s, 'met', p.id)
  }
  if (id === 'show') {
    check(s.art >= projectTarget(s))
    s.art -= projectTarget(s)
    s.works++
    delta = 800 + Math.floor(random(s) * 1300)
  }
  if (id === 'lesson') {
    check(!!s.school)
    s.school.credits += 1
  }
  if (id === 'volunteer') {
    s.health = cap(s.health + 3)
    for (const p of living(s)) change(p, 3)
  }
  if (delta > 0) s.cash += delta
  note(s, 'outing', id, delta)
}
function social(s, id, kind) {
  const p = s.people[id]
  check(p && !p.dead && Number.isInteger(id))
  use(s, 'visit' + id)
  if (kind === 'time') {
    change(p, p.news === 2 ? 8 : 13)
    s.health = cap(s.health + 2)
  } else if (kind === 'gift') {
    spend(s, 210)
    change(p, 19)
  } else if (kind === 'date') {
    check(p.role === 'friend' && !partner(s) && npcAge(s, p) >= 18)
    if (p.bond < 60) {
      change(p, -4)
      note(s, 'declined', id)
      return
    }
    p.role = 'date'
    p.since = s.q
    change(p, 8)
  } else if (kind === 'marry') {
    check(p.role === 'date' && s.q - p.since >= 2 && p.bond >= 75 && ['rent', 'own'].includes(s.home))
    spend(s, 1450)
    p.role = 'spouse'
    change(p, 10)
  } else if (kind === 'leave') {
    check(['spouse', 'date'].includes(p.role))
    if (p.role === 'spouse') s.cash -= Math.round(Math.max(0, s.cash) * 0.25)
    p.role = 'ex'
    p.bond = 18
  } else if (kind === 'ask') {
    check(p.bond >= 70 && npcAge(s, p) >= 21 && !p.asked)
    p.asked = true
    s.cash += 1050
    change(p, -24)
  } else throw Error('social')
  note(s, kind, id)
}
export const canAdopt = (s) =>
  age(s) >= 23 &&
  age(s) <= 55 &&
  ['own', 'rent'].includes(s.home) &&
  kids(s).length < 4 &&
  s.arrival === null
function command(s, key, a, b) {
  if (a !== undefined)
    check(typeof a === 'string' || Number.isSafeInteger(a) || (key === 'week' && Array.isArray(a)))
  if (b !== undefined) check(typeof b === 'string' || Number.isSafeInteger(b))
  if (key === 'heir') return succeed(s, a)
  check(!s.ended)
  if (s.company) check(!['job', 'quit', 'retire', 'promote'].includes(key))
  switch (key) {
    case 'open': {
      check(!!s.job && level(s) >= 2 && !s.company)
      use(s, 'open')
      spend(s, opening(s))
      s.company = {
        team: 0,
        clients: 3 + Number(level(s) === 3),
        rate: 'standard',
        campaign: 0,
        profit: 0,
        losses: 0,
      }
      note(s, 'opened', s.job)
      break
    }
    case 'rate':
      check(s.company && rates.includes(a))
      s.company.rate = a
      break
    case 'staff':
      check(s.company && (a === 'hire' ? s.company.team < 3 : a === 'release' && s.company.team > 0))
      use(s, 'staff')
      spend(s, a === 'hire' ? 1100 : 1700)
      s.company.team += a === 'hire' ? 1 : -1
      note(s, a)
      break
    case 'advertise':
      check(s.company && !s.company.campaign)
      use(s, 'advertise')
      spend(s, 750)
      s.company.campaign = 1
      note(s, 'campaign')
      break
    case 'sellFirm':
      check(!!s.company)
      note(s, 'soldFirm', businessValue(s), s.company.profit)
      s.cash += businessValue(s)
      s.company = null
      s.job = null
      s.absence = 0
      break
    case 'choice':
      resolve(s, a)
      break
    case 'week':
      check(Array.isArray(a) && a.length === 7 && a.every((d) => focuses.includes(d)))
      s.week = [...a]
      break
    case 'advance': {
      check([1, 4, 16].includes(a) && !s.event)
      for (let i = 0; i < a; i++) if (tick(s)) break
      break
    }
    case 'job':
      check(Object.hasOwn(paths, a) && available(s, a) && a !== s.job && !s.retired)
      use(s, 'apply')
      s.job = a
      s.experience[a] ??= 0
      s.absence = 0
      note(s, 'job', a)
      break
    case 'quit':
      check(!!s.job)
      note(s, 'quit', s.job)
      s.job = null
      s.absence = 0
      break
    case 'promote':
      check(promotion(s)?.ready)
      use(s, 'promotion')
      s.ranks[s.job] = level(s) + 1
      note(s, 'promotion', s.job, level(s))
      break
    case 'retire':
      check(!s.retired && age(s) >= 62)
      s.retired = true
      s.job = null
      note(s, 'pension')
      break
    case 'enroll':
      check(Object.hasOwn(courses, a) && !s.school && !s.degrees.includes(a))
      use(s, 'enroll')
      s.school = { id: a, credits: s.credit || 0 }
      s.credit = 0
      note(s, 'enroll', a)
      break
    case 'drop':
      check(!!s.school)
      note(s, 'drop', s.school.id)
      s.school = null
      break
    case 'buy':
      check(Object.hasOwn(goods, a) && !owns(s, a))
      spend(s, goods[a][0])
      s.items.push(a)
      s.bought[a] = s.q
      note(s, 'buy', a, goods[a][0])
      break
    case 'sell':
      check(owns(s, a))
      s.cash += sold(s, a)
      note(s, 'sell', a, sold(s, a))
      delete s.bought[a]
      s.items = s.items.filter((i) => i !== a)
      break
    case 'home':
      check(s.home !== 'own' && s.home !== a && ['share', 'rent', 'own', 'cash'].includes(a))
      if (a === 'own' || a === 'cash') {
        const loan = a === 'own' ? Math.floor(price(s) * 0.8) : 0
        spend(s, price(s) - loan)
        s.mortgage = loan
        s.payment = Math.ceil(loan / 100)
        s.home = 'own'
      } else {
        spend(s, a === 'share' ? 400 : 900)
        s.home = a
      }
      note(s, 'home', s.home)
      break
    case 'sale':
      check(s.home === 'own')
      s.cash += Math.floor(price(s) * 0.95) - s.mortgage
      s.mortgage = 0
      s.payment = 0
      s.home = 'share'
      note(s, 'sale')
      break
    case 'move':
      check([0, 1, 2].includes(a) && s.city !== a && s.home !== 'own')
      use(s, 'move')
      spend(s, 940)
      s.city = a
      s.home = 'share'
      note(s, 'move', a)
      break
    case 'bank': {
      check(Number.isSafeInteger(b) && b > 0)
      if (a === 'borrow') {
        check(s.loan + b <= 12000)
        s.loan += b
        s.cash += b
      } else if (a === 'repay' || a === 'mortgage') {
        const to = a === 'repay' ? 'loan' : 'mortgage'
        check(s[to] >= b)
        spend(s, b)
        s[to] -= b
      } else if (['deposit', 'invest'].includes(a)) {
        spend(s, b)
        s[a === 'deposit' ? 'savings' : 'fund'] += b
      } else {
        check(['withdraw', 'redeem'].includes(a))
        const from = a === 'withdraw' ? 'savings' : 'fund'
        check(s[from] >= b)
        s[from] -= b
        s.cash += b
      }
      note(s, 'bank', a, b)
      break
    }
    case 'outing':
      outing(s, a)
      break
    case 'social':
      social(s, a, b)
      break
    case 'adopt':
      check(canAdopt(s))
      use(s, 'adopt')
      spend(s, 2450)
      s.arrival = s.q + 3
      note(s, 'adopt')
      break
    default:
      throw Error('action')
  }
  if (!s.ended) {
    for (const goal of goals)
      if (!s.achieved.includes(goal) && ambitions[goal](s).every(Boolean)) {
        s.achieved.push(goal)
        note(s, 'ambition', goal)
      }
  }
  return s
}

function tick(s) {
  const healthBefore = s.health,
    cashBefore = s.cash
  const b = pay(s)
  let pause = false
  const work = days(s, 'work')
  const load = work + days(s, 'study') + days(s, 'create')
  const stress = Math.max(0, load - 4) * 2 + (s.cash < 0 ? 2 : 0) + (days(s, 'rest') ? 0 : 1.5)
  s.health = cap(
    s.health +
      days(s, 'exercise') * 2 +
      days(s, 'rest') * 1.5 -
      stress -
      1.6 -
      Math.max(0, age(s) - 54) * 0.09
  )
  if (s.school) s.school.credits += educationRate(s)
  if (s.company) {
    if (s.company.losses === 1) {
      note(s, 'operatingLoss')
      pause = true
    }
    if (s.company.losses >= 3) {
      note(s, 'closure')
      s.cash += Math.floor(businessValue(s) * 0.3)
      s.company = null
      s.job = null
      pause = true
    }
  } else if (s.job) {
    const old = promotion(s)
    const track = Object.keys(paths).indexOf(s.job)
    s.experience[s.job] +=
      Math.min(work, 4) *
      0.25 *
      (1 + Number(owns(s, paths[s.job].gear)) * 0.35 + talent(s, track) * 0.25)
    s.absence = work < 2 ? s.absence + 1 : 0
    if (s.absence === 1) {
      note(s, 'warning', s.job)
      pause = true
    }
    if (s.absence >= 2) {
      note(s, 'lost', s.job)
      s.absence = 0
      s.job = null
      pause = true
    }
    if (!old?.ready && promotion(s)?.ready) {
      note(s, 'eligible', s.job)
      pause = true
    }
  }
  const before = s.art
  s.art += days(s, 'create') * projectGain(s)
  if (before < projectTarget(s) && s.art >= projectTarget(s)) {
    note(s, 'ready')
    pause = true
  }
  s.q++
  s.free = 2
  s.used = []
  if (s.school && s.school.credits >= courses[s.school.id][0]) {
    s.degrees.push(s.school.id)
    note(s, 'degree', s.school.id)
    s.school = null
    pause = true
  }
  if (s.arrival === s.q) {
    const p = person(s, 'child', 0, Math.floor(random(s) * 4), 80)
    note(s, 'arrival', p.id)
    s.arrival = null
    pause = true
  }
  for (const p of living(s)) {
    if (s.q >= p.death) {
      p.dead = true
      const legacy = p.role === 'parent' ? Math.round(p.bond * 115) : 0
      s.cash += legacy
      note(s, 'loss', p.id, legacy)
      s.health = cap(s.health - 7)
      pause = true
      continue
    }
    const years = npcAge(s, p)
    if (p.role !== 'ex') {
      const needs = ['spouse', 'date'].includes(p.role) ? 2.5 : 1.2
      change(p, Math.min(days(s, 'friends'), 2) * 1.65 - needs)
      if (p.bond < 20 && ['spouse', 'date'].includes(p.role)) {
        p.role = 'ex'
        note(s, 'left', p.id)
        pause = true
      }
      if (years < 18) {
        if ((s.q - p.born) % 4 === 0 && [1, 6, 12, 16].includes(years)) note(s, 'child', p.id, years)
      } else if (years === 18 && s.q - p.born === 72) {
        note(s, 'adult', p.id, p.career)
        pause = true
      } else if ((s.q - p.born) % 4 === 0 && random(s) < 0.16) {
        p.news = (p.news + 1) % 6
        if (p.news === 2) change(p, -6)
        if (p.news === 4) p.career = Math.floor(random(s) * 8)
        note(s, 'news', p.id, p.news, p.career)
      }
    }
  }
  if (s.home === 'family' && (age(s) >= 25 || !living(s).some((p) => p.role === 'parent'))) {
    s.home = 'share'
    note(s, 'out')
    pause = true
  }
  if (b.expenses.principal && !s.mortgage) {
    note(s, 'paid')
    pause = true
  }
  if (s.cash < 0 && cashBefore >= 0) {
    note(s, 'debt')
    pause = true
  }
  if (s.cash < -8000) {
    // Sell financial assets before forcing a single, explicit debt workout.
    s.cash += s.fund
    s.fund = 0
    if (s.cash < -8000 && s.company) {
      s.cash += Math.floor(businessValue(s) * 0.7)
      s.company = null
      s.job = null
      note(s, 'closure')
    }
    if (s.cash < -8000) {
      if (s.home === 'own') s.cash += Math.floor(price(s) * 0.92) - s.mortgage
      s.home = 'share'
      s.mortgage = s.payment = 0
      for (const id of s.items) s.cash += sold(s, id)
      s.items = []
      s.bought = {}
      s.loan = Math.min(18000, s.loan + Math.max(0, -s.cash))
      s.cash = Math.max(0, s.cash)
      note(s, 'workout')
      pause = true
    }
  }
  if (s.health < 35 && healthBefore >= 35) {
    note(s, 'symptom')
    pause = true
  }
  if ([25, 40, 62, 75].includes(age(s)) && (s.q - s.born) % 4 === 0) {
    note(s, 'birthday', age(s))
    pause = true
  }
  const chance = 0.00075 * Math.pow(1.175, age(s) - 57) * (s.health < 30 ? 4 : 1)
  if (age(s) >= 100 || (age(s) >= 55 && random(s) < chance)) {
    s.ended = true
    note(s, 'death', age(s))
    return true
  }
  s.event = draw(s, random)
  return pause || !!s.event
}
export function heirShare(s) {
  return Math.max(0, Math.floor(worth(s) / Math.max(1, kids(s).length)))
}
function succeed(s, id) {
  const p = s.people[id]
  check(Number.isInteger(id) && s.ended && p && p.role === 'child' && !p.dead)
  const q = Math.max(s.q, p.born + 72)
  const next = life(q, p.born, null, p.face, s.city, s.goal, s.rng)
  next.personName = p.name
  next.surname = s.origin.name.split(' ').at(-1)
  next.home = 'share'
  next.cash = heirShare(s) + 2150
  const job = Object.keys(paths)[p.career]
  if (age(next) >= 23) {
    next.job = job
    next.experience[job] = Math.min(18, age(next) - 22)
    if (paths[job].course) next.degrees.push(paths[job].course)
  }
  for (const sibling of kids(s).filter((k) => k.id !== id && k.death > q)) {
    const other = person(
      next,
      'sibling',
      npcAge(next, sibling),
      sibling.face,
      Math.round(25 + sibling.bond * 0.55)
    )
    Object.assign(other, {
      name: sibling.name,
      born: sibling.born,
      career: sibling.career,
      death: sibling.death,
    })
  }
  person(next, 'friend', age(next) + 1, (p.face + 1) % 4, 56)
  const { origin, moves, past, ...snapshot } = s
  next.origin = origin
  next.moves = moves
  next.past = [...past, snapshot]
  note(next, 'inherit', heirShare(s))
  return next
}

export function act(state, ...args) {
  const s = command(structuredClone(state), ...args)
  s.moves.push(args)
  return s
}

// Persist only validated inputs. Replaying a seed reconstructs all hidden state.
export const pack = (s) => ({ version: 2, origin: s.origin, moves: s.moves })
export function resume(raw) {
  check(raw.version === 2 && Array.isArray(raw.moves) && raw.moves.length <= 30000)
  let s = begin(raw.origin)
  for (const move of raw.moves) {
    check(Array.isArray(move) && move.length <= 3 && typeof move[0] === 'string')
    s = command(s, ...move)
  }
  s.moves = raw.moves
  return s
}
export function sign(s) {
  if (s.health < 25) return 'ill'
  if (s.health < 45) return 'tired'
  if (s.riskAt) return 'risk'
  if (partner(s)?.bond < 40) return 'separation'
  if (s.absence) return 'absence'
  if (s.cash < 0) return 'debt'
  if (s.school && !days(s, 'study')) return 'stalled'
  if (s.job && talent(s, Object.keys(paths).indexOf(s.job))) return 'talent'
  if (days(s, 'work') >= 5) return 'strain'
  if (age(s) >= 70) return 'late'
  if (s.school) return 'books'
  if (s.q === 0) return 'start'
  return ['window', 'walk', 'clean', 'sun'][s.q % 4]
}
