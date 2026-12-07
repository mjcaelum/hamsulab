import { Link, Navigate, useLocation } from 'react-router-dom'
import { MARKS } from '../components/marks.js'
import { CodeBlock, StatusIcon } from '../components/ui.jsx'
import { quiz } from '../data/quiz.js'
import { grade } from '../lib/grade.js'

function cheer(correct, total) {
  if (correct === total) return '모두 맞혔어요. 완벽해요!'
  if (correct >= total * 0.6) return '잘했어요!'
  return '해설을 보고 다시 도전해 봐요.'
}

export default function Result() {
  const { state } = useLocation()
  // 퀴즈를 거치지 않고 들어오면 퀴즈부터
  if (!Array.isArray(state?.picks)) return <Navigate to="/quiz" replace />

  const { results, correctCount, score } = grade(quiz, state.picks)

  return (
    <div className="page page--narrow">
      <section className="card score-card enter">
        <p className="footnote semibold secondary">최종 퀴즈 결과</p>
        <p className="score">
          <span className="score__num">{score}</span>
          <span className="score__unit">점</span>
        </p>
        <p className="callout">
          {quiz.length}문제 중 {correctCount}문제를 맞혔어요. {cheer(correctCount, quiz.length)}
        </p>
        <div className="dots" aria-hidden="true">
          {results.map((r, i) => (
            <span key={r.id} style={{ '--i': i }} className={`dot ${r.correct ? 'dot--right' : 'dot--wrong'}`} />
          ))}
        </div>
        {state.saved ? (
          <p className="saved saved--ok" role="status">
            <StatusIcon type="done" size={16} />
            결과가 구글 시트에 저장됐어요
          </p>
        ) : (
          <p className="saved saved--fail" role="status">
            <StatusIcon type="wrong" size={16} />
            저장하지 못했어요
          </p>
        )}
      </section>

      <h2 className="title3 list-title">문제별 해설</h2>
      <ol className="card result-list enter" style={{ '--i': 2 }}>
        {results.map((r, i) => (
          <li key={r.id} className="result-item">
            {/* 틀린 문제는 펼쳐 두고, 맞힌 문제는 접어 둔다 */}
            <details open={!r.correct}>
              <summary className="result-row">
                <span className="subheadline semibold secondary">Q{i + 1}</span>
                <span className="result-row__text body semibold">{r.topic}</span>
                <StatusIcon type={r.correct ? 'done' : 'wrong'} />
                <span className="result-row__chevron secondary" aria-hidden="true">
                  ›
                </span>
              </summary>
              <div className="result-detail">
                <p className="callout">{r.question}</p>
                {r.code && <CodeBlock code={r.code} />}
                <ol className="options" aria-label={`Q${i + 1} 보기`}>
                  {r.options.map((opt, j) => {
                    const isAnswer = j === r.answer
                    const isPicked = j === r.picked
                    const tone = isAnswer ? ' option--answer' : isPicked ? ' option--mine-wrong' : ''
                    return (
                      <li key={j} className={`option option--static${tone}`}>
                        <span className="option__mark" aria-hidden="true">
                          {MARKS[j]}
                        </span>
                        <span className="option__label">{opt}</span>
                        {(isAnswer || isPicked) && (
                          <span className="option__tag caption semibold">
                            {[isAnswer && '정답', isPicked && '내가 고른 답'].filter(Boolean).join(' · ')}
                          </span>
                        )}
                        {(isAnswer || isPicked) && (
                          <span aria-hidden="true">
                            <StatusIcon type={isAnswer ? 'done' : 'wrong'} size={20} />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ol>
                {r.picked === undefined && <p className="footnote secondary">이 문제는 답을 고르지 않았어요.</p>}
                <p className="subheadline secondary">{r.explanation}</p>
              </div>
            </details>
          </li>
        ))}
      </ol>

      <div className="nav-row nav-row--center">
        <Link to="/" className="btn btn--secondary">
          레슨 다시 보기
        </Link>
        <Link to="/quiz" className="btn btn--primary">
          다시 풀기
        </Link>
      </div>
    </div>
  )
}
