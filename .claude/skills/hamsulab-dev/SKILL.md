---
name: hamsulab-dev
description: "함수랩(파이썬 함수 학습 웹앱) 개발을 에이전트 팀으로 진행한다. '개발 시작해', '함수랩 만들어줘', '레슨/퀴즈/화면 수정해줘', '다시 실행', '이어서 개발', 'QA 다시 돌려줘', '이전 결과 보완'처럼 함수랩의 기능을 만들거나 고치거나 검증하는 요청에 사용한다. 문서 내용에 대한 단순 질문에는 쓰지 않는다."
---

# 함수랩 개발 오케스트레이터

## 실행 모드: 서브에이전트 위임 (생성·검증)

콘텐츠와 화면은 서로 대화할 필요 없이 `hamsulab-conventions`의 데이터 형식만 지키면 따로 만들 수 있다. 그래서 둘을 병렬로 맡기고, 끝난 뒤 검증 담당이 맞물림을 확인한다.

| 역할 | `subagent_type` | 스킬 | 산출물 |
| --- | --- | --- | --- |
| 콘텐츠 | `lesson-author` | hamsulab-conventions | `src/data/*`, `apps-script/Code.gs`, `docs/구글시트-설정.md` |
| 화면 | `ui-builder` | hamsulab-conventions, figma:figma-design-to-code | 나머지 `src/**`, 설정 파일 |
| 검증 | `qa-verifier` | hamsulab-conventions | `_workspace/03_qa_report.md` |

사용자 정의 유형이 세션에 아직 등록되지 않아 호출이 거부되면 `general-purpose`로 호출하고, 프롬프트 첫 줄에 "`.claude/agents/{name}.md`를 읽고 그 역할과 원칙을 그대로 따르라"고 적는다.

## 작업 절차

### 0단계: 기존 작업 확인

- `package.json`이 없으면 처음부터 실행한다.
- 있고 일부만 고쳐 달라는 요청이면 해당 담당 에이전트만 호출한 뒤 3단계로 간다.
- `_workspace/03_qa_report.md`에 남은 문제가 있으면 그것부터 처리한다.

### 1단계: 뼈대 (메인이 직접)

두 에이전트가 같은 설정 파일을 동시에 만들지 않도록 메인이 먼저 만든다.

1. Vite React(자바스크립트) 프로젝트를 루트에 만들고 `react-router-dom`, `vitest`를 설치한다. `package.json`에 `"test": "vitest run"`을 넣는다.
2. 예시 화면(`App.css`, 로고 등)을 지운다.
3. `git init`. `.gitignore`에 `node_modules`, `dist`, `.env*`(단 `.env.example` 제외), `_workspace/`를 넣는다.

### 2단계: 병렬 구현

한 메시지에서 `lesson-author`와 `ui-builder`를 함께 호출한다. 프롬프트에는 이번 요청의 범위와 "hamsulab-conventions 스킬을 먼저 읽을 것"만 적는다. 역할 설명은 에이전트 정의에 있으므로 되풀이하지 않는다.

### 3단계: 검증과 수정

1. `qa-verifier`를 호출한다.
2. 보고서에 '막힘'이나 '고쳐야 함'이 있으면 담당 에이전트에게 `SendMessage`로 보고서 경로를 알려 고치게 한다(같은 에이전트를 이어 써야 맥락이 남는다).
3. `qa-verifier`를 다시 호출한다. 수정과 재검증은 두 번까지만 돌리고, 그래도 남으면 남은 문제를 사용자에게 보고한다.

### 4단계: 마무리 (메인이 직접)

`npm run build`와 `npm test`를 메인이 직접 한 번 더 돌려 확인하고, 사용자에게 결과와 사용자가 직접 해야 할 일을 알린다.

사용자의 계정이 필요한 다음 일은 에이전트가 하지 않는다. 방법만 안내하고, 사용자가 명시적으로 시키면 그때 한다.

- GitHub 저장소 생성과 push
- 구글시트 생성, Apps Script 배포, `VITE_SHEET_URL` 설정
- Vercel 프로젝트 연결과 배포

## 데이터 전달

- 에이전트 사이의 계약은 `hamsulab-conventions` 스킬이다.
- 에이전트 결과는 반환 메시지로 받고, QA 결과만 `_workspace/03_qa_report.md` 파일로 넘긴다.

## 오류 처리

- 에이전트가 실패하면 한 번 다시 호출한다. 또 실패하면 그 부분이 빠졌다고 사용자에게 알린다.
- 사용량 한도, 인증 만료, 권한 거부는 다시 시도하지 않는다. 만들어진 파일을 직접 열어 어디까지 됐는지 확인하고 보고한다.
- 에이전트가 규약을 바꿔야 한다고 보고하면 메인이 `hamsulab-conventions`를 고친 뒤 양쪽 에이전트에 알린다. 한쪽만 맞추지 않는다.
- 피그마 도구를 쓸 수 없으면 규약의 토큰 표로 진행하고 최종 보고에 적는다.

## 테스트 시나리오

### 정상 흐름

"개발 시작해" → 뼈대 생성 → 두 에이전트 병렬 구현 → QA 통과 → `npm run build`, `npm test` 성공 → 개발 서버에서 홈→레슨→실습 실행→퀴즈 5문항→결과 화면까지 진행되고 진도가 새로고침 뒤에도 남는다.

### 오류 흐름

- lesson-author가 `answer`를 인덱스가 아닌 글자로 썼다 → `data.test.js`나 QA의 경계면 대조에서 걸린다 → lesson-author에게 수정 요청 → 재검증.
- `VITE_SHEET_URL`이 비어 있다 → 퀴즈 제출 시 결과 화면은 정상 표시되고 저장 표시만 "저장하지 못했어요"로 나온다.
