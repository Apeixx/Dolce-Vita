import { money, signed } from '../index.js'
import { scenes } from './scenes.js'
export { scenes }
export const cities = ['Naples', 'Bologna', 'Turin']
export const districts = ['Chiaia', 'Saragozza', 'San Salvario']
export const defaults = ['Mila Serra', 'Dario Leone', 'Viola Conti', 'Luca Neri']
const names = [
  [
    'Lucia',
    'Irene',
    'Arianna',
    'Gemma',
    'Adele',
    'Chiara',
    'Franca',
    'Eva',
    'Mina',
    'Alba',
    'Nadia',
    'Giulia',
  ],
  [
    'Mauro',
    'Enzo',
    'Dante',
    'Renzo',
    'Marco',
    'Paolo',
    'Ettore',
    'Bruno',
    'Dino',
    'Aldo',
    'Leo',
    'Sandro',
  ],
  [
    'Elena',
    'Gaia',
    'Nina',
    'Bianca',
    'Ada',
    'Luisa',
    'Silvia',
    'Linda',
    'Livia',
    'Lara',
    'Alice',
    'Serena',
  ],
  [
    'Diego',
    'Matteo',
    'Elia',
    'Andrea',
    'Nico',
    'Ugo',
    'Gino',
    'Fabio',
    'Rocco',
    'Davide',
    'Luigi',
    'Lino',
  ],
]
export const who = (p) => names[p.face][p.name]
export const full = (s) => s.name || names[s.face][s.personName] + ' ' + s.surname
export const origin = {
  grant: ['Study grant', '45% off tuition throughout your life'],
  garage: ['Uncle’s scooter', 'Better shift pay and no bus fares'],
  nest: ['Savings', 'An extra €3,000 in your pocket'],
}
export const goals = {
  freedom: ['A place of my own', 'Save €5,000', 'Own a home', 'Reach €150,000 net worth'],
  calling: [
    'Make my name',
    'Earn a qualification',
    'Reach a senior role',
    'Release three creative works',
  ],
  roots: ['A full house', 'Build two close bonds', 'Get married', 'Raise a child'],
}
export const jobs = {
  table: ['Catering', 'Salt & Sage', 'Kitchen hand', 'Line cook', 'Sous chef', 'Head chef'],
  trade: [
    'Restoration',
    'Vela Workshop',
    'Apprentice',
    'Artisan',
    'Master restorer',
    'Workshop director',
  ],
  lens: [
    'Photography',
    'Second Light',
    'Assistant photographer',
    'Photographer',
    'Photo editor',
    'Creative director',
  ],
  code: [
    'Technology',
    'Vetro Labs',
    'Junior developer',
    'Developer',
    'Lead engineer',
    'Engineering director',
  ],
  care: ['Nursing', 'Linden House', 'Staff nurse', 'Ward nurse', 'Senior nurse', 'Director of nursing'],
  law: ['Law', 'Corda Partners', 'Legal associate', 'Counsel', 'Senior counsel', 'Partner'],
  builds: [
    'Architecture',
    'Studio Aster',
    'Junior architect',
    'Architect',
    'Project lead',
    'Principal',
  ],
  clinic: ['Medicine', 'Solenne Clinic', 'Resident', 'Physician', 'Consultant', 'Medical director'],
}
export const track = (p) => Object.keys(jobs)[p.career]
export const occupation = (s) =>
  s.company
    ? 'Business owner'
    : s.retired
      ? 'Retired'
      : s.job
        ? jobs[s.job][2 + (s.ranks[s.job] || 0)]
        : 'Casual shifts'
export const degrees = {
  food: 'Culinary certificate',
  craft: 'Conservation certificate',
  arts: 'Photography diploma',
  tech: 'Software engineering diploma',
  nurse: 'Nursing degree',
  law: 'Law degree',
  design: 'Architecture degree',
  medicine: 'Medical degree',
}
export const goods = {
  bike: ['City bicycle', 'Cut transit expenses and speed up nursing rounds.'],
  knives: ['Carbon steel knives', 'Advance faster in the kitchen.'],
  tools: ['Restoration tools', 'Learn faster in the workshop.'],
  computer: ['Studio laptop', 'Study 25% faster and gain experience in design and technology.'],
  camera: ['Film camera', 'Build creative work faster and improve in photography.'],
  suit: ['Tailored suit', 'Build professional standing in law and medicine.'],
  piano: ['Upright piano', 'Produce more work per creative session.'],
  scooter: ['Sirocco scooter', 'Earn more on extra shifts. No transit fares.'],
  car: ['Vento touring car', 'Cheaper trips, better extra shifts and no bus fares.'],
  studio: ['Attic studio', 'Release works with four drafts and double your royalties.'],
}
export const places = {
  family: 'Family home',
  share: 'Shared flat',
  rent: 'Private rental',
  own: 'Owned apartment',
}
export const days = {
  work: ['Work', 'One recurring shift. Keep two days for a contracted job.'],
  study: ['Study', 'Earn a course credit per quarter while enrolled.'],
  friends: ['People', 'Tend to friendships, partners and family.'],
  exercise: ['Exercise', 'Build stamina and ease stress.'],
  rest: ['Rest', 'Protect your sleep and recover.'],
  create: ['Create', 'Make a draft for your next release.'],
}
export const season = [
  ['Steady trade', 'Wages and prices are holding.'],
  ['Festival season', 'Visitors fill the streets. Shift pay rises 12%.'],
  ['Prices climb', 'Groceries cost 14% more. Fund values are falling.'],
  ['A good harvest', 'Markets are full. Food gets cheaper and wages rise 5%.'],
  ['Local slowdown', 'Shifts pay 10% less. Homes are cheaper, too.'],
  ['Building boom', 'Property prices climb 4%. Funds are rising.'],
  ['A cautious recovery', 'Pay is down 4%. Investments begin to recover.'],
]
export const account = {
  sales: 'Business sales',
  operating: 'Payroll and overhead',
  salary: 'Take-home pay',
  pension: 'Pension',
  household: 'Spouse’s contribution',
  royalty: 'Royalties',
  interest: 'Interest to savings',
  food: 'Food and utilities',
  commute: 'Transport',
  rent: 'Housing',
  family: 'Children',
  upkeep: 'Upkeep',
  tuition: 'Tuition',
  principal: 'Mortgage principal',
  houseInterest: 'Mortgage interest',
  repay: 'Loan payment',
  loanInterest: 'Finance charges',
}
export const transfers = {
  deposit: 'Deposit',
  withdraw: 'Withdraw',
  invest: 'Invest',
  redeem: 'Sell units',
  borrow: 'Borrow',
  repay: 'Repay loan',
  mortgage: 'Pay down mortgage',
}
export const roles = {
  friend: 'Friend',
  parent: 'Parent',
  date: 'Partner',
  spouse: 'Spouse',
  child: 'Child',
  ex: 'Former partner',
  sibling: 'Sibling',
}
export const socials = {
  time: 'Spend time',
  gift: 'Give a gift · €210',
  date: 'Ask out',
  marry: 'Get married · €1,450',
  leave: 'Separate',
  ask: 'Ask for help',
}
export const activities = {
  shift: ['Extra shift', 'Earn money at the cost of a little sleep.'],
  doctor: ['See a doctor', 'Book a consultation and time to recover.'],
  trip: ['Weekend away', 'Rest and reconnect with a partner.'],
  make: ['Work on a piece', 'Build your portfolio outside the weekly routine.'],
  party: ['Meet someone', 'Pull up a chair at a neighbourhood gathering.'],
  show: ['Release a work', 'Earn a fee and royalties every quarter.'],
  lesson: ['Private lesson', 'Earn one extra course credit.'],
  volunteer: ['Volunteer', 'Get some fresh air and strengthen local ties.'],
}
export const signs = {
  ill: 'Even a short shift takes it out of me. I’m bringing home less pay.',
  tired: 'I’ve been falling asleep on the bus and missing my stop.',
  risk: 'The people asking questions have started writing my answers down.',
  separation: 'Even the good mornings have become a little formal.',
  absence: 'They’ve circled the two missing shifts on my rota. Another bad quarter and I’m out.',
  debt: 'I’m beginning to recognise the bank’s number by sight.',
  stalled: 'My books are still in the bag. I’m paying for a course I never get to.',
  talent: 'I see the next step before anyone has to tell me. This work comes easily.',
  strain: 'The only time I see daylight is through a window at work.',
  late: 'I take the long way round now, where there are benches.',
  books: 'I can tell which chapters I know by the stains on the pages.',
  start: 'The first time I paid for my own coffee, I kept the receipt.',
  window: 'There’s a new face behind the counter at the bakery.',
  walk: 'I’ve started walking home with the long shadows.',
  clean: 'For once I finished the washing before the rain started.',
  sun: 'This morning I opened the shutters before the church bells.',
}
export const news = [
  'has joined a neighbourhood choir.',
  'has a new circle of friends at the local pool.',
  'has taken a room out of town. Visits are harder now.',
  'is helping restore an old theatre.',
  'has found new work in',
  'is learning to sail.',
]
export function memory(s, { q, id, args: [a, b, c] }) {
  const name = () => who(s.people[a])
  switch (id) {
    case 'opened':
      return (
        'I struck out on my own in ' +
        jobs[a][0].toLowerCase() +
        '. I switched on the lights before the street lamps went out.'
      )
    case 'hire':
      return 'Another set of keys cut. We hired someone.'
    case 'release':
      return 'I paid severance and watched a desk get cleared in ten minutes.'
    case 'campaign':
      return 'The first handbills went out under doors at daybreak.'
    case 'operatingLoss':
      return 'Sales failed to cover our overhead. Three quarters in a row like this and we have to close.'
    case 'closure':
      return 'I closed the business and returned to casual shifts.'
    case 'soldFirm':
      return (
        'I sold the business for ' +
        money(a) +
        '. During my time at the helm we made ' +
        money(b) +
        ' in operating profit.'
      )
    case 'start':
      return (
        'I turned eighteen in 2025. I started with ' +
        { grant: 'a study grant', garage: 'my uncle’s scooter', nest: 'a little money in the bank' }[
          a
        ] +
        ' and a long list of things I wanted.'
      )
    case 'choice':
      return scenes[a][b + 2][1]
    case 'degree':
      return (
        'I turned the certificate over twice to see my name. I finished my ' +
        degrees[a].toLowerCase() +
        '.'
      )
    case 'enroll':
      return 'First day of my ' + degrees[a].toLowerCase() + '. I chose a seat near the front.'
    case 'drop':
      return 'I withdrew from my ' + degrees[a].toLowerCase() + '.'
    case 'eligible':
      return 'I have enough experience to ask for a promotion at ' + jobs[a][1] + '.'
    case 'job':
      return 'I signed with ' + jobs[a][1] + ' in ' + jobs[a][0].toLowerCase() + '.'
    case 'quit':
      return 'I left ' + jobs[a][1] + ' and went back to picking up casual shifts.'
    case 'promotion':
      return 'My new title at ' + jobs[a][1] + ' is ' + jobs[a][2 + b].toLowerCase() + '.'
    case 'warning':
      return 'I need two work days a week to keep my position at ' + jobs[a][1] + '.'
    case 'lost':
      return jobs[a][1] + ' took me off the rota. I’m back on casual shifts.'
    case 'bank':
      return transfers[a] + ' · ' + money(b)
    case 'buy':
      return 'I bought a ' + goods[a][0].toLowerCase() + ' for ' + money(b) + '.'
    case 'sell':
      return 'I sold my ' + goods[a][0].toLowerCase() + ' for ' + money(b) + '.'
    case 'home':
      return a === 'own'
        ? 'I can paint the walls any colour I want. I bought my first place here.'
        : 'I signed for a ' + places[a].toLowerCase() + '.'
    case 'move':
      return 'I unpacked the last box in ' + cities[a] + '.'
    case 'met':
      return 'I met ' + name() + ' at a table full of strangers.'
    case 'arrival':
      return name() + ' came home today. The smallest socks I have ever seen are drying over the sink.'
    case 'news':
      return (
        name() +
        ' ' +
        news[b] +
        (b === 4 ? ' ' + jobs[Object.keys(jobs)[c]][0].toLowerCase() + '.' : '')
      )
    case 'adult':
      return (
        name() +
        ' turned eighteen and is looking into ' +
        jobs[Object.keys(jobs)[b]][0].toLowerCase() +
        '.'
      )
    case 'child':
      return (
        name() +
        ' turned ' +
        b +
        '. ' +
        {
          1: 'A whole year on so little sleep.',
          6: 'I kept the first drawing from school.',
          12: 'There is music coming through the door at all hours.',
          16: 'I have to knock before going in now.',
        }[b]
      )
    case 'loss':
      return (
        name() +
        ' died. I still catch myself reaching for the phone.' +
        (b ? ' They left me ' + money(b) + '.' : '')
      )
    case 'left':
      return name() + ' left a key on the table and moved on.'
    case 'time':
      if (s.people[a].role === 'child' && s.log.length && s.people[a].born > q - 24)
        return 'I made a paper boat with ' + name() + '. The bath became the open sea.'
      return [
        'We missed two buses talking, ' + name() + ' and I.',
        'I spent an afternoon with ' + name() + '. We cooked enough to feed the whole building.',
        'I helped ' + name() + ' clear the balcony. We sat on overturned buckets until dusk.',
      ][s.people[a].face % 3]
    case 'gift':
      return name() + ' kept the wrapping paper. I think I chose well.'
    case 'marry':
      return name() + ' and I got married. Somebody threw rice into my shoes.'
    case 'leave':
      return name() + ' and I went our separate ways.'
    case 'date':
      return name() + ' reached for my hand on the walk home. We’re together now.'
    case 'ask':
      return name() + ' lent me a hand with €1,050. It cost more to ask than I expected.'
    case 'declined':
      return name() + ' would rather stay friends. We walked home a little apart.'
    case 'outing':
      return (
        {
          shift: 'I picked up an extra shift.',
          doctor: 'I saw a doctor and took a few mornings off.',
          trip: 'Two nights away and I could sleep through the night again.',
          make: 'I filled another page with ideas.',
          party: 'I went out for supper with strangers.',
          show: 'I put my work out into the world. The first royalties arrive next quarter.',
          lesson: 'A private lesson helped me get ahead.',
          volunteer: 'I spent Saturday sorting donated clothes with the neighbours.',
        }[a] + (b ? '  ' + signed(b) : '')
      )
    case 'ambition':
      return 'A promise kept. ' + goals[a][0] + '.'
    case 'birthday':
      return (
        'I turned ' +
        a +
        '. ' +
        {
          25: 'A quarter of a century.',
          40: 'I bought my own cake on the way home.',
          62: 'I can draw a pension if I choose to retire.',
          75: 'It took two breaths to put out the candles.',
        }[a]
      )
    case 'inherit':
      return 'The family divided the estate. My share was ' + money(a) + '.'
    case 'death':
      return 'The journal closes here, at ' + a + '.'
    default:
      return {
        adopt: 'The adoption is approved. In three quarters we’ll need a cot.',
        out: 'I moved out of the family home into a shared flat. Rent starts this quarter.',
        paid: 'The last mortgage payment cleared. I took the long walk home.',
        debt: 'My account has gone into overdraft. The bank is charging interest.',
        workout:
          'After a deep overdraft the bank sold my assets, restructured my debts and moved me into a shared flat.',
        symptom: 'I had to sit down halfway up the stairs. I should make time to rest.',
        sale: 'I sold my home and moved into a shared flat.',
        pension: 'I handed back my keys. I can still pick up casual work alongside my pension.',
        ready: 'I have enough drafts to release a new work.',
      }[id]
  }
}
export const nav = {
  life: 'Life',
  career: 'Career',
  school: 'Education',
  money: 'Finances',
  assets: 'Assets',
  people: 'People',
  diary: 'Journal',
}
export const routineDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const copy = {
  name: 'Full name',
  portrait: 'Portrait',
  city: 'Hometown',
  origin: 'A head start',
  goal: 'A life ambition',
  begin: 'Begin life',
  newLife: 'A life of your own',
  italy: 'Italy',
  start: 'Your story starts at eighteen. Where will you put down roots?',
  choose: 'Choose your portrait',
  day: 'Weekly routine',
  open: 'Explore',
  aim: 'My ambition',
  done: 'Fulfilled',
  next: 'Next quarter',
  year: 'One year',
  years: 'Four years',
  pending: 'Decide in Life first',
  now: 'This quarter',
  news: 'Around town',
  age: 'Age',
  balance: 'Available',
  net: 'Net worth',
  free: 'Free time',
  action: 'commitment',
  actions: 'commitments',
  back: 'Back to life',
  mind: 'On my mind',
  openTime:
    'Two commitments each quarter. Taking a job, enrolling, a personal visit or a special activity uses one. Your schedule repeats until you change it.',
  use: 'How will I spend my time?',
  result: 'Looking back',
  focus: 'This week, every week',
  travel: 'Plan my week',
  current: 'Current position',
  paid: 'Recurring shift',
  needed: 'Requires',
  apply: 'Take job',
  job: 'Job board',
  rank: 'Ask for promotion',
  top: 'Highest position',
  quit: 'Resign',
  retire: 'Retire',
  applied: 'Employed',
  per: 'per quarter',
  casual:
    'Pick up shifts without a contract. A permanent position needs at least two work days each week.',
  shifts: 'Keep at least two work days in your week. Two quarters below that cost you this job.',
  retired: 'Your pension pays automatically. Work days now earn a reduced casual rate.',
  read: 'Read more',
  graduated: 'Qualifications',
  school: 'Study options',
  course: 'Current course',
  drop: 'Withdraw',
  enroll: 'Enrol',
  tuition:
    'Tuition each quarter while enrolled. Each weekly study day earns a credit. A laptop adds 25%. Private lessons add a credit immediately.',
  credit: 'credits',
  enrolled: 'Enrolled',
  complete: 'Completed',
  available: 'Open entry',
  q: 'quarters',
  forecast: 'Quarterly outlook',
  house: 'My home',
  shop: 'Local market',
  owned: 'My belongings',
  buy: 'Buy',
  sell: 'Sell',
  move: 'Move in',
  towns: 'Relocate',
  account: 'Accounts',
  fund: 'Index fund',
  savings: 'Savings',
  loan: 'Personal loan',
  mortgage: 'Mortgage',
  owed: 'Outstanding',
  cash: 'Cash',
  amount: 'Amount in euros',
  transfer: 'Move money',
  income: 'Income',
  costs: 'Expenses',
  change: 'Net income',
  previous: 'Last quarter',
  family: 'My circle',
  ask: 'Get to know them',
  child: 'Grow the family',
  adopt: 'Adopt a child · €2,450',
  arrival: 'Arrival expected',
  housing:
    'Rent privately or buy a home. Adoption is open from 23 to 55, with or without a partner. Allow three quarters and €495 each quarter per child under 18.',
  estate: 'Your estate',
  life: 'A life remembered',
  legacy: 'Family journal',
  skills: 'Qualifications',
  heirs: 'Carry on as',
  again: 'Start a new life',
  notes: 'Life journal',
  help: 'Choose a weekly routine and two extra commitments each quarter. Explore careers and courses, earn money, move home and make time for people. Advance one quarter or let your week repeat. Longer advances stop for important changes. Cash shortfalls draw on savings, then overdraft. After death, you can continue as a child.',
  confirm: 'Start another life? This replaces the current simulation once you choose Begin life.',
  replace: 'Import this life? It will replace the current simulation.',
  invalid: 'That file could not be read. Your current life is unchanged.',
  legacyMode: 'The Costa story',
  simulation: 'Play the life simulator',
  error: 'That action is no longer available.',
  invalidName: 'Start with a letter. Use up to 32 letters, spaces, apostrophes or hyphens.',
  wait: 'No commitments left this quarter',
  cost: 'Not enough available cash',
  used: 'Already done this quarter',
  edit: 'Edit week',
  save: 'Keep this week',
  cancel: 'Cancel',
  settled: 'This action cannot be undone. Continue?',
  months: 'quarter',
  homeBuy: 'Buy outright',
  finance: 'Buy with mortgage',
  gallery: 'Creative portfolio',
  schoolReady: 'Graduation expected',
  pause: 'Choose study days to make progress',
  chooseLife: 'Life decision',
  brief: 'In my journal',
  visit: 'People',
  total: 'Total',
  bank: 'Transfer',
  market: 'Market conditions',
  restart: 'New life',
}
export function retrospective(s, years, count) {
  const jobsHeld = Object.keys(s.experience)
  const career =
    jobsHeld.length === 1 && !s.ranks[jobsHeld[0]]
      ? 'I worked as a ' + jobs[jobsHeld[0]][2].toLowerCase() + ' at ' + jobs[jobsHeld[0]][1] + '.'
      : jobsHeld.length
        ? 'The work took me from ' +
          jobs[jobsHeld[0]][2].toLowerCase() +
          ' to ' +
          jobs[jobsHeld.at(-1)][2 + (s.ranks[jobsHeld.at(-1)] || 0)].toLowerCase() +
          '.'
        : 'I made a living on my own terms.'
  return (
    'My last address was in ' +
    cities[s.city] +
    '. I lived to ' +
    years +
    '. ' +
    career +
    (s.log.some((e) => e.id === 'opened') ? ' For a time the name above the door was my own.' : '') +
    (s.works ? ' I put ' + s.works + ' works into the world.' : '') +
    (count ? ' My children have the journals.' : ' The last page is still blank.')
  )
}
export const info = {
  job: 'A shift means one work day every week for a quarter. Pay below is after tax, before local conditions. Promotions require experience. The final rank also requires a qualification in the field.',
  train:
    'Course credits carry across quarters. Withdrawing forfeits progress. Only one course can be active.',
  grant: 'Your study grant covers 45% of every course fee.',
  gear: 'Faster progress with',
  xp: 'experience',
  ready: 'Ready to apply',
  base: 'per weekly shift',
  loan: 'Personal credit up to €12,000. Interest is 2% per quarter plus up to €325 principal. Overdraft costs 4%, capped at €400. Below −€8,000 the bank can liquidate assets and restructure debt.',
  fund: 'Savings earn 0.5% each quarter and cover cash shortfalls automatically. The index fund rises and falls with the economy. Its next return is uncertain.',
  house:
    'A mortgage requires 20% down. Repay over 100 quarters with 0.9% quarterly interest on the outstanding balance. Selling deducts a 5% fee and clears the loan.',
  moving:
    'Relocation costs €940 and a commitment. You start in a shared flat and keep your career. Sell any owned home first.',
  ties: 'A visit takes one commitment per person per quarter. Friendship can lead to dating. Give a relationship two quarters and a private home before proposing. Separation from a spouse costs a quarter of your cash.',
  time: 'Set a focus for each day. The week repeats for thirteen weeks. Five or more days of work, study or creative work can be exhausting.',
  quit: 'Leaving returns you to casual work. Your rank and experience stay with you.',
  safe: 'Finish education or take a different job at any time.',
  noshift: 'Plan two work days in Routine to keep your position.',
  rank: 'Rank',
  fees: 'per quarter',
  deposit: 'Move-in fee',
  retire: 'At 62 you can retire permanently. Pension income depends on lifetime pay.',
  next: 'Next role',
  items: 'Use purchases to change what you can earn, learn and create. Resale values fall over time.',
  ongoing: 'In progress',
  make: 'Use creative days or spare time to build drafts. Release them for royalties.',
  sell: 'Sell home',
  school: 'School leaver',
  paused: 'No study days',
  family: 'Your family covers housing until age 25. Then you move to a shared flat.',
  monthly: 'Quarterly cash flow',
  routine: 'Routine',
  pay: 'Base pay',
  market: 'Housing price',
  full: 'Pay in full',
  down: 'Down payment',
  noMoney: 'Enter an affordable positive amount.',
  personal: 'Personal loan',
  child: 'Growing up',
  distant: 'Distant',
  familiar: 'Getting closer',
  close: 'Close',
  past: 'Remembered',
  timeSpent: 'You can see them again next quarter.',
  name: 'Name',
  view: 'View accounts',
  saving: 'To savings',
  jobs: 'Job requirements',
  credit: 'You have one credit towards your first course.',
  refund: 'Resale',
  reserved: 'No commitments left.',
  small: 'Until the age of 18, a child grows up with a guardian before taking over the journal.',
  closeTo: 'You can make a proposal once you are close.',
  roles: 'Career history',
  annual: 'Quarterly pay',
  end: 'Lifetime earnings',
  last: 'Last quarter',
  free: 'Free',
  study: 'Weekly study days',
  sunday: 'At least two shifts a week',
  level: 'Role',
  cash: 'Cash after settlement',
}
export const venture = {
  title: 'Work for yourself',
  business: 'My business',
  fee: 'Opening cost',
  begin: 'Open a business',
  pitch:
    'At the third rank you can leave your employer to start a firm in this profession. You exchange wages for sales and take responsibility for overhead and payroll.',
  risk: 'Work days and staff set your capacity. A low price brings repeat customers. Premium prices pay more per order but can cost you regulars. Unfilled orders hurt demand. Three consecutive losses close the business.',
  pricing: ['Local rates', 'Standard', 'Premium'],
  util: 'Orders / capacity',
  profit: 'Operating profit',
  overall: 'All-time profit',
  employees: 'Employees',
  hire: 'Hire · €1,100',
  release: 'Dismiss · €1,700',
  advertise: 'Advertise · €750',
  sell: 'Sell business',
  balance: 'Sales this quarter',
  loss: 'Consecutive losses',
  cost: 'Payroll & overhead',
  start:
    'Each employee adds two orders of capacity. Advertise for immediate demand and repeat business. Both take one commitment.',
}
