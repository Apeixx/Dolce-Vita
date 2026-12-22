import {
  button,
  link,
  page,
  title,
  group,
  line,
  sub,
  delta,
  row,
  need,
  portrait,
  select,
  miniIcons,
  icon,
  t,
  l,
  quarter,
} from './components.js'
import { money } from '../../content/index.js'
import {
  paths,
  age,
  npcAge,
  level,
  available,
  promotion,
  wage,
  courses,
  tuition,
  educationRate,
  budget,
  market,
  cities,
  rent,
  price,
  sold,
  goods,
  owns,
  living,
  partner,
  days,
  focuses,
  worth,
  businessValue,
  opening,
  trading,
  rates,
} from '../../engine/life/economy.js'
import { canAdopt, projectTarget } from '../../engine/life/sim.js'
const h = t.info
const metrics = (items) =>
  '<div class="metrics">' +
  items.map(([k, v]) => '<div><span>' + k + '</span><strong>' + v + '</strong></div>').join('') +
  '</div>'
const controls = (...buttons) => '<div class="commands">' + buttons.join('') + '</div>'
const action = (s, id, label, cost = 0, use = '', reason = '') =>
  button(id, label, 'secondary', reason || need(s, cost, use))
const jobIcons = [
  'CookingPot',
  'Paintbrush',
  'Camera',
  'Laptop',
  'Stethoscope',
  'Scale',
  'Building2',
  'Heart',
]
const payLabel = (s, k) => money(wage(s, k)) + ' ' + h.base
function progress(n, total, label) {
  return `<div class="progress">${line(label, n + ' / ' + total)}<progress value="${n}" max="${total}"></progress></div>`
}
function company(s) {
  const v = t.venture
  const trade = trading(s)
  const firm = s.company
  return (
    group(
      v.business + ' · ' + t.jobs[s.job][0],
      sub(v.risk) +
        metrics([
          [v.util, trade.demand.toFixed(1) + ' / ' + trade.capacity.toFixed(1)],
          [v.balance, money(trade.sales)],
          [v.cost, money(trade.overhead)],
          [v.profit, delta(trade.sales - trade.overhead)],
          [v.overall, money(firm.profit)],
          [v.loss, firm.losses + ' / 3'],
        ]) +
        '<div class="segments">' +
        rates.map((r, i) => select('rate', r, v.pricing[i], firm.rate)).join('') +
        '</div>' +
        line(v.employees, firm.team + ' / 3') +
        sub(v.start) +
        controls(
          action(s, 'staff:hire', v.hire, 1100, 'staff', firm.team >= 3 ? v.employees : ''),
          action(s, 'staff:release', v.release, 1700, 'staff', !firm.team ? v.employees : ''),
          action(s, 'advertise', v.advertise, 750, 'advertise')
        ) +
        controls(page('week', l.edit), action(s, 'sellFirm', v.sell + ' · ' + money(businessValue(s))))
    ) + outlook(s)
  )
}
export function career(s) {
  if (s.company) return company(s)
  const v = t.venture
  const p = promotion(s)
  const id = s.job
  const current = group(
    t.occupation(s),
    sub(s.retired ? l.retired : id ? l.shifts : l.casual) +
      metrics([
        [h.pay, money(wage(s))],
        [h.annual, money(budget(s).income.salary)],
        [h.end, money(s.earnings)],
      ]) +
      (p
        ? progress(p.credits, p.target, h.xp) +
          line(h.next, t.jobs[id][3 + level(s)]) +
          (!p.qualified
            ? sub(l.needed + ' · ' + t.degrees[Object.keys(courses).find((k) => courses[k][2] === id)])
            : '')
        : '') +
      (s.job && !p ? sub(l.top) : '') +
      (id
        ? sub(
            h.gear + ' ' + t.goods[paths[id].gear][0] + (owns(s, paths[id].gear) ? ' · ' + l.owned : '')
          )
        : '') +
      controls(
        id ? action(s, 'quit', l.quit) : '',
        p ? action(s, 'promote', l.rank, 0, 'promotion', p.ready ? '' : h.jobs) : '',
        age(s) >= 62 && !s.retired ? action(s, 'retire', l.retire) : ''
      ) +
      (!s.retired && age(s) >= 60 ? sub(h.retire) : ''),
    id ? t.jobs[id][1] : l.current
  )
  const board = group(
    l.job,
    sub(h.job) +
      Object.keys(paths)
        .map((id, i) => {
          const open = available(s, id)
          const j = t.jobs[id]
          return row(
            j[2 + (s.ranks[id] || 0)] + ' · ' + j[1],
            payLabel(s, id) + ' · ' + (open ? l.available : t.degrees[paths[id].course]),
            s.job === id
              ? icon('Check')
              : open
                ? action(s, 'job:' + id, l.apply, 0, 'apply')
                : page('school', l.needed + icon('ChevronRight', 16)),
            jobIcons[i]
          )
        })
        .join('')
  )
  return (
    current +
    (s.job
      ? group(
          v.title,
          sub(v.pitch) +
            line(v.fee, money(opening(s))) +
            controls(action(s, 'open', v.begin, opening(s), 'open', level(s) < 2 ? v.pitch : ''))
        )
      : '') +
    (s.retired ? '' : board) +
    group(
      h.roles,
      sub(h.quit) +
        Object.keys(s.experience)
          .map((id) => line(t.jobs[id][1], t.jobs[id][2 + (s.ranks[id] || 0)]))
          .join('')
    )
  )
}
function studySummary(s) {
  if (!s.school) return ''
  const { id, credits } = s.school
  const rate = educationRate(s)
  const remain = Math.max(1, Math.ceil((courses[id][0] - credits) / rate))
  return (
    progress(credits, courses[id][0], t.degrees[id]) +
    line(l.schoolReady, rate ? quarter(s.q + remain) : l.pause)
  )
}
export function school(s) {
  const active = s.school
  return (
    group(
      l.graduated,
      sub([h.school, ...s.degrees.map((d) => t.degrees[d])].join(' · ')) +
        (s.grant ? sub(h.grant) : '') +
        (s.credit ? sub(h.credit) : '') +
        (active
          ? studySummary(s) +
            controls(
              action(s, 'drop', l.drop),
              action(s, 'outing:lesson', t.activities.lesson[0] + ' · €230', 230, 'lesson'),
              page('week', l.edit)
            )
          : '')
    ) +
    group(
      l.school,
      sub(l.tuition + ' ' + h.train) +
        Object.entries(courses)
          .map(([id, [credits, fee, track]]) => {
            const rate = tuition({ ...s, school: { id } })
            return row(
              t.degrees[id],
              credits + ' ' + l.credit + ' · ' + money(rate) + ' ' + l.per + ' · ' + t.jobs[track][0],
              s.degrees.includes(id)
                ? icon('CircleCheck')
                : active?.id === id
                  ? page('week', l.enrolled)
                  : action(s, 'enroll:' + id, l.enroll, 0, 'enroll', active ? h.ongoing : ''),
              'GraduationCap'
            )
          })
          .join('')
    )
  )
}
function outlook(s) {
  const b = budget(s)
  const rows = (obj, m) =>
    Object.entries(obj)
      .filter(([, n]) => n)
      .map(([k, n]) => line(t.account[k], delta(m * n)))
      .join('')
  return group(
    l.forecast,
    sub(t.season[market(s.q).id].join(' · ')) +
      '<div class="flow"><div><h3>' +
      l.income +
      '</h3>' +
      rows(b.income, 1) +
      '</div><div><h3>' +
      l.costs +
      '</h3>' +
      rows(b.expenses, -1) +
      '</div></div>' +
      line(l.change, delta(b.net)) +
      line(h.cash, money(s.cash + b.net - b.income.interest)) +
      (s.last ? line(l.previous, delta(s.last.net)) : '')
  )
}
export function finance(s, u) {
  const amount = u.amount
  const available = {
    deposit: s.cash,
    withdraw: s.savings,
    invest: s.cash,
    redeem: s.fund,
    borrow: 12000 - s.loan,
    repay: Math.min(s.loan, s.cash),
    mortgage: Math.min(s.mortgage, s.cash),
  }
  const accounts = metrics([
    [l.cash, money(s.cash)],
    [l.savings, money(s.savings)],
    [l.fund, money(s.fund)],
    [l.loan, money(s.loan)],
    [l.mortgage, money(s.mortgage)],
    [l.net, money(worth(s))],
  ])
  return (
    group(
      l.account,
      accounts +
        sub(h.fund) +
        sub(h.loan) +
        '<div class="amount"><label>' +
        l.amount +
        '<input id="amount" type="number" min="1" step="1" value="' +
        amount +
        '"></label>' +
        controls(...[100, 500, 1000, 5000].map((n) => link('amount:' + n, money(n)))) +
        '</div>' +
        controls(
          ...Object.entries(t.transfers).map(([key, label]) =>
            button(
              'bank:' + key,
              label,
              'secondary',
              amount > available[key] || amount < 1 ? h.noMoney : '',
              'data-limit="' + available[key] + '"'
            )
          )
        )
    ) + outlook(s)
  )
}
const itemIcons = [
  'Bike',
  'CookingPot',
  'Paintbrush',
  'Laptop',
  'Camera',
  'UserRound',
  'Music',
  'Route',
  'Car',
  'House',
]
export function assets(s) {
  const owned = s.home === 'own'
  const cost = price(s)
  const deposit = cost - Math.floor(cost * 0.8)
  return (
    group(
      t.places[s.home],
      line(l.per, money(rent(s))) +
        (s.home === 'family' ? sub(h.family) : '') +
        (owned
          ? line(h.market, money(cost)) +
            line(l.mortgage, money(s.mortgage)) +
            controls(action(s, 'sale', h.sell + ' · ' + money(Math.floor(cost * 0.95) - s.mortgage)))
          : ['share', 'rent']
              .filter((id) => id !== s.home)
              .map((id) =>
                row(
                  t.places[id],
                  money(rent(s, id)) + ' ' + l.per,
                  action(
                    s,
                    'home:' + id,
                    l.move + ' · ' + money(id === 'share' ? 400 : 900),
                    id === 'share' ? 400 : 900
                  ),
                  'House'
                )
              )
              .join('') +
            line(h.market, money(cost)) +
            controls(
              action(s, 'home:own', l.finance + ' · ' + money(deposit), deposit),
              action(s, 'home:cash', l.homeBuy, cost)
            )) +
        sub(h.house),
      t.cities[s.city]
    ) +
    group(
      l.shop,
      sub(h.items) +
        Object.keys(goods)
          .sort((a, b) => Number(owns(s, b)) - Number(owns(s, a)))
          .map((id) => {
            const [price, upkeep] = goods[id]
            return row(
              t.goods[id][0] + (owns(s, id) ? ' · ' + l.owned : ''),
              t.goods[id][1] + ' ' + money(upkeep) + ' ' + l.per + '.',
              owns(s, id)
                ? action(s, 'sell:' + id, l.sell + ' · ' + money(sold(s, id)))
                : action(s, 'buy:' + id, l.buy + ' · ' + money(price), price),
              itemIcons[Object.keys(goods).indexOf(id)]
            )
          })
          .join('')
    ) +
    group(
      l.towns,
      sub(h.moving) +
        t.cities
          .map((city, i) =>
            i === s.city
              ? ''
              : row(
                  city,
                  money(cities[i].rent) + ' ' + l.per + ' · ' + t.places.share,
                  action(s, 'move:' + i, l.move, 940, 'move', owned ? h.sell : ''),
                  'MapPin'
                )
          )
          .join('')
    )
  )
}
export function people(s) {
  return (
    group(
      l.family,
      sub(h.ties) +
        living(s)
          .map((p) => {
            const id = p.id
            const adult = npcAge(s, p) >= 18
            const dating = partner(s)?.id === id
            const relationship = p.bond < 35 ? h.distant : p.bond < 70 ? h.familiar : h.close
            const visit = (k, cost = 0, reason = '') =>
              action(s, 'social:' + id + ':' + k, t.socials[k], cost, 'visit' + id, reason)
            const desc = adult
              ? t.jobs[t.track(p)][0] +
                (p.news
                  ? ' · ' +
                    t.who(p) +
                    ' ' +
                    t.news[p.news] +
                    (p.news === 4 ? ' ' + t.jobs[t.track(p)][0].toLowerCase() + '.' : '')
                  : '')
              : h.child
            return `<div class="contact">${portrait(p.face, npcAge(s, p))}<div><h3>${t.who(p)} · ${npcAge(s, p)}</h3><b>${t.roles[p.role]} · ${relationship}</b>${sub(desc)}
      ${controls(
        visit('time'),
        visit('gift', 210),
        adult && p.role === 'friend' && !partner(s) ? visit('date') : '',
        p.role === 'date'
          ? visit(
              'marry',
              1450,
              p.bond < 75 || s.q - p.since < 2 || !['own', 'rent'].includes(s.home) ? h.closeTo : ''
            )
          : '',
        dating ? visit('leave') : '',
        !p.asked && p.bond >= 70 && npcAge(s, p) >= 21 ? visit('ask') : ''
      )}</div></div>`
          })
          .join('') +
        controls(action(s, 'outing:party', t.activities.party[0] + ' · €90', 90, 'party'))
    ) +
    group(
      l.child,
      sub(l.housing) +
        (s.arrival !== null
          ? line(l.arrival, quarter(s.arrival))
          : controls(action(s, 'adopt', l.adopt, 2450, 'adopt', canAdopt(s) ? '' : l.housing)))
    )
  )
}
export function routine(s, u) {
  const { draft, day } = u
  const model = { ...s, week: draft }
  return (
    group(
      l.focus,
      sub(h.time) +
        '<div class="planner">' +
        draft
          .map((k, i) =>
            select('day', i, t.routineDays[i] + icon(miniIcons[k], 22) + t.days[k][0], day, k)
          )
          .join('') +
        '</div>' +
        '<div class="habits">' +
        focuses
          .map((k) =>
            select(
              'set',
              k,
              icon(miniIcons[k], 20) +
                '<strong>' +
                t.days[k][0] +
                '</strong><span>' +
                t.days[k][1] +
                '</span>' +
                (draft[day] === k ? icon('Check') : ''),
              draft[day],
              k
            )
          )
          .join('') +
        '</div>' +
        line(l.change, delta(budget(model).net)) +
        (days(model, 'work') < 2 && s.job ? sub(h.noshift) : '') +
        studySummary(model) +
        controls(page('life', l.cancel), button('week', l.save + icon('Check'), 'primary')),
      page('life', l.back)
    ) +
    group(
      l.gallery,
      sub(h.make) +
        progress(s.art, projectTarget(s), t.days.create[0]) +
        line(t.account.royalty, money(budget(s).income.royalty))
    ) +
    outlook(model)
  )
}
