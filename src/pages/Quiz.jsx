import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import radioOn from '../assets/radio-on.svg'
import { MARKS } from '../components/marks.js'
import { CodeBlock, ProgressBar } from '../components/ui.jsx'
import { quiz } from '../data/quiz.js'
import { grade, isFilled } from '../lib/grade.js'
import { sendToSheet } from '../lib/sheet.js'

const INFO_FIELDS = [
  ['studentId', '학번', 'numeric'],
  ['name', '이름', 'text'],
  ['dept', '학과', 'text'],
]
const INFO = -1 // 응시자 정보 단계. 0..quiz.length-1은 문제, quiz.length는 코멘트 단계
const COMMENTS = quiz.length

export default function Quiz({ progress, setProgress }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(INFO)
  const [info, setInfo] = useState({ studentId: '', name: '', dept: '' })
  const [picks, setPicks] = useState([])
  const [comments, setComments] = useState(['', ''])
  const [submitting, setSubmitting] = useState(false)

  const submit = async () => {
    setSubmitting(true)
    const { scores, score } = grade(quiz, picks)
    const saved = await sendToSheet({
      studentId: info.studentId.trim(),
      name: info.name.trim(),
      dept: info.dept.trim(),
      scores,
      score,
      comments: comments.map((c) => c.trim()),
    })
    setProgress({ ...progress, quizDone: true })
    navigate('/result', { state: { picks, saved } })
  }

  const stepLabel = step === INFO ? '응시자 정보' : step === COMMENTS ? '칭찬 코멘트' : `${step + 1} / ${quiz.length}`
  const barValue = step === INFO ? 0 : step === COMMENTS ? 1 : (step + 1) / quiz.length

  return (
    <div className="page page--narrow">
      <div className="quiz-header">
        <div className="row-between">
          <p className="eyebrow">최종 퀴즈</p>
          <p className="subheadline semibold secondary">{stepLabel}</p>
        </div>
        <ProgressBar value={barValue} label="퀴즈 진행" />
      </div>

      <div key={step} className="step enter">
        {step === INFO ? (
          <TextStep
            title="응시자 정보"
            help="결과를 구글 시트에 저장할 때 함께 적혀요. 모두 입력해 주세요."
            fields={INFO_FIELDS.map(([key, label, inputMode]) => ({ key, label, inputMode, value: info[key] }))}
            onChange={(key, v) => setInfo({ ...info, [key]: v })}
            onBack={null}
            nextLabel="퀴즈 시작 ›"
            onNext={() => setStep(0)}
          />
        ) : step === COMMENTS ? (
          <TextStep
            title="칭찬 코멘트"
            help="이 웹앱에서 좋았던 점을 두 가지 적어 주세요."
            fields={comments.map((value, i) => ({ key: i, label: `칭찬 ${i + 1}`, multiline: true, value }))}
            onChange={(i, v) => setComments(Object.assign([...comments], { [i]: v }))}
            onBack={() => setStep(quiz.length - 1)}
            nextLabel={submitting ? '제출 중…' : '제출하기'}
            busy={submitting}
            onNext={submit}
          />
        ) : (
          <Question index={step} picked={picks[step]} onPick={(i) => setPicks(Object.assign([...picks], { [step]: i }))} onMove={setStep} />
        )}
      </div>

      <p className="footnote tertiary center">
        제출하면 학번·이름·학과, 문항별 점수, 총점, 코멘트가 구글 시트에 저장돼요
      </p>
    </div>
  )
}

function Question({ index, picked, onPick, onMove }) {
  const q = quiz[index]
  return (
    <>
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
                onChange={() => onPick(i)}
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
        <button type="button" className="btn btn--secondary" onClick={() => onMove(index - 1)}>
          ‹ {index === 0 ? '응시자 정보' : '이전 문제'}
        </button>
        <button type="button" className="btn btn--primary" onClick={() => onMove(index + 1)} disabled={picked === undefined}>
          {index === quiz.length - 1 ? '코멘트 쓰기' : '다음 문제'} ›
        </button>
      </div>
    </>
  )
}

// 필수 입력칸 묶음. 공백만 있으면 미입력으로 보고 다음 버튼을 막는다.
function TextStep({ title, help, fields, onChange, onBack, nextLabel, onNext, busy = false }) {
  const complete = fields.every((f) => isFilled(f.value))
  const handleSubmit = (e) => {
    e.preventDefault()
    if (complete && !busy) onNext()
  }
  return (
    <form className="form-step" onSubmit={handleSubmit} noValidate>
      <section className="card question-card">
        <div className="question">
          <h1 className="title2">{title}</h1>
          <p className="subheadline secondary">{help}</p>
        </div>
        {fields.map((f) => {
          const id = `field-${f.key}`
          const Input = f.multiline ? 'textarea' : 'input'
          return (
            <div key={f.key} className="field">
              <label htmlFor={id} className="subheadline semibold">
                {f.label} <span className="secondary">(필수)</span>
              </label>
              <Input
                id={id}
                className="field__input"
                value={f.value}
                onChange={(e) => onChange(f.key, e.target.value)}
                required
                aria-required="true"
                {...(f.multiline ? { rows: 3, maxLength: 500 } : { type: 'text', maxLength: 50, inputMode: f.inputMode, autoComplete: 'off' })}
              />
            </div>
          )
        })}
      </section>

      <div className="nav-row">
        {onBack ? (
          <button type="button" className="btn btn--secondary" onClick={onBack}>
            ‹ 이전 문제
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn btn--primary" disabled={!complete || busy}>
          {nextLabel}
        </button>
      </div>
      {!complete && (
        <p className="footnote secondary center">
          모든 칸을 입력하면 다음으로 넘어갈 수 있어요
        </p>
      )}
    </form>
  )
}
