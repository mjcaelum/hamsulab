import { describe, it, expect } from 'vitest'
import { lessons } from './lessons.js'
import { quiz } from './quiz.js'

const isText = (v) => typeof v === 'string' && v.trim().length > 0

describe('lessons', () => {
  it('레슨 6개가 정해진 순서와 레벨로 있다', () => {
    expect(lessons.map((l) => l.id)).toEqual(['intro', 'params', 'return', 'default', 'swap', 'collections'])
    expect(lessons.map((l) => l.level)).toEqual([0, 1, 2, 3, 4, 5])
  })

  it.each(lessons)('$id: 흐름 그림이 최소 1개 있고 형식이 맞다', (l) => {
    const visuals = l.sections.filter((s) => 'visual' in s).map((s) => s.visual)
    expect(visuals.length).toBeGreaterThan(0)
    for (const v of visuals) {
      expect(isText(v.fn) && isText(v.output)).toBe(true)
      expect(Array.isArray(v.inputs)).toBe(true)
      for (const i of v.inputs) {
        expect(isText(i.name)).toBe(true)
        const val = i.value
        if (Array.isArray(val)) expect(val.length > 0 && val.every(isText)).toBe(true)
        else if (typeof val === 'object') expect(Object.values(val).length > 0 && Object.values(val).every(isText)).toBe(true)
        else expect(isText(val)).toBe(true)
      }
    }
  })

  it('collections 레슨에 리스트 그림과 딕셔너리 그림이 있다', () => {
    const values = lessons
      .find((l) => l.id === 'collections')
      .sections.flatMap((s) => s.visual?.inputs ?? [])
      .map((i) => i.value)
    expect(values.some(Array.isArray)).toBe(true)
    expect(values.some((v) => v && typeof v === 'object' && !Array.isArray(v))).toBe(true)
  })

  it.each(lessons)('$id: 필수 글자 칸과 실습이 있다', (l) => {
    for (const key of ['title', 'heading', 'description', 'summary', 'meta']) expect(isText(l[key]), key).toBe(true)
    expect(isText(l.practice.code)).toBe(true)
    expect(isText(l.practice.expected)).toBe(true)
    // 실습 칸은 Pyodide에서 돌므로 입력·외부 모듈을 쓰지 않는다
    expect(l.practice.code).not.toMatch(/\binput\(|\bimport\b/)
  })

  it.each(lessons)('$id: 섹션 형식이 맞다', (l) => {
    expect(l.sections.length).toBeGreaterThan(0)
    for (const s of l.sections) {
      expect(isText(s.title)).toBe(true)
      expect(s.body.length).toBeGreaterThan(0)
      // 본문은 일반 텍스트만
      for (const p of s.body) {
        expect(isText(p)).toBe(true)
        expect(p).not.toMatch(/<[a-z/]|\*\*|`/i)
      }
      if ('code' in s) expect(isText(s.code)).toBe(true)
      if ('tip' in s) expect(isText(s.tip.title) && isText(s.tip.text)).toBe(true)
      if ('compare' in s) {
        expect(s.compare).toHaveLength(2)
        for (const c of s.compare) expect(isText(c.label) && isText(c.code)).toBe(true)
      }
    }
  })

  it.each(lessons)('$id: meta의 예제 개수가 실제 예제 수와 같다', (l) => {
    const count = l.sections.filter((s) => s.code).length + l.sections.filter((s) => s.compare).length
    expect(l.meta).toMatch(/^\d+분 · 예제 \d+개$/)
    expect(l.meta).toContain(`예제 ${count}개`)
  })
})

describe('quiz', () => {
  it('문항 5개가 q1~q5 순서로 있다', () => {
    expect(quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q3', 'q4', 'q5'])
  })

  it('정답 보기가 기획서 5절(4번은 0절)과 같다', () => {
    expect(quiz.map((q) => q.options[q.answer])).toEqual(['8', '6, None', '반가워 철수', '10', '1 2'])
  })

  it('정답 위치가 한 곳에 몰려 있지 않다', () => {
    expect(new Set(quiz.map((q) => q.answer)).size).toBeGreaterThan(1)
  })

  it.each(quiz)('$id: 형식이 맞다', (q) => {
    for (const key of ['topic', 'question', 'explanation']) expect(isText(q[key]), key).toBe(true)
    if ('code' in q) expect(isText(q.code)).toBe(true)
    expect(q.options).toHaveLength(4)
    expect(new Set(q.options).size).toBe(4)
    for (const o of q.options) expect(isText(o)).toBe(true)
    expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true)
  })
})
