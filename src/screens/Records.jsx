import { useState } from 'react'
import Header from '../Header.jsx'
import { Bloom } from '../Picture.jsx'
import { dateKey, getDay } from '../lib/storage.js'

function duration(seconds) {
  if (seconds === 0) return '아직 없음'
  const m = Math.floor(seconds / 60)
  if (m < 1) return '1분 미만'
  return m < 60 ? `${m}분` : `${Math.floor(m / 60)}시간 ${m % 60}분`
}

const levelText = (list) =>
  list.length ? `${[...new Set(list)].sort((a, b) => a - b).join(', ')}단계` : '아직 없음'

export default function Records(props) {
  const { days } = props.data
  const now = new Date()
  const today = getDay(props.data)
  const count = Object.keys(days).length
  const [offset, setOffset] = useState(0)

  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const year = first.getFullYear()
  const month = first.getMonth()
  const length = new Date(year, month + 1, 0).getDate()

  return (
    <div className="page">
      <Header title="활동 기록" {...props} />
      <main className="records">
        <section>
          <h2>{count ? `지금까지 ${count}일 함께하셨어요` : '첫 활동을 기다리고 있어요'}</h2>
          <dl>
            <div><dt>오늘 활동 시간</dt><dd>{duration(today.seconds)}</dd></div>
            <div><dt>오늘 찾은 그림 짝</dt><dd>{today.pairs}쌍</dd></div>
            <div><dt>오늘 맞힌 그림 이름</dt><dd>{today.names}개</dd></div>
          </dl>
          <h3>오늘 마친 단계</h3>
          <dl>
            <div><dt>같은 그림 찾기</dt><dd>{levelText(today.levels)}</dd></div>
            <div><dt>그림 이름 맞추기</dt><dd>{levelText(today.nameLevels)}</dd></div>
          </dl>
        </section>
        <section>
          <div className="month">
            <button className="secondary" onClick={() => setOffset(offset - 1)}>지난달</button>
            <h2 aria-live="polite">{year}년 {month + 1}월</h2>
            <button className="secondary" onClick={() => setOffset(offset + 1)} disabled={offset === 0}>다음 달</button>
          </div>
          <ol className="calendar">
            {['일', '월', '화', '수', '목', '금', '토'].map((d) => <li key={d} className="weekday">{d}</li>)}
            {Array.from({ length }, (_, i) => {
              const key = dateKey(new Date(year, month, i + 1))
              const joined = key in days
              return (
                <li
                  key={key}
                  className={[joined && 'joined', key === dateKey() && 'today'].filter(Boolean).join(' ')}
                  style={i === 0 ? { gridColumnStart: first.getDay() + 1 } : undefined}
                >
                  {joined && <Bloom />}
                  <span>{i + 1}{joined && <span className="sr">일 참여함</span>}</span>
                </li>
              )
            })}
          </ol>
          <p className="legend">꽃이 핀 날이 참여하신 날입니다.</p>
        </section>
      </main>
    </div>
  )
}
