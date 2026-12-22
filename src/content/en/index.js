import { lia } from './lia.js'
import { heirs } from './heirs.js'
export const stories = { ...lia, ...heirs }
const euros = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})
export const money = (n) => euros.format(n)
export const signed = (n) => (n > 0 ? '+' : '') + money(n)
export const quarter = (q) =>
  ['Jan – Mar', 'Apr – Jun', 'Jul – Sep', 'Oct – Dec'][q % 4] + ' ' + (2025 + Math.floor(q / 4))
export const names = { lia: 'Lia Costa', alma: 'Alma Costa', elio: 'Elio Costa', teo: 'Teo Mori' }
export const jobs = {
  chef: 'Chef',
  owner: 'Restaurateur',
  caterer: 'Caterer',
  musician: 'Musician',
  editor: 'Editor',
}
export const people = {
  alma: [
    'Alma keeps a notebook of the last thing people say before they hang up.',
    'Alma moved into a room in Bologna with three other students.',
    'Alma took a job correcting proofs for a law publisher.',
    'Alma has fallen in love with a ceramicist named Vera.',
    'Alma and Vera bought a tiny print shop in Florence.',
    'Alma has started publishing local histories.',
    'Alma sold her share of the press to the apprentices.',
    'Alma is teaching neighbours to bind books.',
    'Alma and Vera have moved to a flat with a lift.',
  ],
  elio: [
    'Elio practises with a sock in the bell of his trumpet.',
    'Elio joined a touring band as a stand-in.',
    'Elio found a permanent seat in a little orchestra in Prato.',
    'Elio and Ludo exchanged rings at the town hall.',
    'Elio is teaching trumpet at night school.',
    'Elio wrote a score for a silent film.',
    'Elio has left the orchestra to work with students.',
    'Elio plays at the market for the sheer pleasure of it.',
    'Elio has given his best horn to a student.',
  ],
  teo: [
    'Teo plays piano at the Blue Finch after his shift at the post office.',
    'Teo took over the lease on the Blue Finch.',
    'Teo is starting a Sunday matinee for shift workers.',
    'Teo’s trio has finally made a record.',
    'Teo bought a secondhand piano for the club.',
    'Teo has sold the club to the drummer.',
    'Teo has joined a very competitive amateur choir.',
    'Teo takes the train to Pisa for lessons in harmony.',
    'Teo plays for a dance class every Wednesday.',
  ],
}
export const ties = {
  teo: 'Old friend',
  alma: 'Daughter',
  elio: 'Son',
  brother: 'Brother',
  sister: 'Sister',
  warm: 'Warm',
  distant: 'Distant',
  close: 'Close',
}
export const weather = {
  still: 'The markets are busy. Prices are holding steady.',
  festival: 'A festival brings visitors to Florence. Extra shifts pay more.',
  bills: 'Energy bills climb across Tuscany. Even the baker is wearing a coat indoors.',
  rail: 'Rail works keep day-trippers away. Shifts are shorter this quarter.',
  rain: 'Repairs on the riverfront slow trade. Fewer tables fill up at lunchtime.',
  visitors: 'The guest houses are full. Employers are bidding for extra hands.',
  heat: 'A poor olive harvest sends the price of groceries up.',
  market: 'A new produce market opens in Sant’Ambrogio. The weekly shop costs less.',
}
export const signs = {
  tired: 'I sit down to put my coat on now. Even on good days.',
  auditHint: 'The accountant has asked for the dinner receipts twice.',
  claimHint: 'The producer keeps asking if we signed in the same room.',
  debt: 'I know which bills come in brown envelopes without looking at the name.',
  distance: 'I’ve started hearing family news from the neighbours.',
  winter: 'I’m saving my breath for the things I still want to say.',
  skill: 'People are starting to ask for me by name. I can charge a little more.',
  first: 'I wake before the alarm lately, already thinking about the kitchen.',
  inherit: 'I keep picking up the phone to tell Mamma about my day.',
  strain: 'I keep finding my keys in the fridge after a double shift.',
  alone: 'I’m learning about birthdays a day too late.',
  talent: 'I try a new technique once and my hands remember the rest.',
  steady: 'The walk home feels a little shorter these days.',
  quiet: 'Today I heard the church bells all the way through to the last note.',
  pace: 'I can tell the day of the week by which shoes are by the door.',
  home: 'We sit a little longer at the table when I have time to listen.',
}
export const notes = {
  birth: 'I was born in Florence, two streets from the river.',
  past: 'Mamma let me open the trattoria on my own. I burnt the first pot of sauce.',
  today: 'A new year in Florence. I’m 44 today, and Mamma wants to talk about the future.',
  arrears: 'My debt has reached five figures. I sit down with the whole pile of envelopes.',
  audit: 'The tax office found the false receipt. The fine came to €2,700.',
  claim: 'Radio Filo found the forged signature. I paid €2,700 to settle the claim.',
  death: 'The entries stop here. The family gathers in Florence.',
  legacy: (e) => 'I inherited ' + money(e.amount) + ' and a bowl painted with blue flowers.',
  passage: (e) => e.count + ' quarters passed. My balance changed by ' + signed(e.amount) + '.',
}
export const labels = {
  story: 'Life',
  routine: 'Routine',
  people: 'People',
  journal: 'Journal',
  settings: 'Settings',
  location: 'Florence, Italy',
  age: 'Age',
  years: 'years',
  job: 'Occupation',
  balance: 'Bank balance',
  weekly: 'Weekly routine',
  edit: 'Edit routine',
  signs: 'On my mind',
  event: 'Life event',
  view: 'View all',
  saved: 'Game saved',
  failed: 'Session only',
  diary: 'Life journal',
  advance: 'Next quarter',
  outcome: 'In my journal',
  quiet: 'Between chapters',
  quietTitle: 'The shape of a week',
  skip: 'Continue to',
  city: 'Around Florence',
  pace: 'Each day’s focus repeats for 13 weeks. Select a day to change it. Your routine carries over until you change it.',
  apply: 'Save routine',
  cancel: 'Cancel',
  earn: 'Earnings',
  cost: 'Living & work costs',
  interest: 'Debt interest',
  delta: 'Quarterly change',
  forecast: 'This quarter',
  pending: 'Your new week is ready to save.',
  debt: 'Negative balances carry interest and take a toll on rest.',
  family: 'People in my life',
  life: 'Back to life',
  next: 'Next chapter',
  chapter: 'Chapter',
  heirs: 'Continue as',
  end: 'A life remembered',
  complete: 'End of the family story',
  again: 'Start a new life',
  confirm: 'Start over in 2025? This will replace the current save.',
  start: 'Start over',
  restart: 'New game',
  close: 'Close',
  export: 'Export save',
  import: 'Import save',
  storage:
    'Progress saves in this browser. Export a copy before moving the game, switching browsers or clearing data.',
  invalid: 'I couldn’t read that save. Your current game is unchanged.',
  replace: 'Replace your current game with the imported save?',
  sound: 'Sound effects',
  text: 'Larger text',
  help: 'How to play',
  on: 'On',
  off: 'Off',
  instructions:
    'Choose a response to write it in your journal. Adjust the week before advancing. Between chapters you can play each quarter or let the same routine run to the next story. Watch your balance and the signs in your notes.',
  inherited: 'Family archive',
  finish: 'Read the journal',
  ageAt: 'Age',
  memory: 'A memory',
  estate: 'Left to the family',
  unsaved: 'Storage is unavailable or contains an unreadable save. Export to keep this session.',
  warning: 'A change of plans',
  review: 'Review routine',
  quietIntro:
    'There’s time before the next chapter. I can change my week, take it one season at a time, or settle into this rhythm for a while.',
  upcoming: 'Your routine repeats each quarter. New health or money trouble can pause the journey.',
  details: 'Quarterly budget',
  back: 'Back',
  journalEntry: 'Journal entry',
  go: 'Continue',
  read: 'Read more',
  peopleIntro: 'While I’m making plans, so are they.',
  relative: 'Relationship',
  noted: 'Recorded in your journal',
}
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const habits = {
  work: ['Work', 'Earn wages. Too many shifts wear you down.'],
  family: ['Family', 'Stay close to the people you love.'],
  craft: ['Practice', 'Improve your craft. Materials cost €90 per quarter.'],
  walk: ['Walk', 'Make the long way home a habit.'],
  rest: ['Rest', 'Give your body time to recover.'],
}
export function remembrance(s, age) {
  const first = s.who === 'lia'
  const fate = first
    ? 'Lia died in Florence at ' +
      age +
      '. After her heart gave out, the market went on opening at six.'
    : names[s.who] +
      ' died at ' +
      age +
      '. That evening the family played the kitchen tape from beginning to end.'
  const life = first
    ? [
        'She ran her mother’s trattoria and kept the brass keys in her apron.',
        'She let the trattoria go and took its recipes into other people’s homes.',
        'She bought the place one more season. The lease ended, but Sunday lunch went on.',
      ][s.choices.keys]
    : s.choices.contract === 1
      ? 'Anyone can still hear the Costa voices at the library.'
      : 'The masters went into the radio vaults. The family kept a copy.'
  const close = Object.values(s.bonds).every((v) => v >= 35)
  return [
    fate,
    life,
    close
      ? 'For years afterwards, someone always set an extra place.'
      : 'Some of the family came a long way. There were long silences, then stories nobody else knew.',
  ]
}
