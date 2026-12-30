import { useState } from 'react'
import Header from '../Header.jsx'
import Picture, { Bloom } from '../Picture.jsx'
import { LAST_LEVEL, PICTURES } from '../lib/levels.js'

// 두 게임이 함께 쓰는 단계 완료 화면
export default function Result({ level, levels, pics, praise, start, ...props }) {
  // 이번에 만난 그림 하나로 추억 이야기를 건넨다.
  const [pic] = useState(() => pics[Math.floor(Math.random() * pics.length)])
  const last = level === LAST_LEVEL
  return (
    <div className="page">
      <Header title={`${level}단계 완료`} {...props} />
      <main className="result">
        <Bloom />
        <h2>{praise}<br />참 잘하셨어요.</h2>
        <div className="memory">
          <Picture id={pic} />
          <p>{PICTURES[pic].memory}</p>
        </div>
        <div className="result-actions">
          {last ? (
            <button className="primary" onClick={() => props.go('levels')}>단계 고르기</button>
          ) : (
            <button className="primary" onClick={() => start(level + 1)}>
              다음 단계 하기 <small>{level + 1}단계, {levels[level].theme}</small>
            </button>
          )}
          <button className="secondary" onClick={() => start(level)}>{level}단계 다시 하기</button>
        </div>
      </main>
    </div>
  )
}
