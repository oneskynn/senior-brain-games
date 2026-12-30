import { restoreGame } from './game.js'
import { restoreQuiz } from './quiz.js'
import { LAST_LEVEL } from './levels.js'

const KEY = 'senior-brain-games:v1'

// days: { '2026-01-31': { seconds, pairs, levels: [완료한 단계 번호], names, nameLevels } }
// pairs·levels는 같은 그림 찾기, names·nameLevels는 그림 이름 맞추기의 기록이다.
const EMPTY = { sound: true, nextLevel: 1, nextNameLevel: 1, game: null, quiz: null, days: {} }
const EMPTY_DAY = { seconds: 0, pairs: 0, levels: [], names: 0, nameLevels: [] }

const validLevel = (n) => (n >= 1 && n <= LAST_LEVEL ? n : 1)

export function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return {
      sound: d.sound !== false,
      nextLevel: validLevel(d.nextLevel),
      nextNameLevel: validLevel(d.nextNameLevel),
      game: restoreGame(d.game),
      quiz: restoreQuiz(d.quiz),
      days: d.days && typeof d.days === 'object' ? d.days : {},
    }
  } catch {
    return EMPTY
  }
}

export function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    // 저장 공간을 쓸 수 없는 환경에서도 게임은 계속된다.
  }
}

// 기기의 현지 날짜 기준
export function dateKey(d = new Date()) {
  const two = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
}

// 예전 기록에는 이름 맞추기 항목이 없으므로 빈 값으로 채운다.
export const getDay = (data, key = dateKey()) => ({ ...EMPTY_DAY, ...data.days[key] })

export function addActivity(data, { seconds = 0, pairs = 0, level, names = 0, nameLevel }) {
  const key = dateKey()
  const day = getDay(data, key)
  return {
    ...data,
    days: {
      ...data.days,
      [key]: {
        seconds: day.seconds + seconds,
        pairs: day.pairs + pairs,
        levels: level ? [...day.levels, level] : day.levels,
        names: day.names + names,
        nameLevels: nameLevel ? [...day.nameLevels, nameLevel] : day.nameLevels,
      },
    },
  }
}
