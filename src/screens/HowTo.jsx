import { useEffect } from 'react'
import Header from '../Header.jsx'
import { speak } from '../lib/sound.js'

const PAIR_STEPS = [
  '그림이 모두 보입니다. 어디에 무엇이 있는지 천천히 기억해 보세요.',
  '다 보셨으면 "카드 뒤집기"를 눌러 주세요. 그림이 가려집니다.',
  '카드를 두 장 눌러 같은 그림을 찾아보세요. 다르면 3초 뒤에 다시 가려집니다.',
  '잘 생각나지 않으면 "힌트 보기"를 눌러 주세요. 몇 번이든 괜찮습니다.',
]
const NAME_STEPS = [
  '화면 가운데에 그림이 한 장 나옵니다. 무엇인지 천천히 살펴보세요.',
  '그림의 이름을 소리 내어 말해 보세요.',
  '아래에서 알맞은 이름을 눌러 주세요. 다른 이름을 눌러도 다시 고를 수 있습니다.',
  '잘 생각나지 않으면 "힌트 보기"를 눌러 주세요. 이름의 첫 글자를 알려 드립니다.',
]

export default function HowTo({ kind, ...props }) {
  const steps = kind === 'name' ? NAME_STEPS : PAIR_STEPS
  const read = () => speak(steps.join(' '))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(read, [])
  return (
    <div className="page">
      <Header title="게임 방법" {...props} />
      <main className="narrow">
        <ol className="steps">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <button className="primary" onClick={read} disabled={!props.data.sound}>
          {props.data.sound ? '음성으로 다시 듣기' : '소리를 켜면 들을 수 있어요'}
        </button>
      </main>
    </div>
  )
}
