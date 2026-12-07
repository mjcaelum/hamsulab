import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import radioOn from '../assets/radio-on.svg'
import { CodeBlock, ProgressBar } from '../components/ui.jsx'
import { quiz } from '../data/quiz.js'
import { grade } from '../lib/grade.js'
import { sendToSheet } from '../lib/sheet.js'

const MARKS = ['①', '②', '③', '④']

export default function Quiz({ progress, setProgress }) {
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [picks, setPicks] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const q = quiz[index]
  const isLast = index === quiz.length - 1
  const picked = picks[index]

  const pick = (i) => setPicks((p) => Object.assign([...p], { [index]: i }))

  const submit = async () => {
    setSubmitting(true)
    const { score, answers } = grade(quiz, picks)
    const saved = await sendToSheet({ answers, score })
    setProgress({ ...progress, quizDone: true })
    navigate('/result', { state: { picks, saved } })
  }

  return (
    <div className="page page--narrow">
      <div className="quiz-header">
        <div className="row-between">
          <p className="eyebrow">최종 퀴즈</p>
          <p className="subheadline semibold secondary">
            {index + 1} / {quiz.length}
          </p>
        </div>
        <ProgressBar value={(index + 1) / quiz.length} label="퀴즈 진행" />
      </div>

      <section className="card question-card">
        <div className="question">
          <p className="caption semibold secondary">
            QUESTION {index + 1} · {q.topic}
          </p>
          <h1 id="question-title" className="title2">
            {q.question}
          </h1>
        </div>
        {q.code && <CodeBlock code={q.code} />}
        <div className="options" role="radiogroup" aria-labelledby="question-title">
          {q.options.map((opt, i) => (
            <label key={`${q.id}-${i}`} className={`option${picked === i ? ' option--picked' : ''}`}>
              <input
                type="radio"
                name={q.id}
                className="visually-hidden"
                checked={picked === i}
                onChange={() => pick(i)}
              />
              {picked === i ? (
                <img src={radioOn} alt="" width="24" height="24" className="option__radio" />
              ) : (
                <span className="option__radio option__radio--off" aria-hidden="true" />
              )}
              <span className="option__mark" aria-hidden="true">
                {MARKS[i]}
              </span>
              <span className="option__label">{opt}</span>
            </label>
          ))}
        </div>
      </section>

      <div className="nav-row">
        <button type="button" className="btn btn--secondary" onClick={() => setIndex(index - 1)} disabled={index === 0}>
          ‹ 이전 문제
        </button>
        {isLast ? (
          <button type="button" className="btn btn--primary" onClick={submit} disabled={picked === undefined || submitting}>
            {submitting ? '제출 중…' : '제출하기'}
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => setIndex(index + 1)} disabled={picked === undefined}>
            다음 문제 ›
          </button>
        )}
      </div>
      <p className="footnote tertiary center">{quiz.length}번 문제에서 제출하면 답안과 점수가 익명으로 저장돼요</p>
    </div>
  )
}
