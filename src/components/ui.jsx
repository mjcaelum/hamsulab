import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import done from '../assets/status-done.svg'
import current from '../assets/status-current.svg'
import wrong from '../assets/status-wrong.svg'
import dotRed from '../assets/dot-red.svg'
import dotYellow from '../assets/dot-yellow.svg'
import dotGreen from '../assets/dot-green.svg'
import { typingPlan } from '../lib/typing.js'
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
      <div className="progress__fill" style={{ transform: `translateX(${pct - 100}%)` }} />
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

// typing이면 화면에 들어올 때 한 번 글자 순서대로 쳐지듯 나타난다.
// 글자마다 span을 두고 자기 차례에 opacity를 켠다(글꼴 폭과 무관). 자리는 처음부터 다 차지한다.
// 낭독기는 숨긴 원문을 한 번에 읽고, 복사는 보이는 글자 묶음(원문과 같음)에서 된다.
export function CodeBlock({ code, typing = false }) {
  const [ref, phase] = useInView(typing)
  if (!typing) {
    return (
      <div className="code">
        <CodeHeader />
        <pre className="code__body">
          <code>{code}</code>
        </pre>
      </div>
    )
  }
  const { chars, order, perChar } = typingPlan(code)
  return (
    <div ref={ref} className={`code code--typing code--${phase}`} style={{ '--per-char': `${perChar}ms` }}>
      <CodeHeader />
      <pre className="code__body">
        <code>
          <span className="visually-hidden code__sr">{code}</span>
          <span aria-hidden="true">
            {chars.map((c, i) =>
              order[i] === null ? (
                c
              ) : (
                <span key={i} className="code__ch" style={{ '--i': order[i] }}>
                  {c}
                </span>
              ),
            )}
          </span>
        </code>
      </pre>
    </div>
  )
}

// 요소가 화면에 들어오면 'play'. 관찰을 못 하면 바로 'play'(가려진 채 남지 않게).
function useInView(enabled = true) {
  const ref = useRef(null)
  const [phase, setPhase] = useState(() => (enabled && typeof IntersectionObserver !== 'undefined' ? 'wait' : 'play'))

  useEffect(() => {
    if (phase !== 'wait') return
    try {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setPhase('play')
      }, { rootMargin: '0px 0px -15% 0px' }) // 아무리 큰 블록도 윗부분이 들어오면 시작
      io.observe(ref.current)
      return () => io.disconnect()
    } catch {
      // 관찰을 못 하면 곧바로 보여 준다(가려진 채 남지 않게)
      const t = setTimeout(() => setPhase('play'))
      return () => clearTimeout(t)
    }
  }, [phase])

  return [ref, phase]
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
// 화면에 들어올 때 한 번, 왼쪽부터 순서대로 나타난다(--step이 순서).
export function FlowVisual({ visual, delay = 0 }) {
  const [ref, phase] = useInView()

  const step = (n) => ({ '--step': n })
  return (
    <figure
      ref={ref}
      className={`flow flow--${phase}`}
      style={{ '--flow-delay': `${delay}ms` }}
      role="img"
      aria-label={describeVisual(visual)}
    >
      <div className="flow__inputs flow__part" style={step(0)}>
        {!visual.inputs?.length && <span className="footnote secondary">인자 없음</span>}
        {(visual.inputs ?? []).map((input) => (
          <div key={input.name} className="flow__arg">
            <span className="caption semibold secondary">{input.name}</span>
            <FlowValue value={input.value} />
          </div>
        ))}
      </div>
      <span className="flow__arrow flow__part" style={step(1)} aria-hidden="true" />
      <div className="flow__fn flow__part" style={step(2)}>
        <span className="caption semibold">함수</span>
        <span className="flow__fn-name">{visual.fn}()</span>
      </div>
      <span className="flow__arrow flow__part" style={step(3)} aria-hidden="true" />
      <div className="flow__arg flow__out flow__part" style={step(4)}>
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
