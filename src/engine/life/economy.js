// Prices are euros. Pay is take-home per recurring weekly shift for 13 weeks.
export const cities = [
  { rent: 960, price: 78000, pay: 1 },
  { rent: 1380, price: 118000, pay: 1.11 },
  { rent: 1190, price: 97000, pay: 1.06 },
]
export const paths = {
  table: { wage: 720, course: null, gear: 'knives' },
  trade: { wage: 780, course: null, gear: 'tools' },
  lens: { wage: 910, course: 'arts', gear: 'camera' },
  code: { wage: 1090, course: 'tech', gear: 'computer' },
  care: { wage: 1220, course: 'nurse', gear: 'bike' },
  law: { wage: 1450, course: 'law', gear: 'suit' },
  builds: { wage: 1330, course: 'design', gear: 'computer' },
  clinic: { wage: 1800, course: 'medicine', gear: 'suit' },
}
export const courses = {
  food: [4, 270, 'table'],
  craft: [4, 300, 'trade'],
  arts: [6, 355, 'lens'],
  tech: [8, 410, 'code'],
  nurse: [12, 345, 'care'],
  law: [20, 525, 'law'],
  design: [16, 470, 'builds'],
  medicine: [24, 590, 'clinic'],
}
// Purchase price, upkeep and resale as a proportion of purchase price.
export const goods = {
  bike: [260, 8, 0.55],
  knives: [360, 5, 0.5],
  tools: [620, 12, 0.6],
  computer: [1150, 24, 0.45],
  camera: [970, 15, 0.55],
  suit: [420, 10, 0.4],
  piano: [2180, 38, 0.65],
  scooter: [2490, 135, 0.6],
  car: [14200, 410, 0.54],
  studio: [32000, 280, 0.8],
}
export const focuses = ['work', 'study', 'friends', 'exercise', 'rest', 'create']
export const week = ['work', 'work', 'study', 'work', 'exercise', 'friends', 'rest']
export const days = (s, key) => s.week.filter((v) => v === key).length
export const owns = (s, id) => s.items.includes(id)
export const age = (s) => Math.floor((s.q - s.born) / 4)
export const npcAge = (s, p) => Math.floor((s.q - p.born) / 4)
export const cap = (n) => Math.max(0, Math.min(100, n))
export const tuition = (s) =>
  s.school ? Math.round(courses[s.school.id][1] * (s.grant ? 0.55 : 1)) : 0
export const market = (q) => {
  // The same economic conditions apply to every household.
  const id = [
    0, 1, 2, 3, 4, 1, 0, 5, 3, 6, 2, 4, 0, 1, 5, 6, 2, 3, 4, 0, 2, 1, 3, 6, 4, 5, 1, 0, 3, 2, 5, 4,
  ][(q + Math.floor(q / 32) * 7) % 32]
  const [work, cost, returns, housing] = [
    [1, 1, 0.012, 1],
    [1.12, 1.04, 0.042, 1.03],
    [1, 1.14, -0.025, 1.01],
    [1.05, 0.94, 0.019, 1],
    [0.9, 1.06, -0.052, 0.95],
    [1.01, 1.02, 0.035, 1.04],
    [0.96, 0.98, 0.028, 0.98],
  ][id]
  return { id, work, cost, returns, housing }
}
export const price = (s) => Math.round(cities[s.city].price * market(s.q).housing)
export const rent = (s, home = s.home) =>
  home === 'own'
    ? 295
    : home === 'family'
      ? 0
      : Math.round(cities[s.city].rent * (home === 'share' ? 1 : 1.85))
export const sold = (s, key) =>
  Math.round(goods[key][0] * goods[key][2] * Math.max(0.25, 1 - (s.q - s.bought[key]) * 0.013))
export const worth = (s) =>
  s.cash +
  s.savings +
  s.fund +
  businessValue(s) +
  s.items.reduce((n, i) => n + sold(s, i), 0) +
  (s.home === 'own' ? price(s) - s.mortgage : 0) -
  s.loan
export const living = (s) => s.people.filter((p) => !p.dead)
export const partner = (s) => living(s).find((p) => p.role === 'spouse' || p.role === 'date')
export const kids = (s) => living(s).filter((p) => p.role === 'child')
export const level = (s) => (s.job ? s.ranks[s.job] || 0 : 0)
export function wage(s, id = s.job, rank = s.ranks[id] || 0) {
  const fee = id ? paths[id].wage * [1, 1.28, 1.66, 2.18][rank] : 510
  return Math.round(fee * cities[s.city].pay * (s.retired ? 0.7 : 1))
}
export function budget(s) {
  const pulse = market(s.q)
  const shifts = days(s, 'work')
  const trade = trading(s)
  const salary = s.company
    ? 0
    : Math.round(
        wage(s) *
          (Math.min(shifts, 5) + Math.max(0, shifts - 5) * 0.65) *
          pulse.work *
          (s.health < 25 ? 0.65 : 1)
      )
  const pension = s.retired ? Math.min(4600, 1000 + Math.floor(s.earnings / 300)) : 0
  const household = partner(s)?.role === 'spouse' ? Math.round(rent(s) * 0.4) + 360 : 0
  const upkeep = s.items.reduce((n, id) => n + goods[id][1], 0)
  const commute = owns(s, 'car') || owns(s, 'scooter') ? 0 : owns(s, 'bike') ? 40 : 185
  const family = kids(s).filter((p) => npcAge(s, p) < 18).length * 495
  const food = Math.round(850 * pulse.cost)
  const royalty = Math.round(s.works * 55 * (owns(s, 'studio') ? 2 : 1))
  const interest = Math.round(s.savings * 0.005)
  const principal = Math.min(s.mortgage, s.payment)
  const houseInterest = Math.round(s.mortgage * 0.009)
  const repay = Math.min(s.loan, 325)
  const loanInterest = Math.round(s.loan * 0.02 + Math.min(400, Math.max(0, -s.cash) * 0.04))
  const income = { sales: trade?.sales || 0, salary, pension, household, royalty, interest }
  const expenses = {
    operating: trade?.overhead || 0,
    food,
    commute,
    rent: rent(s),
    family,
    upkeep,
    tuition: tuition(s),
    principal,
    houseInterest,
    repay,
    loanInterest,
  }
  const total = (o) => Object.values(o).reduce((a, b) => a + b, 0)
  return {
    income,
    expenses,
    net: total(income) - total(expenses),
    fundChange: Math.round(s.fund * pulse.returns),
  }
}
export const educationRate = (s) => Math.min(1.5, days(s, 'study') * (owns(s, 'computer') ? 1.25 : 1))
export function promotion(s) {
  const rank = level(s)
  if (!s.job || s.company || rank === 3) return null
  const target = [4, 10, 18][rank]
  const credits = Math.floor(s.experience[s.job] || 0)
  const qualified = rank < 2 || s.degrees.some((id) => courses[id][2] === s.job)
  return { target, credits, qualified, ready: qualified && credits >= target }
}
export const available = (s, id) => !paths[id].course || s.degrees.includes(paths[id].course)
export const ambitions = {
  freedom: (s) => [s.savings >= 5000, s.home === 'own', worth(s) >= 150000],
  calling: (s) => [s.degrees.length > 0, Object.values(s.ranks).some((x) => x >= 2), s.works >= 3],
  roots: (s) => [
    living(s).filter((p) => p.bond >= 70).length >= 2,
    partner(s)?.role === 'spouse',
    kids(s).length > 0,
  ],
}
export function pay(s) {
  const b = budget(s)
  s.last = b
  s.cash += b.net - b.income.interest
  s.savings += b.income.interest
  s.earnings += b.income.salary + Math.max(0, b.income.sales - b.expenses.operating)
  if (s.company) {
    const trade = trading(s)
    s.company.clients = Math.min(10, Math.max(1.5, s.company.clients + trade.change))
    s.company.campaign = 0
    s.company.profit += trade.sales - trade.overhead
    s.company.losses = trade.sales < trade.overhead ? s.company.losses + 1 : 0
  }
  s.mortgage -= b.expenses.principal
  s.loan -= b.expenses.repay
  s.fund = Math.max(0, s.fund + b.fundChange)
  if (s.cash < 0 && s.savings > 0) {
    const transfer = Math.min(s.savings, -s.cash)
    s.cash += transfer
    s.savings -= transfer
  }
  return b
}

// A proprietor gives up salaried shifts. Unfilled orders affect repeat business.
// The forecast and settlement share the same quotes and operating costs.
export const rates = ['local', 'standard', 'premium']
export const opening = (s) => (s.job ? paths[s.job].wage * 18 : 0)
export const businessValue = (s) =>
  s.company ? Math.round(opening(s) * 0.55 + s.company.clients * 1700 + s.company.team * 1000) : 0
export function trading(s) {
  if (!s.company) return null
  const { team, clients, rate, campaign } = s.company
  const pulse = market(s.q)
  const base = paths[s.job].wage
  const i = rates.indexOf(rate)
  const capacity =
    days(s, 'work') * (s.health < 25 ? 0.65 : 1) +
    team * 2 +
    (days(s, 'work') > 0 && owns(s, paths[s.job].gear) ? 0.6 : 0)
  const demand = Math.max(
    0,
    (clients + campaign * 2.5) * [1.35, 1, 0.73][i] * (1 + 3 * (pulse.work - 1))
  )
  const filled = Math.min(capacity, demand)
  const sales = Math.round(base * filled * [2, 2.65, 3.45][i])
  const overhead = Math.round(base * 1.4 * pulse.cost + team * base * 3.6)
  const change =
    (rate === 'premium' ? -0.28 : rate === 'local' ? 0.45 : 0.08) +
    (campaign ? 0.85 : 0) +
    (filled < demand * 0.75 ? -0.8 : 0.22)
  return { capacity, demand, sales, overhead, change }
}
