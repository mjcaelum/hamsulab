---
name: hamsulab-conventions
description: "함수랩(파이썬 함수 학습 웹앱)의 공유 규약: 파일 소유권, 레슨·퀴즈 데이터 형식, 디자인 토큰, 피그마 노드 표, 진도 저장 형식, 구글시트 전송 형식. 함수랩의 src/, apps-script/ 코드를 작성·수정·검증하기 전에 반드시 읽는다. lesson-author, ui-builder, qa-verifier 에이전트가 공통으로 사용한다."
---

# 함수랩 공유 규약

콘텐츠 작성과 화면 구현이 동시에 진행되므로, 두 쪽이 만나는 지점(데이터 형식, 파일 경계)을 여기서 고정한다. 이 문서와 다르게 만들어야 할 이유가 생기면 임의로 바꾸지 말고 보고한다. 한쪽만 바꾸면 다른 쪽이 조용히 깨진다.

요구사항 원본은 `docs/기획서.md`, `docs/디자인.md`다. 이 문서와 충돌하면 기획서가 우선이다.

## 스택

React + Vite(자바스크립트, 타입스크립트 아님), React Router, 일반 CSS(`src/styles/`), Pyodide(CDN에서 지연 로딩), Vitest. Tailwind나 UI 라이브러리는 추가하지 않는다. 화면이 4개뿐이라 의존성을 늘릴 이유가 없다.

라이브러리 API(React Router, Pyodide, Vite 환경변수)는 기억에 의존하지 말고 Context7 문서 도구로 현재 버전을 확인한 뒤 쓴다.

## 파일 소유권

| 경로 | 담당 |
| --- | --- |
| `src/data/lessons.js`, `src/data/quiz.js`, `src/data/*.test.js` | lesson-author |
| `apps-script/Code.gs`, `docs/구글시트-설정.md` | lesson-author |
| 그 밖의 `src/**`, `index.html`, `public/**`, 설정 파일 | ui-builder |
| `_workspace/03_qa_report.md` | qa-verifier (소스는 고치지 않는다) |

남의 파일에 문제가 있으면 직접 고치지 말고 보고한다.

## 데이터 형식

### `src/data/lessons.js`

```js
export const lessons = [
  {
    id: 'return',            // URL에 쓰는 영문 슬러그: intro, params, return, default, swap, collections
    level: 2,                // 0~5, 화면에는 "LESSON 2"로 표시
    title: 'return',         // 카드·목차 제목
    heading: 'return: 결과를 돌려주기',   // 레슨 화면 큰 제목
    description: '결과를 돌려받는 방법, print와의 차이',  // 카드 설명 한 줄
    summary: '함수가 계산한 값을 호출한 곳으로 돌려받는 방법을 배워요.', // 레슨 화면 부제
    meta: '6분 · 예제 3개',   // 카드 하단
    sections: [
      {
        title: 'return은 결과를 "돌려주는" 명령이에요',
        body: ['문단 1', '문단 2'],            // 일반 텍스트 문자열 배열 (HTML·마크다운 금지)
        code: 'def add(a, b):\n    return a + b', // 선택
        tip: { title: 'print와 return은 달라요', text: '...' }, // 선택
        visual: {                               // 선택, 흐름 그림 (레슨마다 최소 1개)
          fn: 'add',                            // 함수 상자에 쓸 이름
          inputs: [                             // 매개변수 이름과 들어가는 값
            { name: 'a', value: '3' },          // value가 문자열이면 값 하나
            { name: 'nums', value: ['1', '2', '3'] },           // 문자열 배열이면 리스트(칸으로 그림)
            { name: 'user', value: { name: '"철수"', age: '20' } }, // 객체면 딕셔너리(키→값 줄로 그림)
          ],
          output: '8',                          // 돌려주는 값(문자열). return이 없으면 'None'
        },
        compare: [                              // 선택, 정확히 2개
          { label: 'print만 쓴 경우', code: '...' },
          { label: 'return을 쓴 경우', code: '...' },
        ],
      },
    ],
    practice: { code: '실습 칸 초기 코드', expected: '초기 코드를 실행했을 때의 출력' },
  },
]
```

### `src/data/quiz.js`

```js
export const quiz = [
  {
    id: 'q1',
    topic: '매개변수',                    // "QUESTION 1 · 매개변수"로 표시
    question: '다음 코드를 실행하면 무엇이 출력될까요?',
    code: 'def mul(x, y):\n    print(x * y)\n\nmul(2, 4)',  // 선택 (4번 문제는 없을 수 있음)
    options: ['6', '8', '24', '오류'],     // 정확히 4개
    answer: 1,                           // 정답의 0 기반 인덱스
    explanation: '해설 한두 문장',
  },
]
```

문항 5개의 주제와 정답은 기획서 5절에 고정돼 있다(단 4번은 기획서 0절대로 리스트 매개변수 문제). 정답 위치는 문항마다 섞는다.

## 화면과 경로

| 경로 | 화면 |
| --- | --- |
| `/` | 홈 |
| `/lesson/:id` | 레슨 |
| `/quiz` | 최종 퀴즈: 응시자 정보(학번·이름·학과) → 한 화면에 한 문제 × 5 → 칭찬 코멘트 2개 → 제출. 입력칸은 모두 필수(공백만 있으면 미입력) |
| `/result` | 결과 |

Vercel에서 새로고침해도 열리도록 `vercel.json`에 SPA rewrite를 둔다.

## 진도 저장

localStorage 키 `hamsulab:progress`, 값은 `{"done":["intro","params"],"quizDone":true}`. 전체 항목은 레슨 6개 + 퀴즈 1개 = 7개다(개수는 `lessons.length + 1`로 계산하고 숫자를 직접 쓰지 않는다). 레슨은 「다음」 버튼을 누르면 완료 처리한다. 상태는 완료 / 열림 두 가지다. 레슨과 최종 퀴즈는 원하는 순서로 들어갈 수 있고 잠김 표시는 없다(2026-12-07 사용자 결정). 저장값이 깨져 있으면 빈 진도로 시작한다.

## 구글시트 전송

- 주소: `import.meta.env.VITE_SHEET_URL`
- 요청: `fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })`. `text/plain`이라야 브라우저가 사전 요청(preflight)을 보내지 않아 Apps Script에서 CORS 오류가 나지 않는다.
- payload: `{ "studentId": "20261234", "name": "홍길동", "dept": "컴퓨터공학과", "scores": [20, 0, 20, 20, 20], "score": 80, "comments": ["그림이 이해하기 쉬웠어요", "실습 칸이 좋았어요"] }`. `scores`는 문항별 점수(정답 20, 오답 0), `score`는 합계. 제출 시각은 Apps Script가 서버에서 찍는다(한국 시간, 날짜와 시간 모두).
- 시트 열: 제출시각 | 학번 | 이름 | 학과 | Q1 | Q2 | Q3 | Q4 | Q5 | 총점 | 코멘트1 | 코멘트2
- 학번처럼 사용자가 입력한 글자는 시트에서 수식으로 해석되지 않게 저장한다(`=`, `+`, `-`, `@`로 시작하면 앞에 `'`를 붙인다).
- 길이 한도: 학번·이름·학과 50자, 코멘트 500자. 화면 입력칸의 `maxLength`와 Code.gs의 검사가 같은 숫자를 쓴다(다르면 저장이 조용히 실패한다).
- 주소가 비어 있거나 전송에 실패해도 결과 화면은 보여 준다. 저장 표시만 "저장하지 못했어요"로 바꾼다.

## 디자인 토큰

피그마에서 확인한 값이다. `src/styles/tokens.css`의 CSS 변수로 두고 값을 직접 쓰지 않는다.

| 토큰 | 값 |
| --- | --- |
| 배경 | `#f2f2f7` |
| 카드 배경 | `#ffffff` |
| 상단 바 | `rgba(255,255,255,0.85)` + blur 10px, 아래 선 `rgba(0,0,0,0.12)` |
| 글자 기본 / 보조 / 흐림 | `#000` / `rgba(60,60,67,0.6)` / `rgba(60,60,67,0.3)` |
| 파랑(강조·학습중) | `#0088ff` |
| 초록(완료) | `#34c759` |
| 빨강(오답) | 피그마 Status Icon `Type=Wrong`에서 확인 |
| 카드 | 모서리 22px, 안쪽 여백 22px, 그림자 `0 2px 6px rgba(0,0,0,0.06)` |
| 학습중 카드 | 테두리 2px 파랑 |

글자 크기/줄 높이/자간: Large Title 34/41/0.4 굵게, Title2 22/28/-0.26 굵게, Title3 20/25/-0.45 세미볼드, Headline 17/22/-0.43 세미볼드, Body 17/22, Callout 16/21/-0.31, Subheadline 15/20/-0.23, Footnote 13/18/-0.08, Caption1 12/16. 세미볼드는 600으로 쓴다.

글꼴: 본문은 `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Apple SD Gothic Neo", "Pretendard", "Malgun Gothic", sans-serif`. 코드는 JetBrains Mono(웹폰트).

레이아웃: 데스크탑 1440 기준 좌우 여백 120px, 상단 바 64px, 레슨 카드 3열(간격 24px), 레슨 화면 왼쪽 목차 280px, 퀴즈·결과는 가운데 720px 열. 모바일 390 기준 좌우 16px, 상단 바 56px, 카드 1열, 목차 대신 상단 스테퍼.

**미정 항목 결정:** 오른쪽 위 진도 캡슐은 유지한다. 시안에서는 배경과 글자가 같은 파랑이라 글자가 보이지 않으므로, 배경을 옅은 파랑(`rgba(0,136,255,0.12)`)으로 한다.

## 피그마 노드 표

파일 키 `8x3ihuSHCdflY73tnGheCC`. 화면을 구현하기 전에 `figma:figma-design-to-code` 스킬을 불러오고, 해당 노드의 `get_design_context`를 받아 그 값을 기준으로 만든다.

| 화면 | 데스크탑 | 모바일 |
| --- | --- | --- |
| 홈 | `5:393` | `5:482` |
| 레슨 | `6:129` | `6:235` |
| 최종 퀴즈 | `7:220` | `7:355` |
| 결과 | `7:277` | `7:410` |

컴포넌트: Status Icon `10:373`, Lesson Card `4:98`, Sidebar Row `4:111`, Quiz Option `4:121`, Result Row `4:136`, Code Block `4:137`, Top Bar `4:162`.

시안의 진행 바와 버튼은 애플 iOS 키트 컴포넌트다. 웹에서는 같은 모양의 CSS로 만든다(진행 바: 높이 약 6px 둥근 막대, 버튼: 높이 50px 알약 모양, 주 버튼은 파랑 배경 흰 글자).

## 하지 않을 것

로그인, 강의 범위 밖 내용(가변인자, lambda, 전역/지역 변수 등), 프로그래머스 이름·로고·디자인 복제, 일정 관리.
