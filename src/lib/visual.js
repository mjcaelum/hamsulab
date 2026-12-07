// 흐름 그림 값의 종류: 문자열 → 값 하나, 배열 → 리스트, 객체 → 딕셔너리
export function valueKind(value) {
  if (Array.isArray(value)) return 'list'
  return value !== null && typeof value === 'object' ? 'dict' : 'value'
}

function speakValue(value) {
  const kind = valueKind(value)
  if (kind === 'list') return `리스트 [${value.join(', ')}]`
  if (kind === 'dict') return `딕셔너리 {${Object.entries(value).map(([k, v]) => `${k}: ${v}`).join(', ')}}`
  return String(value)
}

// 스크린리더용 대체 설명
export function describeVisual({ fn, inputs = [], output }) {
  const args = inputs.map((i) => `${i.name} = ${speakValue(i.value)}`).join(', ')
  return `${fn} 함수 그림. 넣는 값: ${args || '없음'}. 돌려주는 값: ${output}.`
}
