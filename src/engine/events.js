// Each event owns ordered choice effects. The matching locale owns its words.
// c = cash, h = resilience, k = skill, b = bond with the named person (or all).
function event(id, scene, person, icons, ...options) {
  return { id, scene, person, icons: icons.split(' '), options }
}
export const chapters = [
  [
    event(
      'keys',
      'city',
      null,
      'KeyRound Handshake Clock3',
      { job: 'owner', c: -1800, k: 5 },
      { job: 'caterer', c: 2400, b: -6 },
      { c: -450, b: 4 }
    ),
    event('book', 'kitchen', 'alma', 'BookOpen PencilLine', { b: 13, k: 6 }, { b: -12, c: 620 }),
    event(
      'solo',
      'stage',
      'elio',
      'Music Wallet Clock3',
      { c: -540, b: 14 },
      { c: 330, b: -10 },
      { h: -3, b: 7 }
    ),
    event('envelope', 'desk', 'teo', 'Mail Scale', { c: 1500, b: 8, risk: 1 }, { b: -6, k: 6 }),
  ],
  [
    event('plates', 'street', 'alma', 'Heart Coins', { c: -900, b: 15 }, { c: 950, b: -7 }),
    event('credit', 'desk', 'alma', 'PenLine BookOpen', { c: 1600, b: -16 }, { k: 8, b: 14 }),
    event('duet', 'stage', 'teo', 'Moon House', { b: 16, h: 3 }, { b: -4, h: 6 }),
    event('bill', 'street', 'elio', 'Banknote Handshake', { c: -1250, b: 16 }, { b: -5, k: 5 }),
  ],
  [
    event('test', 'desk', null, 'Stethoscope BriefcaseBusiness', { h: 12, c: -680 }, { h: -7, c: 880 }),
    event('lesson', 'kitchen', 'elio', 'CookingPot BookOpen', { k: 10, b: 12, h: -2 }, { b: 5, h: 5 }),
    event('chairs', 'city', 'teo', 'Heart Coffee', { b: 15, c: -400 }, { h: 4 }),
    event('will', 'desk', null, 'Scale KeyRound', { b: 5 }, { b: -4 }),
  ],
  [
    event('bowl', 'kitchen', null, 'Flower2 Heart', { b: 10 }, { h: 4 }),
    event('snow', 'street', null, 'DoorOpen Moon', { b: 10 }, { h: 2 }),
    event('lastSong', 'stage', null, 'Music Ear', { b: 9 }, { k: 5 }),
    event('window', 'city', null, 'Sun PenLine', { h: 2 }, { b: 8 }),
  ],
]
export const sequel = [
  [
    event('tape', 'desk', null, 'Headphones Archive', { k: 7 }, { b: 10 }),
    event('rights', 'street', null, 'Signature Scale', { c: 2200, b: -10, risk: 1 }, { c: -400, b: 9 }),
    event('room', 'kitchen', null, 'KeyRound Mic', { c: -950, k: 8 }, { h: 4, b: 6 }),
    event('premiere', 'stage', null, 'Music Scissors', { b: -12, k: 10 }, { b: 12 }),
  ],
  [
    event('copies', 'desk', null, 'Mail Coins', { c: -800, b: 10 }, { c: 1100, b: -6 }),
    event('garden', 'city', null, 'Flower2 Moon', { h: 9, c: -700 }, { c: 1100, h: -4 }),
    event('name', 'street', null, 'PenLine Heart', { b: -8, c: 950 }, { b: 15 }),
    event('missing', 'kitchen', null, 'Search Archive', { k: 10, h: -4 }, { b: 5, h: 4 }),
  ],
  [
    event('hearing', 'stage', null, 'Ear Heart', { c: -990, h: 11 }, { h: -5, b: 13 }),
    event('station', 'city', null, 'TrainFront Coffee', { c: -600, b: 18 }, { k: 7 }),
    event('contract', 'desk', null, 'Scale KeyRound', { c: 3200 }, { b: 9 }),
    event('supper', 'kitchen', null, 'CookingPot GlassWater', { b: 8, h: -3 }, { h: 5 }),
  ],
  [
    event('archive', 'desk', null, 'Mail Archive', { b: 6 }, { k: 8 }),
    event('stranger', 'street', null, 'Coffee Moon', { b: 14 }, { h: 2 }),
    event('air', 'stage', null, 'Mic Music', { k: 6 }, { b: 7 }),
    event('river', 'city', null, 'Sun Heart', { h: 1 }, { b: 9 }),
  ],
]
export const events = Object.fromEntries([...chapters, ...sequel].flat().map((e) => [e.id, e]))
