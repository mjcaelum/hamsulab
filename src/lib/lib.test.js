import { describe, expect, it } from 'vitest'
import { grade, isFilled } from './grade.js'
import { itemStatuses, markLessonDone, parseProgress } from './progress.js'
import { lastErrorLine } from './python.js'
import { describeVisual, valueKind } from './visual.js'
import { TYPING_TOTAL_MS, typingPlan } from './typing.js'

const ids = ['intro', 'params', 'return', 'default', 'swap', 'collections']

describe('parseProgress', () => {
  it('읽을 수 있는 값은 그대로', () => {
    expect(parseProgress('{"done":["intro"],"quizDone":true}')).toEqual({ done: ['intro'], quizDone: true })
  })
  it('깨진 값은 빈 진도', () => {
    for (const raw of [null, '', '{', '"x"', '{"done":3}', 'null']) {
      expect(parseProgress(raw)).toEqual({ done: [], quizDone: false })
    }
  })
})

describe('itemStatuses', () => {
  it('완료 / 열림 (잠김 없음)', () => {
    const r = itemStatuses(ids, { done: ['intro', 'params'], quizDone: false })
    expect(r.statuses).toEqual({
      intro: 'done', params: 'done', return: 'current', default: 'current', swap: 'current', collections: 'current', quiz: 'current',
    })
    expect(r.current).toBe('return')
    expect(r.doneCount).toBe(2)
    expect(r.total).toBe(ids.length + 1)
  })
  it('건너뛰어 완료한 항목도 완료로 세고, 학습중은 완료 안 된 첫 항목', () => {
    const r = itemStatuses(ids, { done: ['swap', 'unknown'], quizDone: true })
    expect(r.statuses.intro).toBe('current')
    expect(r.statuses.swap).toBe('done')
    expect(r.statuses.quiz).toBe('done')
    expect(r.doneCount).toBe(2)
  })
  it('모두 끝나면 학습중 없음', () => {
    const r = itemStatuses(ids, { done: ids, quizDone: true })
    expect(r.current).toBeUndefined()
    expect(r.doneCount).toBe(ids.length + 1)
  })
  it('markLessonDone은 중복 없이 추가', () => {
    const p = markLessonDone({ done: ['intro'], quizDone: false }, 'intro')
    expect(markLessonDone(p, 'params').done).toEqual(['intro', 'params'])
    expect(p.done).toEqual(['intro'])
  })
})

describe('grade', () => {
  const quiz = [
    { options: ['6', '8', '24', '오류'], answer: 1 },
    { options: ['a', 'b', 'c', 'd'], answer: 0 },
  ]
  it('문항별 20점과 합계', () => {
    const r = grade(quiz, [1, 2])
    expect(r.scores).toEqual([20, 0])
    expect(r.score).toBe(20)
    expect(r.correctCount).toBe(1)
    expect(r.results.map((x) => x.correct)).toEqual([true, false])
  })
  it('안 고른 문제는 0점', () => {
    const r = grade(quiz, [])
    expect(r.scores).toEqual([0, 0])
    expect(r.score).toBe(0)
  })
  it('공백만 있으면 미입력', () => {
    expect(isFilled('  \t\n')).toBe(false)
    expect(isFilled(' 홍길동 ')).toBe(true)
  })
})

describe('흐름 그림', () => {
  it('값 종류', () => {
    expect(valueKind('3')).toBe('value')
    expect(valueKind(['1', '2'])).toBe('list')
    expect(valueKind({ a: '1' })).toBe('dict')
  })
  it('대체 설명', () => {
    const text = describeVisual({
      fn: 'show',
      inputs: [{ name: 'nums', value: ['1', '2'] }, { name: 'user', value: { name: '"철수"' } }],
      output: 'None',
    })
    expect(text).toBe('show 함수 그림. 넣는 값: nums = 리스트 [1, 2], user = 딕셔너리 {name: "철수"}. 돌려주는 값: None.')
  })
})

describe('lastErrorLine', () => {
  it('트레이스백의 마지막 줄', () => {
    const msg = 'Traceback (most recent call last):\n  File "<exec>", line 1, in <module>\nNameError: name \'x\' is not defined\n'
    expect(lastErrorLine(msg)).toBe("NameError: name 'x' is not defined")
  })
})

describe('typingPlan', () => {
  it('짧은 코드는 글자당 35ms, 줄바꿈은 시간을 쓰지 않는다', () => {
    const { chars, order, perChar, total } = typingPlan('ab\n\ncd')
    expect(chars).toEqual(['a', 'b', '\n', '\n', 'c', 'd'])
    expect(order).toEqual([0, 1, null, null, 2, 3])
    expect(perChar).toBe(35)
    expect(total).toBe(140)
  })
  it('한글·이모지도 글자 단위로 나누고, 이어 붙이면 원문과 같다', () => {
    const code = '    print("안녕 👍🏽")\n# 끝'
    const { chars } = typingPlan(code)
    expect(chars.join('')).toBe(code)
    expect(chars).toContain('👍🏽')
    expect(chars).toContain('안')
  })
  it('긴 코드도 정해진 시간 안에 끝난다', () => {
    expect(typingPlan('x'.repeat(5000)).total).toBe(TYPING_TOTAL_MS)
  })
})
