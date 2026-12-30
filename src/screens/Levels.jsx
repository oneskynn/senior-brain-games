import Header from '../Header.jsx'
import { LEVELS, NAME_LEVELS } from '../lib/levels.js'

export default function Levels({ kind, start, ...props }) {
  const naming = kind === 'name'
  const levels = naming ? NAME_LEVELS : LEVELS
  const done = new Set(Object.values(props.data.days).flatMap((d) => (naming ? d.nameLevels : d.levels) ?? []))
  return (
    <div className="page">
      <Header title="단계 고르기" {...props} />
      <main className="wide">
        <ul className="levels">
          {levels.map((l) => (
            <li key={l.number}>
              <button className={done.has(l.number) ? 'level done' : 'level'} onClick={() => start(l.number)}>
                <strong>{l.number}단계</strong>
                <span>{l.theme}</span>
                <span>{naming ? `이름 ${l.choices}개 중 고르기` : `카드 ${l.cards}장`}</span>
                {done.has(l.number) && <em>완료함</em>}
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
