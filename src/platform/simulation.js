import { pack, resume } from '../engine/life/sim.js'
import { exportSave } from './local.js'
const key = 'dolce-vita.simulation.v2'
let locked = false
export function loadSimulation() {
  try {
    const raw = localStorage.getItem(key)
    return raw ? resume(JSON.parse(raw)) : null
  } catch {
    locked = true
    return null
  }
}
export function persist(s, replace = false) {
  if (replace) locked = false
  if (locked) return false
  try {
    localStorage.setItem(key, JSON.stringify(pack(s)))
    return true
  } catch {
    return false
  }
}
export const download = (s) => exportSave({ ...pack(s), q: s.q, who: 'life' })
