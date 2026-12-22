// The calendar is global. No character data enters the world model.
export const year = (q) => 2025 + Math.floor(q / 4)
export function world(q) {
  const [id, costs, fee] = [
    ['still', 3600, 1080],
    ['festival', 3800, 1320],
    ['bills', 4210, 1090],
    ['rail', 3680, 950],
    ['rain', 3800, 1000],
    ['visitors', 3930, 1280],
    ['heat', 4070, 1150],
    ['market', 3420, 1110],
  ][(q + Math.floor(q / 8) * 3) % 8]
  return { id, costs, fee }
}

export const cast = {
  lia: { born: 1981, face: 0, job: 'chef' },
  elio: { born: 2006, face: 1, job: 'musician' },
  alma: { born: 2008, face: 2, job: 'editor' },
  teo: { born: 1979, face: 3, job: 'pianist' },
}
export const children = ['elio', 'alma']
export const age = (s, id = s.who) => year(s.q) - cast[id].born
export const sibling = (id) => (id === 'elio' ? 'alma' : 'elio')
export const activities = ['work', 'family', 'craft', 'rest', 'walk']
export const defaultWeek = ['work', 'work', 'craft', 'work', 'walk', 'family', 'rest']
export function counts(week) {
  return Object.fromEntries(activities.map((a) => [a, week.filter((d) => d === a).length]))
}

export function budget(s, week = s.week) {
  const { costs, fee } = world(s.q)
  const days = counts(week)
  const income = days.work * (fee + 145 + (s.job === 'owner' ? 110 : 0) + (s.skill >= 55 ? 85 : 0))
  const expenses = costs + days.craft * 90 + (s.job === 'owner' ? 340 : 0)
  const interest = Math.min(480, Math.ceil(Math.max(0, -s.cash) * 0.02))
  return { income, expenses, interest, net: income - expenses - interest }
}

// Independent milestones run on birthdays, including during quiet years.
export function lives(s) {
  return Object.keys(s.bonds).map((id) => {
    const years = age(s, id)
    const thresholds = {
      alma: [18, 21, 30, 39, 49, 60, 70, 76],
      elio: [20, 24, 32, 44, 50, 61, 71, 77],
      teo: [47, 49, 55, 60, 68, 74, 78, 83],
    }[id]
    const stage = thresholds.filter((t) => years >= t).length
    return {
      id,
      years,
      stage,
      close: s.bonds[id] >= 67 ? 'close' : s.bonds[id] >= 35 ? 'warm' : 'distant',
    }
  })
}
