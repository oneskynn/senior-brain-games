import test from 'node:test'
import assert from 'node:assert/strict'
import { KINDS, NAME_LEVELS, PICTURES } from './levels.js'
import { chooseName, firstLetter, newQuiz, nextQuestion, restoreQuiz, showFirstLetter } from './quiz.js'

const answer = (q) => chooseName(q, q.questions[q.index].pic)
const wrongOf = (q) => q.questions[q.index].choices.find((p) => p !== q.questions[q.index].pic)

test('이름 맞추기 단계별 선택지 수가 PRD와 같다', () => {
  assert.deepEqual(NAME_LEVELS.map((l) => l.choices), [2, 2, 2, 3, 3, 3, 3, 3, 3, 3])
})

test('모든 그림은 한 가지 종류에만 속한다', () => {
  assert.deepEqual(KINDS.flat().sort(), Object.keys(PICTURES).sort())
})

test('단계마다 서로 다른 5문제와 올바른 선택지가 나온다', () => {
  for (const l of NAME_LEVELS) {
    for (let n = 0; n < 100; n++) {
      const q = newQuiz(l.number)
      assert.equal(new Set(q.questions.map((x) => x.pic)).size, 5)
      for (const { pic, choices } of q.questions) {
        assert.equal(new Set(choices).size, l.choices)
        assert.ok(choices.includes(pic))
        // 첫 글자 힌트로 정답을 가려낼 수 있어야 한다
        assert.equal(choices.filter((p) => firstLetter(p) === firstLetter(pic)).length, 1)
        assert.ok(!(choices.includes('ricecake') && choices.includes('songpyeon') && ['ricecake', 'songpyeon'].includes(pic)))
        const kind = KINDS.find((k) => k.includes(pic))
        assert.equal(choices.filter((p) => kind.includes(p)).length - 1, l.similar)
      }
      assert.ok(restoreQuiz(q))
    }
  }
})

test('정답이 아니어도 같은 문제에서 다시 고를 수 있다', () => {
  const q = newQuiz(4)
  const wrong = chooseName(q, wrongOf(q))
  assert.equal(wrong.phase, 'asking')
  assert.equal(wrong.index, 0)
  assert.equal(answer(wrong).phase, 'answered')
})

test('정답을 확인한 뒤에만 다음 문제로 가고, 5문제를 풀면 완료', () => {
  let q = newQuiz(1)
  assert.equal(nextQuestion(q), q)
  for (let i = 0; i < 5; i++) {
    assert.equal(q.index, i)
    q = answer(q)
    assert.equal(answer(q), q)
    q = nextQuestion(q)
  }
  assert.equal(q.phase, 'done')
})

test('첫 글자 힌트는 다음 문제에서 사라진다', () => {
  const q = showFirstLetter(newQuiz(1))
  assert.equal(q.hint, true)
  assert.equal(nextQuestion(answer(q)).hint, false)
})

test('손상된 이름 맞추기 저장값은 버린다', () => {
  const q = newQuiz(1)
  for (const bad of [null, {}, { ...q, index: 9 }, { ...q, phase: 'done' }, { ...q, level: 99 }, { ...q, questions: [null] }]) {
    assert.equal(restoreQuiz(bad), null)
  }
})
