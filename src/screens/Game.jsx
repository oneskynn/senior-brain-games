import { useEffect, useState } from 'react'
import Header, { ListenButton } from '../Header.jsx'
import Picture, { CardBack } from '../Picture.jsx'
import { closeCards, hideCards, openCard, showHint } from '../lib/game.js'
import { LEVELS, PICTURES } from '../lib/levels.js'
import { playComplete, playFlip, playMatch, speak } from '../lib/sound.js'
import Result from './Result.jsx'

const CLOSE_AFTER = 3000
const PRAISE = ['잘하셨어요!', '기억력이 좋으시네요!']
const TEXT = {
  preview: '그림의 자리를 천천히 기억해 보세요.',
  find: '같은 그림 2장을 찾아보세요.',
  one: '똑같은 그림은 어디에 있을까요?',
  retry: '천천히 다시 찾아볼까요?',
  hint: '테두리가 있는 카드를 눌러 보세요.',
  done: '모두 찾으셨네요! 참 잘하셨어요.',
}

export default function Game({ game, setGame, start, onPair, onComplete, ...props }) {
  const { cards, matched, open, hint, phase, level } = game
  const [message, setMessage] = useState(phase === 'preview' ? TEXT.preview : TEXT.find)
  const [showResult, setShowResult] = useState(false)
  const waiting = open.length === 2

  // 새 판이 시작될 때마다 안내
  useEffect(() => {
    setShowResult(false)
    const text = phase === 'preview' ? TEXT.preview : TEXT.find
    setMessage(text)
    speak(phase === 'preview' ? `${text} 다 보셨으면 카드 뒤집기를 눌러 주세요.` : text)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.key])

  useEffect(() => {
    if (!waiting) return
    const t = setTimeout(() => {
      setGame(closeCards)
      setMessage(TEXT.find)
    }, CLOSE_AFTER)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waiting])

  // 마지막 그림을 확인할 시간을 준 뒤 축하 화면으로
  useEffect(() => {
    if (phase !== 'done') return
    const t = setTimeout(() => setShowResult(true), 1600)
    return () => clearTimeout(t)
  }, [phase])

  const say = (text) => {
    setMessage(text)
    speak(text)
  }

  const flipAll = () => {
    setGame(hideCards(game))
    playFlip()
    say(TEXT.find)
  }

  const press = (i) => {
    const next = openCard(game, i)
    if (next === game) return
    setGame(next)
    if (next.matched.length > matched.length) {
      onPair()
      if (next.phase === 'done') {
        onComplete(level)
        playComplete()
        say(TEXT.done)
      } else {
        playMatch()
        say(PRAISE[matched.length % PRAISE.length])
      }
    } else {
      playFlip()
      if (next.open.length === 2) say(TEXT.retry)
      else setMessage(TEXT.one)
    }
  }

  const askHint = () => {
    const next = showHint(game)
    if (next === game) return
    setGame(next)
    say(TEXT.hint)
  }

  if (phase === 'done' && showResult) {
    return <Result level={level} levels={LEVELS} pics={matched} praise="모두 찾으셨네요!" start={start} {...props} />
  }

  const total = cards.length / 2
  return (
    <div className="page game">
      <Header title={`${level}단계`} {...props} />
      <div className="status">
        <p className="message" aria-live="polite">{message}</p>
        <p className="progress">{total}쌍 중 <strong>{matched.length}쌍</strong> 찾음</p>
        <ListenButton on={props.data.sound} onClick={() => speak(message)} />
      </div>
      <main className={`board n${cards.length}`}>
        <div className="cards" key={game.key}>
          {cards.map((pic, i) => {
            const found = matched.includes(pic)
            const up = phase === 'preview' || found || open.includes(i)
            const hinted = hint.includes(i)
            const name = PICTURES[pic].name
            return (
              <button
                key={i}
                className={['card', up && 'up', found && 'found', hinted && 'hinted'].filter(Boolean).join(' ')}
                onClick={() => press(i)}
                aria-disabled={up}
                aria-label={`${i + 1}번째 카드, ${up ? name : '가려짐'}${found ? ', 찾음' : ''}${hinted ? ', 힌트' : ''}`}
              >
                <span className="flip">
                  <span className="side back"><CardBack /></span>
                  <span className="side front">
                    <Picture id={pic} />
                    <b>{name}</b>
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </main>
      <footer className="actions">
        {phase === 'preview' ? (
          <button className="primary" onClick={flipAll}>다 봤어요, 카드 뒤집기</button>
        ) : (
          <>
            <button className="primary" onClick={askHint} disabled={waiting || phase === 'done'}>힌트 보기</button>
            <button className="secondary" onClick={() => start(level)}>다시 시작</button>
            {level > 1 && <button className="secondary" onClick={() => start(level - 1)}>이전 단계</button>}
          </>
        )}
      </footer>
    </div>
  )
}
