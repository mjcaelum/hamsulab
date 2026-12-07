export const POINTS = 20 // 문제당 점수(기획서 0절)

// picks[i]는 i번 문제에서 고른 보기의 인덱스(안 골랐으면 undefined)
export function grade(quiz, picks) {
  const results = quiz.map((q, i) => ({ ...q, picked: picks[i], correct: picks[i] === q.answer }))
  const scores = results.map((r) => (r.correct ? POINTS : 0))
  return {
    results,
    correctCount: results.filter((r) => r.correct).length,
    scores,
    score: scores.reduce((a, b) => a + b, 0),
  }
}

// 공백만 있으면 미입력으로 본다
export const isFilled = (text) => text.trim() !== ''
