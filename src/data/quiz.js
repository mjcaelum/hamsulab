// 최종 퀴즈 5문항. 주제와 정답은 기획서 5절에 고정돼 있다.
// 보기 글자는 그대로 구글시트에 저장되므로 고칠 때 주의한다.
export const quiz = [
  {
    id: 'q1',
    topic: '매개변수',
    question: '다음 코드를 실행하면 무엇이 출력될까요?',
    code: 'def mul(x, y):\n    print(x * y)\n\nmul(2, 4)',
    options: ['6', '8', '2 * 4', 'None'],
    answer: 1,
    explanation:
      '인자 2와 4가 순서대로 x와 y에 들어가고, 함수 안의 print가 x * y를 계산한 8을 출력해요. print는 식을 계산한 결과를 보여 주므로 "2 * 4"라는 글자가 나오지는 않아요.',
  },
  {
    id: 'q2',
    topic: 'return vs print',
    question: '다음 코드를 실행하면 출력되는 내용을 순서대로 고르면?',
    code: 'def double(x):\n    print(x * 2)\n\nresult = double(3)\nprint(result)',
    options: ['6', 'None', '6, 6', '6, None'],
    answer: 3,
    explanation:
      'double(3)을 호출하면 함수 안의 print가 먼저 6을 출력해요. 하지만 return이 없어서 함수가 돌려주는 값은 None이고, result에 None이 들어가 마지막 줄에서 None이 출력돼요. print는 화면에 보여 줄 뿐 값을 돌려주지 않아요.',
  },
  {
    id: 'q3',
    topic: '디폴트 매개변수',
    question: '다음 코드를 실행하면 무엇이 출력될까요?',
    code: 'def greet(name, msg="안녕"):\n    print(msg, name)\n\ngreet("철수", "반가워")',
    options: ['반가워 철수', '안녕 철수', '철수 반가워', '오류'],
    answer: 0,
    explanation:
      '인자를 두 개 넣었으므로 msg에는 기본값 "안녕" 대신 "반가워"가 들어가요. 기본값은 인자를 생략했을 때만 쓰여요. 그리고 print(msg, name) 순서로 출력하므로 "반가워 철수"가 나와요.',
  },
  {
    id: 'q4',
    topic: '디폴트 규칙',
    question: '다음 중 함수를 정의할 때 오류가 나는 것은 무엇일까요?',
    options: ['def f(a, b=1)', 'def f(a=1, b=2)', 'def f(a=1, b)', 'def f(a, b)'],
    answer: 2,
    explanation:
      '기본값이 있는 매개변수 a=1 뒤에 기본값이 없는 매개변수 b가 오면 SyntaxError가 나요. 기본값이 있는 매개변수는 기본값이 없는 매개변수보다 뒤에 둬야 해요. 모든 매개변수에 기본값이 있는 def f(a=1, b=2)는 괜찮아요.',
  },
  {
    id: 'q5',
    topic: 'swap',
    question: '다음 코드를 실행하면 무엇이 출력될까요?',
    code: 'def swap(a, b):\n    a, b = b, a\n\nx = 1\ny = 2\nswap(x, y)\nprint(x, y)',
    options: ['2 1', '1 2', 'None', '오류'],
    answer: 1,
    explanation:
      '함수 안의 a와 b는 x와 y의 값을 받아 온 새 이름이라, 함수 안에서 바꿔도 바깥의 x와 y는 그대로예요. 그래서 1 2가 출력돼요. 바꾼 값을 쓰려면 return b, a로 돌려주고 x, y = swap(x, y)로 받아야 해요.',
  },
]
