export function SoundButton({ on, onClick }) {
  return (
    <button className="plain" onClick={onClick} aria-pressed={on}>
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 19V5L7.5 9.5Z" fill="currentColor" />
        {on ? <path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
      </svg>
      {on ? '소리 켜짐' : '소리 꺼짐'}
    </button>
  )
}

// 지금 화면의 안내를 다시 읽어 준다.
export function ListenButton({ on, onClick }) {
  return (
    <button className="plain listen" aria-label="안내 다시 듣기" onClick={onClick} disabled={!on}>
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12a7 7 0 1 0 2.2-5.1L4.5 9.5M4.5 4.5v5h5" />
      </svg>
      다시 듣기
    </button>
  )
}

export default function Header({ title, go, data, toggleSound }) {
  return (
    <header className="header">
      <button className="plain" onClick={() => go('home')}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 11.5 12 4l8.5 7.5M6 10v10h12V10" />
        </svg>
        처음으로
      </button>
      <h1>{title}</h1>
      <SoundButton on={data.sound} onClick={toggleSound} />
    </header>
  )
}
