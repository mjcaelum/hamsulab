import { describe, expect, it } from 'vitest'
import { grade } from './grade.js'
import { itemStatuses, markLessonDone, parseProgress } from './progress.js'
import { lastErrorLine } from './python.js'

const ids = ['intro', 'params', 'return', 'default', 'swap']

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
  it('완료 / 학습중 / 잠김', () => {
    const r = itemStatuses(ids, { done: ['intro', 'params'], quizDone: false })
    expect(r.statuses).toEqual({
      intro: 'done', params: 'done', return: 'current', default: 'locked', swap: 'locked', quiz: 'locked',
    })
    expect(r.current).toBe('return')
    expect(r.doneCount).toBe(2)
    expect(r.total).toBe(6)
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
    expect(r.doneCount).toBe(6)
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
  it('점수와 고른 보기 글자', () => {
    const r = grade(quiz, [1, 2])
    expect(r.score).toBe(50)
    expect(r.correctCount).toBe(1)
    expect(r.answers).toEqual(['8', 'c'])
    expect(r.results.map((x) => x.correct)).toEqual([true, false])
  })
  it('안 고른 문제는 빈 글자, 오답', () => {
    const r = grade(quiz, [])
    expect(r.score).toBe(0)
    expect(r.answers).toEqual(['', ''])
  })
})

describe('lastErrorLine', () => {
  it('트레이스백의 마지막 줄', () => {
    const msg = 'Traceback (most recent call last):\n  File "<exec>", line 1, in <module>\nNameError: name \'x\' is not defined\n'
    expect(lastErrorLine(msg)).toBe("NameError: name 'x' is not defined")
  })
})
