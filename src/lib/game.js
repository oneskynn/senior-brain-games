import { LEVELS, PICTURES } from './levels.js'

// 게임 규칙. 화면과 무관한 순수 함수만 둔다.
// phase: preview(미리 보기) → playing(짝 찾기) → done(완료)

export function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function newGame(levelNumber) {
  const level = LEVELS[levelNumber - 1]
  const pics = shuffle(level.pool).slice(0, level.cards / 2)
  return {
    key: `${Date.now()}-${Math.random()}`,
    level: levelNumber,
    cards: shuffle([...pics, ...pics]),
    matched: [],
    open: [],
    hint: [],
    phase: 'preview',
  }
}

export const hideCards = (g) => (g.phase === 'preview' ? { ...g, phase: 'playing' } : g)

export function openCard(g, i) {
  const pic = g.cards[i]
  if (g.phase !== 'playing' || g.open.length === 2 || g.open.includes(i) || g.matched.includes(pic)) return g

  if (g.open.length === 0) {
    return { ...g, open: [i], hint: g.hint.includes(i) ? g.hint.filter((h) => h !== i) : [] }
  }
  if (g.cards[g.open[0]] !== pic) return { ...g, open: [g.open[0], i], hint: [] }

  const matched = [...g.matched, pic]
  const done = matched.length === g.cards.length / 2
  return { ...g, matched, open: [], hint: [], phase: done ? 'done' : 'playing' }
}

export const closeCards = (g) => (g.open.length === 2 ? { ...g, open: [] } : g)

// 한 장이 열려 있으면 그 짝을, 아니면 남은 그림 한 쌍의 자리를 알려준다.
export function showHint(g) {
  if (g.phase !== 'playing' || g.open.length === 2) return g
  const pic = g.open.length ? g.cards[g.open[0]] : g.cards.find((p) => !g.matched.includes(p))
  const hint = g.cards.flatMap((p, i) => (p === pic && !g.open.includes(i) ? [i] : []))
  return { ...g, hint }
}

// 저장된 게임을 이어 할 수 있는 상태로 되돌린다. 손상된 값이면 null.
export function restoreGame(g) {
  const level = LEVELS[g?.level - 1]
  const ok =
    level &&
    Array.isArray(g.cards) &&
    g.cards.length === level.cards &&
    g.cards.every((p) => PICTURES[p] && g.cards.filter((q) => q === p).length === 2) &&
    Array.isArray(g.matched) &&
    g.matched.every((p) => g.cards.includes(p)) &&
    (g.phase === 'preview' || g.phase === 'playing')
  return ok ? { ...g, open: [], hint: [] } : null
}
