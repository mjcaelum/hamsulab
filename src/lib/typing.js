export const TYPING_TOTAL_MS = 1500 // 블록 하나가 길어도 이 안에 끝난다
const MAX_CHAR_MS = 35 // 짧은 코드가 너무 느리게 쳐지지 않게

// 이모지·조합 글자가 쪼개지지 않게 글자(그래핌) 단위로 나눈다
function splitChars(code) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    return Array.from(new Intl.Segmenter().segment(code), (s) => s.segment)
  }
  return Array.from(code)
}

// 코드 타이핑 계획. chars를 이어 붙이면 원래 코드와 같다.
// order[i]는 i번 글자가 나타나는 순번(줄바꿈은 null, 시간을 쓰지 않는다). perChar·total 단위는 ms
export function typingPlan(code) {
  const chars = splitChars(code)
  let count = 0
  const order = chars.map((c) => (c.includes('\n') ? null : count++))
  const perChar = count ? Math.min(MAX_CHAR_MS, TYPING_TOTAL_MS / count) : 0
  return { chars, order, perChar, total: Math.round(count * perChar) }
}
