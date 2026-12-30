import { useEffect, useRef, useState } from 'react'
import Header, { ListenButton } from '../Header.jsx'
import Picture from '../Picture.jsx'
import { NAME_LEVELS, PICTURES } from '../lib/levels.js'
import { chooseName, firstLetter, nextQuestion, showFirstLetter } from '../lib/quiz.js'
import { playComplete, playMatch, speak } from '../lib/sound.js'
import Result from './Result.jsx'

const SETTLE = 500 // 버튼을 두 번 눌러도 다음 문제가 잘못 눌리지 않게 잠시 기다린다
const TEXT = {
  ask: '이 그림의 이름은 무엇일까요?',
  aloud: '소리 내어 말하고 골라요.',
  right: '잘하셨어요!',
  retry: '천천히 다시 찾아볼까요?',
  done: '모두 맞히셨네요! 참 잘하셨어요.',
}

export default function NameGame({ quiz, setQuiz, start, onName, onComplete, ...props }) {
  const { questions, index, tried, hint, phase, level } = quiz
  const { pic, choices } = questions[index]
  const name = PICTURES[pic].name
  const answered = phase !== 'asking'
  const shownAt = useRef(0)
  // 화면에 보이는 짧은 문구와 읽어 줄 문장
  const opening = answered
    ? { text: TEXT.right, voice: `${name}. ${TEXT.right}` }
    : { text: TEXT.ask, voice: `${TEXT.ask} ${TEXT.aloud}` }
  const [message, setMessage] = useState(opening)

  const say = (text, voice = text) => {
    setMessage({ text, voice })
    speak(voice)
  }

  // 새 문제가 나올 때마다 안내
  useEffect(() => {
    if (phase === 'done') return
    shownAt.current = Date.now()
    say(opening.text, opening.voice)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.key, index])

  const settling = () => Date.now() - shownAt.current < SETTLE

  const choose = (choice) => {
    const next = chooseName(quiz, choice)
    if (next === quiz || settling()) return
    setQuiz(next)
    if (next.phase === 'answered') {
      onName()
      playMatch()
      say(TEXT.right, `${name}. ${TEXT.right}`)
    } else {
      say(TEXT.retry)
    }
  }

  const askHint = () => {
    const next = showFirstLetter(quiz)
    if (next === quiz || settling()) return
    setQuiz(next)
    say(`첫 글자는 "${firstLetter(pic)}"입니다.`)
  }

  const goNext = () => {
    const next = nextQuestion(quiz)
    if (next === quiz) return
    setQuiz(next)
    if (next.phase === 'done') {
      onComplete(level)
      playComplete()
      speak(TEXT.done)
    }
  }

  const restart = (n) => {
    if (!settling()) start(n)
  }

  if (phase === 'done') {
    return (
      <Result level={level} levels={NAME_LEVELS} pics={questions.map((q) => q.pic)} praise="모두 맞히셨네요!" start={start} {...props} />
    )
  }

  return (
    <div className="page game">
      <Header title={`${level}단계`} {...props} />
      <div className="status">
        <p className="message" aria-live="polite">{message.text}</p>
        <p className="progress">{questions.length}문제 중 <strong>{index + 1}번째</strong></p>
        <ListenButton on={props.data.sound} onClick={() => speak(message.voice)} />
      </div>
      <main className="quiz">
        <div className={answered ? 'frame found' : 'frame'} key={`${quiz.key}-${index}`}>
          <Picture id={pic} />
          {answered ? (
            <p className="answer">{name}</p>
          ) : hint ? (
            <p className="letter">{firstLetter(pic)}{'○'.repeat(name.length - 1)}</p>
          ) : (
            <p>{TEXT.aloud}</p>
          )}
        </div>
        <div className="choices">
          {choices.map((c) => (
            <button
              key={c}
              className={['choice', tried === c && 'tried', answered && c === pic && 'correct'].filter(Boolean).join(' ')}
              onClick={() => choose(c)}
              aria-disabled={answered}
            >
              {PICTURES[c].name}
            </button>
          ))}
        </div>
      </main>
      <footer className="actions">
        {answered ? (
          <button className="primary" onClick={goNext}>
            {index === questions.length - 1 ? '단계 마치기' : '다음 그림 보기'}
          </button>
        ) : (
          <>
            <button className="primary" onClick={askHint} disabled={hint}>힌트 보기</button>
            <button className="secondary" onClick={() => restart(level)}>다시 시작</button>
            {level > 1 && <button className="secondary" onClick={() => restart(level - 1)}>이전 단계</button>}
          </>
        )}
      </footer>
    </div>
  )
}
