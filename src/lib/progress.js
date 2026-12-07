export const PROGRESS_KEY = 'hamsulab:progress'
export const QUIZ_ID = 'quiz'

const EMPTY = { done: [], quizDone: false }

// 저장값이 깨져 있으면 빈 진도로 시작한다.
export function parseProgress(raw) {
  try {
    const p = JSON.parse(raw)
    if (p && Array.isArray(p.done)) {
      return { done: p.done.filter((id) => typeof id === 'string'), quizDone: p.quizDone === true }
    }
  } catch {
    // 아래에서 빈 진도를 돌려준다
  }
  return EMPTY
}

export function loadProgress() {
  try {
    return parseProgress(localStorage.getItem(PROGRESS_KEY))
  } catch {
    return EMPTY
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch {
    // 사생활 보호 모드 등에서 저장이 막혀도 화면은 계속 쓴다
  }
}

export function markLessonDone(progress, id) {
  return progress.done.includes(id) ? progress : { ...progress, done: [...progress.done, id] }
}

// 레슨 + 퀴즈 각각의 상태: 완료(done) / 열림(current). 순서 제한이 없어 잠김은 없다.
// 반환하는 current는 '이어서 학습하기'가 가리킬 완료 안 된 첫 항목이다.
export function itemStatuses(lessonIds, progress) {
  const ids = [...lessonIds, QUIZ_ID]
  const isDone = (id) => (id === QUIZ_ID ? progress.quizDone : progress.done.includes(id))
  const current = ids.find((id) => !isDone(id))
  const statuses = Object.fromEntries(
    ids.map((id) => [id, isDone(id) ? 'done' : 'current']),
  )
  const doneCount = ids.filter(isDone).length
  return { statuses, current, doneCount, total: ids.length }
}
