import { Link } from 'react-router-dom'
import { ProgressBar, StatusIcon } from '../components/ui.jsx'
import { lessons } from '../data/lessons.js'
import { quiz } from '../data/quiz.js'
import { QUIZ_ID } from '../lib/progress.js'

const items = [
  ...lessons.map((l) => ({
    id: l.id,
    to: `/lesson/${l.id}`,
    level: `LESSON ${l.level}`,
    title: l.title,
    description: l.description,
    meta: l.meta,
  })),
  {
    id: QUIZ_ID,
    to: '/quiz',
    level: 'FINAL',
    title: '최종 퀴즈',
    description: `객관식 ${quiz.length}문제로 실력을 확인해요`,
    meta: `${quiz.length}문제`,
  },
]

export default function Home({ status }) {
  const { statuses, current, doneCount, total } = status
  const next = items.find((i) => i.id === current)

  return (
    <div className="page page--home">
      <section className="hero enter">
        <div className="hero__text">
          <p className="eyebrow">PYTHON 함수 기초</p>
          <h1 className="large-title">
            파이썬 함수,
            <br />
            처음부터 차근차근
          </h1>
          <p className="callout secondary">
            매개변수부터 리스트·딕셔너리까지, 짧은 레슨 {lessons.length}개와 최종 퀴즈로
            <br className="desktop-only" /> 함수의 기본을 익혀요. 레슨마다 코드를 직접 실행해볼 수 있어요.
          </p>
        </div>
        <div className="card progress-card">
          <div className="row-between">
            <h2 className="headline">나의 진도</h2>
            <span className="subheadline semibold blue">
              {doneCount} / {total} 완료
            </span>
          </div>
          <ProgressBar value={doneCount / total} label="전체 진도" />
          <p className="subheadline secondary">
            {next ? `다음 ${next.id === QUIZ_ID ? '단계' : '레슨'} · ${next.title}` : '모든 과정을 마쳤어요!'}
          </p>
          <Link to={next ? next.to : items[0].to} className="btn btn--primary btn--block">
            {next ? '이어서 학습하기' : '처음부터 다시 보기'}
          </Link>
        </div>
      </section>

      <section className="lessons" aria-labelledby="lessons-title">
        <div className="row-between row-between--end">
          <h2 id="lessons-title" className="title2">
            레슨
          </h2>
          <span className="subheadline secondary">
            {total}개 중 {doneCount}개 완료
          </span>
        </div>
        <ul className="lesson-grid">
          {items.map((item, i) => {
            const s = statuses[item.id]
            return (
              <li key={item.id} className="enter" style={{ '--i': i }}>
                <Link to={item.to} className={`card lesson-card lesson-card--${s}`}>
                  <span className="lesson-card__top">
                    <span className="caption semibold">{item.level}</span>
                    <StatusIcon type={s} />
                  </span>
                  <span className="lesson-card__title">{item.title}</span>
                  <span className="subheadline secondary">{item.description}</span>
                  <span className="footnote tertiary">{item.meta}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
