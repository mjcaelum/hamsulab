export const TYPING_TOTAL_MS = 1500 // 블록 하나가 길어도 이 안에 끝난다
const MAX_CHAR_MS = 35 // 짧은 코드가 너무 느리게 쳐지지 않게

// 코드 타이핑 계획: 줄마다 시작 시각(delay)과 길이(dur), 전체 시간(total). 단위 ms
export function typingPlan(code) {
  const lines = code.split('\n')
  const chars = lines.reduce((n, l) => n + l.length, 0)
  const perChar = chars ? Math.min(MAX_CHAR_MS, TYPING_TOTAL_MS / chars) : 0
  let at = 0
  const plan = lines.map((text) => {
    const line = { text, delay: Math.round(at), dur: Math.round(text.length * perChar) }
    at += text.length * perChar
    return line
  })
  return { lines: plan, total: Math.round(at) }
}
