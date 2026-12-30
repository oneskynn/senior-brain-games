import Quilt from '../Quilt.jsx'
import { SoundButton } from '../Header.jsx'

const GAMES = {
  pair: {
    title: '같은 그림 찾기',
    text: '천천히 보고 기억한 다음, 같은 그림 두 장을 찾아보세요. 시간제한은 없습니다.',
    pics: ['cosmos', 'kettle', 'persimmon', 'songpyeon'],
  },
  name: {
    title: '그림 이름 맞추기',
    text: '그림을 보고 이름을 소리 내어 말한 다음, 알맞은 이름을 골라 보세요. 시간제한은 없습니다.',
    pics: ['rabbit', 'sunflower', 'fan', 'apple'],
  },
}

// 고른 게임의 시작 화면
export default function Intro({ kind, data, go, toggleSound, nextLevel, resumable, onPlay }) {
  const { title, text, pics } = GAMES[kind]
  return (
    <main className="home">
      <Quilt pics={pics} />
      <div className="home-body">
        <h1>{title}</h1>
        <p>{text}</p>
        <button className="primary" onClick={onPlay}>
          {resumable ? `${resumable.level}단계 이어하기` : `${nextLevel}단계 시작하기`}
        </button>
        <nav className="home-nav" aria-label="메뉴">
          <button className="secondary" onClick={() => go('levels')}>단계 고르기</button>
          <button className="secondary" onClick={() => go('howto')}>게임 방법</button>
          <button className="secondary" onClick={() => go('home')}>다른 놀이</button>
          <SoundButton on={data.sound} onClick={toggleSound} />
        </nav>
      </div>
    </main>
  )
}
