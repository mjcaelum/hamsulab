import { Link } from 'react-router-dom'
import done from '../assets/status-done.svg'
import current from '../assets/status-current.svg'
import locked from '../assets/status-locked.svg'
import wrong from '../assets/status-wrong.svg'
import dotRed from '../assets/dot-red.svg'
import dotYellow from '../assets/dot-yellow.svg'
import dotGreen from '../assets/dot-green.svg'

const ICONS = {
  done: [done, '완료'],
  current: [current, '학습중'],
  locked: [locked, '잠김'],
  wrong: [wrong, '오답'],
}

export function StatusIcon({ type, size = 22 }) {
  const [src, label] = ICONS[type]
  return (
    <span className={`status status--${type}`} style={{ width: size, height: size }} role="img" aria-label={label}>
      <img src={src} alt="" width="24" height="24" />
    </span>
  )
}

export function ProgressBar({ value, label }) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100)
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
      <div className="progress__fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function CodeHeader() {
  return (
    <div className="code__header" aria-hidden="true">
      <img src={dotRed} alt="" width="10" height="10" />
      <img src={dotYellow} alt="" width="10" height="10" />
      <img src={dotGreen} alt="" width="10" height="10" />
      <span className="code__lang">Python</span>
    </div>
  )
}

export function CodeBlock({ code }) {
  return (
    <div className="code">
      <CodeHeader />
      <pre className="code__body">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function TopBar({ doneCount, total }) {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand__logo" aria-hidden="true">
          f(x)
        </span>
        함수랩
      </Link>
      <nav className="topbar__right">
        <Link to="/" className="topbar__link">
          레슨
        </Link>
        <Link to="/quiz" className="topbar__link">
          최종 퀴즈
        </Link>
        <span className="pill">
          진도 {doneCount}/{total}
        </span>
      </nav>
    </header>
  )
}
