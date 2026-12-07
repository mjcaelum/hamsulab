import { Link, Navigate, useLocation } from 'react-router-dom'
import { StatusIcon } from '../components/ui.jsx'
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
      <section className="card score-card">
        <p className="footnote semibold secondary">최종 퀴즈 결과</p>
        <p className="score">
          <span className="score__num">{score}</span>
          <span className="score__unit">점</span>
        </p>
        <p className="callout">
          {quiz.length}문제 중 {correctCount}문제를 맞혔어요. {cheer(correctCount, quiz.length)}
        </p>
        <div className="dots" aria-hidden="true">
          {results.map((r) => (
            <span key={r.id} className={`dot ${r.correct ? 'dot--right' : 'dot--wrong'}`} />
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
      <ol className="card result-list">
        {results.map((r, i) => (
          <li key={r.id} className="result-row">
            <span className="subheadline semibold secondary">Q{i + 1}</span>
            <div className="result-row__text">
              <p className="body semibold">{r.topic}</p>
              <p className="subheadline secondary">{r.explanation}</p>
              <p className="footnote secondary">
                {r.correct ? '' : `내 답: ${r.options[r.picked] ?? '고르지 않음'} · `}정답: {r.options[r.answer]}
              </p>
            </div>
            <StatusIcon type={r.correct ? 'done' : 'wrong'} />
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
