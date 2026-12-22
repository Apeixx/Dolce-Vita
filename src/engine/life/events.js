import { age, partner, kids, npcAge, owns, days, living, market } from './economy.js'

// Only eligible scenes enter the draw. Effects are applied by the simulation.
const any = () => true
const event = (when, ...options) => ({ when, options })
const worker = (s) => !!s.job && !s.company
const student = (s) => !!s.school
const love = (s) => !!partner(s)
const children = (s) => kids(s).length > 0
export const stories = {
  first: event((s) => s.q === 0, { cash: 660, health: -4 }, { progress: 1 }, { friend: 14 }),
  printing: event(student, { cash: -150, progress: 1 }, { health: -6, progress: 0.5 }),
  notes: event(student, { progress: 1, risk: 1 }, { friend: 7 }),
  quiet: event(student, { cash: -360, progress: 1.5 }, { health: 5 }),
  grant: event((s) => student(s) && s.school.credits >= 2, { cash: 850, friend: -6 }, { progress: 1 }),
  offer: event(worker, { xp: 2, health: -8 }, { health: 6 }),
  books: event(worker, { cash: 1800, risk: 1 }, { xp: 1 }),
  trainee: event(worker, { xp: 2, cash: -220 }, { cash: 380 }),
  sick: event(
    (s) => worker(s) && days(s, 'work') >= 4,
    { health: 10, cash: -520 },
    { health: -7, xp: 1.5 }
  ),
  layoff: event(
    (s) => worker(s) && market(s.q).work < 1,
    { quit: 1, cash: 3400 },
    { cash: -750, xp: 1 }
  ),
  stove: event((s) => s.job === 'table', { xp: 2, health: -4 }, { cash: 390 }),
  beam: event(
    (s) => s.job === 'builds' || s.job === 'trade',
    { cash: -420, xp: 2 },
    { cash: 550, risk: 1 }
  ),
  face: event(
    (s) => s.job === 'lens' || owns(s, 'camera'),
    { cash: 900, friend: -12 },
    { friend: 8, art: 2 }
  ),
  night: event(
    (s) => s.job === 'clinic' || s.job === 'care',
    { health: -5, xp: 2 },
    { cash: -180, health: 5 }
  ),
  copy: event(
    (s) => s.job === 'code' || s.job === 'law',
    { xp: 1, health: -3 },
    { cash: 1200, risk: 1 }
  ),
  date: event(love, { cash: -375, love: 14 }, { love: -6, art: 1 }),
  trust: event(love, { love: -12, health: 6 }, { love: 6, health: -3 }),
  separate: event((s) => love(s) && partner(s).bond < 50, { love: 20, cash: -460 }, { split: 1 }),
  school: event(
    (s) => kids(s).some((p) => npcAge(s, p) >= 6 && npcAge(s, p) < 18),
    { children: 15, cash: -600 },
    { children: 5, health: -4 }
  ),
  cot: event(
    (s) => kids(s).some((p) => npcAge(s, p) < 5),
    { cash: -320, health: 7 },
    { children: 12, health: -6 }
  ),
  keys: event(
    (s) => kids(s).some((p) => npcAge(s, p) >= 18),
    { cash: -1900, children: 20 },
    { children: -8 }
  ),
  flat: event((s) => s.home === 'share', { cash: -280, friend: 8 }, { cash: 160, friend: -5 }),
  pipe: event((s) => s.home === 'own', { cash: -1200, health: 3 }, { cash: -170, health: -6 }),
  road: event((s) => owns(s, 'scooter') || owns(s, 'car'), { cash: -360, friend: 12 }, { cash: 280 }),
  vinyl: event((s) => owns(s, 'piano') || s.works > 0, { art: 2, health: -3 }, { cash: 620 }),
  loan: event((s) => s.cash < 0, { cash: 1400, risk: 1 }, { cash: 500, health: -5 }),
  owl: event((s) => s.health < 50, { cash: -390, health: 14 }, { health: 5 }),
  hills: event((s) => s.city === 2, { cash: -120, health: 9 }, { art: 2 }),
  portico: event((s) => s.city === 1, { art: 2 }, { cash: 240 }),
  coast: event((s) => s.city === 0, { cash: 480, health: -4 }, { friend: 10 }),
  wallet: event(any, { cash: 420 }, { health: 3, friend: 5 }),
  dog: event(any, { cash: -150, health: 6 }, { friend: 5 }),
  flood: event(any, { cash: -360, friend: 12 }, { health: -5, friend: 16 }),
  letter: event(any, { cash: 500, friend: -9 }, { friend: 10 }),
  friends: event(
    (s) => living(s).some((p) => p.role === 'friend'),
    { cash: -280, friend: 14 },
    { health: 6, friend: -4 }
  ),
  old: event((s) => age(s) > 45, { cash: -540, art: 3 }, { health: 4 }),
  whistle: event((s) => age(s) > 55, { cash: 800, health: -5 }, { friend: 9, health: 6 }),
  chair: event((s) => age(s) > 65, { cash: -350, health: 7 }, { art: 2 }),
  feast: event((s) => age(s) > 70, { cash: -700, children: 14, friend: 10 }, { health: 8 }),
  dawn: event((s) => age(s) > 78, { art: 3 }, { friend: 12 }),
  paint: event((s) => s.company, { cash: -2350, clients: 2 }, { cash: 400, clients: -0.75 }),
  salary: event((s) => s.company?.team > 0, { cash: -1800, clients: 1 }, { clients: -1 }),
  bulk: event((s) => s.company?.clients >= 4, { cash: 4400, clients: -2 }, { clients: 1, health: -4 }),
  apprentice: event(
    (s) => s.company && children(s),
    { children: 15, cash: -1600, clients: 1 },
    { children: -6, cash: 400 }
  ),
  audit: event(() => false, { cash: -2600 }, { cash: -820, quit: 1, health: -6 }),
}
export const draw = (s, random) => {
  if (s.riskAt && s.q >= s.riskAt) return 'audit'
  if (s.q < s.nextEvent) return null
  const pool = Object.keys(stories).filter((id) => !s.seen.includes(id) && stories[id].when(s))
  if (!pool.length) return null
  // Favour scenes earned through choices over the general pool.
  const personal = pool.filter((id) => stories[id].when !== any)
  const choices = personal.length && random(s) < 0.76 ? personal : pool
  return choices[Math.floor(random(s) * choices.length)]
}
