import { useEffect, useRef, useState } from 'react'
import { addActivity, load, save } from './lib/storage.js'
import { newGame } from './lib/game.js'
import { newQuiz } from './lib/quiz.js'
import { LAST_LEVEL } from './lib/levels.js'
import { setSoundEnabled, stopSpeaking } from './lib/sound.js'
import Home from './screens/Home.jsx'
import Intro from './screens/Intro.jsx'
import HowTo from './screens/HowTo.jsx'
import Levels from './screens/Levels.jsx'
import Game from './screens/Game.jsx'
import NameGame from './screens/NameGame.jsx'
import Records from './screens/Records.jsx'

const TICK = 5 // 초
const IDLE_LIMIT = 2 * 60 * 1000 // 2분 넘게 손대지 않으면 활동 시간에서 뺀다

export default function App() {
  const [data, setData] = useState(load)
  const [screen, setScreen] = useState('home')
  const [kind, setKind] = useState('pair') // 고른 게임: pair(같은 그림 찾기) | name(그림 이름 맞추기)
  const lastTouch = useRef(0)

  useEffect(() => save(data), [data])
  useEffect(() => setSoundEnabled(data.sound), [data.sound])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (screen !== 'game') return
    lastTouch.current = Date.now()
    const touch = () => (lastTouch.current = Date.now())
    window.addEventListener('pointerdown', touch)
    window.addEventListener('keydown', touch)
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastTouch.current < IDLE_LIMIT) {
        setData((d) => addActivity(d, { seconds: TICK }))
      }
    }, TICK * 1000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('pointerdown', touch)
      window.removeEventListener('keydown', touch)
    }
  }, [screen])

  const go = (name) => {
    stopSpeaking()
    setScreen(name)
  }
  const setGame = (update) => setData((d) => ({ ...d, game: typeof update === 'function' ? update(d.game) : update }))
  const setQuiz = (quiz) => setData((d) => ({ ...d, quiz }))
  const start = (level) => {
    if (kind === 'name') setQuiz(newQuiz(level))
    else setGame(newGame(level))
    go('game')
  }
  const toggleSound = () => {
    setSoundEnabled(!data.sound)
    setData((d) => ({ ...d, sound: !d.sound }))
  }

  const pick = (name) => {
    setKind(name)
    go('intro')
  }

  const current = kind === 'name' ? data.quiz : data.game
  const nextLevel = kind === 'name' ? data.nextNameLevel : data.nextLevel
  const resumable = current && current.phase !== 'done' ? current : null
  const common = { data, go, toggleSound }

  if (screen === 'howto') return <HowTo {...common} kind={kind} />
  if (screen === 'levels') return <Levels {...common} kind={kind} start={start} />
  if (screen === 'records') return <Records {...common} />
  if (screen === 'intro') {
    return (
      <Intro
        {...common}
        kind={kind}
        nextLevel={nextLevel}
        resumable={resumable}
        onPlay={() => (resumable ? go('game') : start(nextLevel))}
      />
    )
  }
  if (screen === 'game' && kind === 'name' && data.quiz) {
    return (
      <NameGame
        {...common}
        quiz={data.quiz}
        setQuiz={setQuiz}
        start={start}
        onName={() => setData((d) => addActivity(d, { names: 1 }))}
        onComplete={(level) =>
          setData((d) => ({ ...addActivity(d, { nameLevel: level }), nextNameLevel: Math.min(level + 1, LAST_LEVEL) }))
        }
      />
    )
  }
  if (screen === 'game' && kind === 'pair' && data.game) {
    return (
      <Game
        {...common}
        game={data.game}
        setGame={setGame}
        start={start}
        onPair={() => setData((d) => addActivity(d, { pairs: 1 }))}
        onComplete={(level) =>
          setData((d) => ({ ...addActivity(d, { level }), nextLevel: Math.min(level + 1, LAST_LEVEL) }))
        }
      />
    )
  }
  return <Home {...common} pick={pick} />
}
