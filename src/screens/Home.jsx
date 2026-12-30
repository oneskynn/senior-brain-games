import Picture from '../Picture.jsx'
import Quilt from '../Quilt.jsx'
import { SoundButton } from '../Header.jsx'

export default function Home({ data, go, toggleSound, pick }) {
  return (
    <main className="home picker">
      <Quilt pics={['cosmos', 'kettle', 'persimmon', 'songpyeon']} />
      <div className="home-body">
        <h1>어떤 놀이를 <br />해 볼까요?</h1>
        <div className="picks">
          <button className="pick" onClick={() => pick('pair')}>
            <Picture id="tangerine" />
            <span><strong>같은 그림 찾기</strong>그림의 자리를 기억해요</span>
          </button>
          <button className="pick" onClick={() => pick('name')}>
            <Picture id="rabbit" />
            <span><strong>그림 이름 맞추기</strong>보고 이름을 골라요</span>
          </button>
        </div>
        <nav className="home-nav" aria-label="메뉴">
          <button className="secondary" onClick={() => go('records')}>활동 기록</button>
          <SoundButton on={data.sound} onClick={toggleSound} />
        </nav>
      </div>
    </main>
  )
}
