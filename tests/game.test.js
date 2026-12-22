import { test } from 'node:test'
import assert from 'node:assert/strict'
import { advance, current, decide, inherit, plan, restore, sign, start } from '../src/engine/game.js'
import { world, budget, age, children, lives } from '../src/engine/world.js'
import { events } from '../src/engine/events.js'
import { stories } from '../src/content/index.js'

function play(s, path = 0) {
  let turns = 0
  while (s.phase !== 'ended') {
    const e = current(s)
    if (e) {
      const body = stories[e.id][2]
      assert.ok(typeof body === 'function' ? body(s).length : body.length)
      s = decide(s, path % e.options.length)
    }
    s = advance(s, !e)
    assert.ok(++turns < 32)
    assert.deepEqual(restore(JSON.stringify(s)), s)
  }
  return s
}
test('catalogue matches available decisions', () => {
  for (const e of Object.values(events)) {
    assert.equal(e.options.length, e.icons.length)
    assert.equal(stories[e.id].length, 3 + e.options.length)
  }
})
test('one decision per event, persisted routine and deterministic advancement', () => {
  const s = start(0.1)
  assert.throws(() => advance(s, true))
  const d = decide(s, 1)
  assert.equal(s.cash, 4280)
  assert.throws(() => decide(d, 0))
  assert.throws(() => plan(s, ['walk']))
  const w = plan(d, Array(7).fill('work'))
  const a = advance(w)
  assert.equal(a.cash, w.cash + budget(w).net)
  assert.deepEqual(a.week, w.week)
  assert.deepEqual(world(a.q), world(advance(d).q))
  assert.notEqual(sign(a), sign(advance(d)))
})
test('fast-forward preserves the result of every quarter and autonomous milestones', () => {
  let s = start(0.7)
  for (let i = 0; i < 4; i++) s = advance(decide(s, 0))
  let fast = advance(s, true)
  assert.equal(fast.q, 9)
  while (!current(fast)) fast = advance(fast, true)
  while (!current(s)) s = advance(s)
  assert.deepEqual({ ...fast, log: fast.log.filter((e) => e.type !== 'passage') }, s)
  assert.ok(lives(s).every((p) => p.stage > 0))
  assert.ok(s.log.find((e) => e.type === 'audit'))
})
test('both heirs can finish, retain family history and cannot inherit twice', () => {
  for (const i of [0, 1, 2]) {
    const end = play(start(i * 0.4), i)
    assert.ok(age(end) >= 75 && age(end) <= 76)
    assert.throws(() => advance(end))
    for (const child of children) {
      const next = inherit(end, child)
      assert.equal(next.q, end.q)
      assert.equal(next.history[0].log.length, end.log.length)
      const final = play(next, i)
      assert.equal(final.who, child)
      assert.throws(() => inherit(final, child))
    }
  }
})
test('invalid saves cannot introduce markup or invalid activities', () => {
  for (const patch of [
    { version: 3 },
    { log: [{ type: 'passage', q: 0, count: '<div>', amount: 0 }] },
    { week: ['nothing'] },
  ]) {
    assert.throws(() => restore(JSON.stringify({ ...start(), ...patch })))
  }
})
test('a long skip stops when the account falls into debt', () => {
  let s = start(0.3)
  for (let i = 0; i < 4; i++) s = advance(decide(s, 1))
  const fast = advance(plan(s, Array(7).fill('rest')), true)
  assert.ok(fast.q < 60 && fast.cash < 0)
  assert.ok(fast.log.some((e) => e.q === fast.q && e.type === 'debt'))
})
