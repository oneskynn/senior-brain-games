import test from 'node:test'
import assert from 'node:assert/strict'
import { LEVELS, PICTURES } from './levels.js'
import { newGame, hideCards, openCard, closeCards, showHint, restoreGame } from './game.js'

const fixed = { key: 'k', level: 1, cards: ['apple', 'pear', 'apple', 'pear'], matched: [], open: [], hint: [], phase: 'playing' }

test('단계별 카드 수가 PRD와 같다', () => {
  assert.deepEqual(LEVELS.map((l) => l.cards), [4, 4, 4, 6, 6, 6, 8, 8, 8, 12])
})

test('모든 단계는 서로 다른 그림이 정확히 2장씩 나온다', () => {
  for (const l of LEVELS) {
    for (let n = 0; n < 50; n++) {
      const g = newGame(l.number)
      assert.equal(g.cards.length, l.cards)
      assert.equal(new Set(g.cards).size, l.cards / 2)
      assert.ok(g.cards.every((p) => PICTURES[p]))
      assert.ok(restoreGame(g))
    }
  }
})

test('미리 보기 중에는 카드가 눌리지 않는다', () => {
  const g = { ...fixed, phase: 'preview' }
  assert.equal(openCard(g, 0), g)
  assert.equal(hideCards(g).phase, 'playing')
})

test('같은 그림은 열린 채 유지되고 모두 맞추면 완료', () => {
  let g = openCard(openCard(fixed, 0), 2)
  assert.deepEqual(g.matched, ['apple'])
  assert.equal(g.phase, 'playing')
  g = openCard(openCard(g, 1), 3)
  assert.equal(g.phase, 'done')
})

test('다른 그림이면 닫힐 때까지 세 번째 카드는 열리지 않는다', () => {
  const g = openCard(openCard(fixed, 0), 1)
  assert.deepEqual(g.open, [0, 1])
  assert.equal(openCard(g, 2), g)
  assert.deepEqual(closeCards(g).open, [])
})

test('같은 카드를 두 번 눌러도 짝이 되지 않는다', () => {
  const g = openCard(fixed, 0)
  assert.equal(openCard(g, 0), g)
})

test('힌트는 열린 카드의 짝, 없으면 한 쌍을 알려준다', () => {
  assert.deepEqual(showHint(fixed).hint, [0, 2])
  assert.deepEqual(showHint(openCard(fixed, 1)).hint, [3])
  assert.deepEqual(openCard(showHint(fixed), 0).hint, [2])
})

test('손상된 저장값은 버린다', () => {
  for (const bad of [null, {}, { ...fixed, cards: ['x'] }, { ...fixed, phase: 'done' }, { ...fixed, level: 99 }]) {
    assert.equal(restoreGame(bad), null)
  }
})
