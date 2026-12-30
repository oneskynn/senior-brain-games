import { shuffle } from './game.js'
import { KINDS, NAME_LEVELS, PICTURES, QUESTIONS } from './levels.js'

// 그림 이름 맞추기 규칙. 화면과 무관한 순수 함수만 둔다.
// phase: asking(고르는 중) → answered(정답 확인) → 다음 문제의 asking … → done(완료)

const kindOf = (pic) => KINDS.find((k) => k.includes(pic))

export const firstLetter = (pic) => PICTURES[pic].name[0]

// 첫 글자가 같으면 힌트가 소용없고, 송편은 떡이기도 하므로 함께 내지 않는다.
const confusing = (a, b) =>
  firstLetter(a) === firstLetter(b) || (['ricecake', 'songpyeon'].includes(a) && ['ricecake', 'songpyeon'].includes(b))

function makeQuestion(pic, level) {
  const others = shuffle(Object.keys(PICTURES)).filter((p) => p !== pic && !confusing(p, pic))
  const same = others.filter((p) => kindOf(p) === kindOf(pic)).slice(0, level.similar)
  const different = others.filter((p) => kindOf(p) !== kindOf(pic)).slice(0, level.choices - 1 - same.length)
  return { pic, choices: shuffle([pic, ...same, ...different]) }
}

export function newQuiz(levelNumber) {
  const level = NAME_LEVELS[levelNumber - 1]
  return {
    key: `${Date.now()}-${Math.random()}`,
    level: levelNumber,
    questions: shuffle(level.pool).slice(0, QUESTIONS).map((pic) => makeQuestion(pic, level)),
    index: 0,
    tried: null, // 방금 고른, 정답이 아닌 이름
    hint: false,
    phase: 'asking',
  }
}

export function chooseName(q, pic) {
  const question = q.questions[q.index]
  if (q.phase !== 'asking' || !question.choices.includes(pic)) return q
  return pic === question.pic ? { ...q, tried: null, phase: 'answered' } : { ...q, tried: pic }
}

export const showFirstLetter = (q) => (q.phase === 'asking' ? { ...q, hint: true } : q)

export function nextQuestion(q) {
  if (q.phase !== 'answered') return q
  if (q.index === q.questions.length - 1) return { ...q, phase: 'done' }
  return { ...q, index: q.index + 1, tried: null, hint: false, phase: 'asking' }
}

// 저장된 문제를 이어 풀 수 있는 상태로 되돌린다. 손상된 값이면 null.
export function restoreQuiz(q) {
  const level = NAME_LEVELS[q?.level - 1]
  const ok =
    level &&
    Array.isArray(q.questions) &&
    q.questions.length === QUESTIONS &&
    q.questions.every(
      (x) =>
        PICTURES[x?.pic] &&
        Array.isArray(x.choices) &&
        x.choices.length === level.choices &&
        x.choices.includes(x.pic) &&
        x.choices.every((p) => PICTURES[p]),
    ) &&
    Number.isInteger(q.index) &&
    q.index >= 0 &&
    q.index < QUESTIONS &&
    (q.phase === 'asking' || q.phase === 'answered')
  return ok ? { ...q, tried: null, hint: q.hint === true } : null
}
