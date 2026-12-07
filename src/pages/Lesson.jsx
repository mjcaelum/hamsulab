import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CodeBlock, CodeHeader, FlowVisual, ProgressBar, StatusIcon } from '../components/ui.jsx'
import { lessons } from '../data/lessons.js'
import { markLessonDone, QUIZ_ID } from '../lib/progress.js'
import { isPythonLoaded, runPython } from '../lib/python.js'
import { typingPlan } from '../lib/typing.js'

export default function Lesson({ status, progress, setProgress }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const index = lessons.findIndex((l) => l.id === id)
  if (index < 0) return <Navigate to="/" replace />

  const lesson = lessons[index]
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  const { statuses, doneCount, total } = status

  const goNext = () => {
    setProgress(markLessonDone(progress, lesson.id))
    navigate(next ? `/lesson/${next.id}` : '/quiz')
  }

  return (
    <div className="lesson-layout">
      <aside className="sidebar">
        <p className="footnote semibold secondary sidebar__label">레슨 목록</p>
        <nav aria-label="레슨 목록">
          <ul>
            {lessons.map((l) => (
              <SidebarRow key={l.id} to={`/lesson/${l.id}`} title={l.title} status={statuses[l.id]} active={l.id === id} />
            ))}
            <SidebarRow to="/quiz" title="최종 퀴즈" status={statuses[QUIZ_ID]} />
          </ul>
        </nav>
        <div className="sidebar__progress">
          <p className="footnote secondary">
            {doneCount} / {total} 완료
          </p>
          <ProgressBar value={doneCount / total} label="전체 진도" />
        </div>
      </aside>

      <div key={lesson.id} className="lesson-content enter">
        <div className="stepper">
          <div className="row-between subheadline">
            <Link to="/" className="semibold blue">
              ‹ 레슨 목록
            </Link>
            <span className="secondary">
              {index + 1} / {total}
            </span>
          </div>
          <ProgressBar value={(index + 1) / total} label="레슨 위치" />
        </div>

        <header className="lesson-heading">
          <p className="eyebrow">LESSON {lesson.level}</p>
          <h1 className="large-title">{lesson.heading}</h1>
          <p className="callout secondary">{lesson.summary}</p>
        </header>

        {lesson.sections.map((s, i) => (
          <section key={i} className="card lesson-card-section">
            <h2 className="title3">{s.title}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="body">
                {p}
              </p>
            ))}
            {s.code && <CodeBlock code={s.code} typing />}
            {/* 같은 섹션의 코드가 다 쳐진 뒤에 그림이 시작한다 */}
            {s.visual && <FlowVisual visual={s.visual} delay={s.code ? typingPlan(s.code).total : 0} />}
            {s.tip && (
              <div className="tip">
                <p className="subheadline semibold blue">{s.tip.title}</p>
                <p className="subheadline">{s.tip.text}</p>
              </div>
            )}
            {s.compare && (
              <div className="compare">
                {s.compare.map((c) => (
                  <div key={c.label} className="compare__item">
                    <p className="subheadline semibold secondary">{c.label}</p>
                    <CodeBlock code={c.code} typing />
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        <Practice key={lesson.id} initialCode={lesson.practice.code} />

        <div className="nav-row">
          <Link to={prev ? `/lesson/${prev.id}` : '/'} className="btn btn--secondary">
            <span className="desktop-only">‹ {prev ? `이전: ${prev.title}` : '홈으로'}</span>
            <span className="mobile-only">‹ {prev ? '이전' : '홈'}</span>
          </Link>
          <button type="button" className="btn btn--primary" onClick={goNext}>
            <span className="desktop-only">{next ? `다음: ${next.title}` : '다음: 최종 퀴즈'} ›</span>
            <span className="mobile-only">{next ? '다음 레슨' : '최종 퀴즈'} ›</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function SidebarRow({ to, title, status, active }) {
  return (
    <li>
      <Link
        to={to}
        className={`sidebar-row sidebar-row--${status}${active ? ' sidebar-row--active' : ''}`}
        aria-current={active ? 'page' : undefined}
      >
        <StatusIcon type={status} size={26} />
        <span>{title}</span>
      </Link>
    </li>
  )
}

function Practice({ initialCode }) {
  const [code, setCode] = useState(initialCode)
  const [result, setResult] = useState(null)
  const [state, setState] = useState('idle') // idle | loading | running

  const run = async () => {
    setState(isPythonLoaded() ? 'running' : 'loading')
    setResult(await runPython(code))
    setState('idle')
  }

  const busy = state !== 'idle'
  return (
    <section className="card practice" aria-labelledby="practice-title">
      <div className="row-between">
        <div>
          <h2 id="practice-title" className="title3">
            직접 실행해보기
          </h2>
          <p className="subheadline secondary">코드를 고치고 실행 버튼을 눌러보세요</p>
        </div>
        <button type="button" className="btn btn--primary" onClick={run} disabled={busy}>
          {state === 'loading' ? '불러오는 중…' : state === 'running' ? '실행 중…' : '▶ 실행'}
        </button>
      </div>
      <div className="code">
        <CodeHeader />
        <textarea
          className="code__body code__editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
          autoCapitalize="off"
          autoCorrect="off"
          aria-label="파이썬 코드"
          rows={Math.max(code.split('\n').length, 3)}
        />
      </div>
      <div className="output" aria-live="polite">
        <p className="caption semibold secondary">출력 결과</p>
        {state === 'loading' ? (
          <p className="subheadline secondary">파이썬을 불러오는 중이에요. 처음 한 번은 몇 초 걸려요.</p>
        ) : result ? (
          <>
            {result.output && <pre className="output__text">{result.output.trimEnd()}</pre>}
            {result.error && <pre className="output__text output__error">{result.error}</pre>}
            {!result.output && !result.error && <p className="subheadline secondary">(출력 없음)</p>}
          </>
        ) : (
          <p className="subheadline secondary">실행 버튼을 누르면 결과가 여기에 나와요.</p>
        )}
      </div>
    </section>
  )
}
