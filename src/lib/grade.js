// picks[i]는 i번 문제에서 고른 보기의 인덱스(안 골랐으면 undefined)
export function grade(quiz, picks) {
  const results = quiz.map((q, i) => ({ ...q, picked: picks[i], correct: picks[i] === q.answer }))
  const correctCount = results.filter((r) => r.correct).length
  return {
    results,
    correctCount,
    score: quiz.length ? Math.round((correctCount / quiz.length) * 100) : 0,
    answers: quiz.map((q, i) => q.options[picks[i]] ?? ''),
  }
}
