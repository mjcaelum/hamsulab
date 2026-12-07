import { Link } from 'react-router-dom'
import done from '../assets/status-done.svg'
import current from '../assets/status-current.svg'
import wrong from '../assets/status-wrong.svg'
import dotRed from '../assets/dot-red.svg'
import dotYellow from '../assets/dot-yellow.svg'
import dotGreen from '../assets/dot-green.svg'
import { describeVisual, valueKind } from '../lib/visual.js'

const ICONS = {
  done: [done, '완료'],
  current: [current, '학습 가능'],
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

// 인자 → 함수 상자 → 반환값 흐름 그림. 그림은 숨기고 글 설명을 대신 읽힌다.
export function FlowVisual({ visual }) {
  return (
    <figure className="flow" role="img" aria-label={describeVisual(visual)}>
      <div className="flow__inputs">
        {!visual.inputs?.length && <span className="footnote secondary">인자 없음</span>}
        {(visual.inputs ?? []).map((input) => (
          <div key={input.name} className="flow__arg">
            <span className="caption semibold secondary">{input.name}</span>
            <FlowValue value={input.value} />
          </div>
        ))}
      </div>
      <span className="flow__arrow" aria-hidden="true" />
      <div className="flow__fn">
        <span className="caption semibold">함수</span>
        <span className="flow__fn-name">{visual.fn}()</span>
      </div>
      <span className="flow__arrow" aria-hidden="true" />
      <div className="flow__arg">
        <span className="caption semibold secondary">return</span>
        <span className="flow__value flow__value--out">{visual.output}</span>
      </div>
    </figure>
  )
}

function FlowValue({ value }) {
  const kind = valueKind(value)
  if (kind === 'list') {
    return (
      <span className="flow__list">
        {value.map((v, i) => (
          <span key={i} className="flow__cell">
            <span className="flow__value">{v}</span>
            <span className="flow__index">{i}</span>
          </span>
        ))}
      </span>
    )
  }
  if (kind === 'dict') {
    return (
      <span className="flow__dict">
        {Object.entries(value).map(([k, v]) => (
          <span key={k} className="flow__pair">
            <span className="flow__key">{k}</span>→<span className="flow__value">{v}</span>
          </span>
        ))}
      </span>
    )
  }
  return <span className="flow__value">{value}</span>
}
