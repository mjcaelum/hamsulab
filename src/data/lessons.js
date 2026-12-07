// 레슨 본문 데이터. 형식은 hamsulab-conventions 스킬 참고.
// meta의 "예제 N개"는 code가 있는 섹션 수 + compare가 있는 섹션 수다(data.test.js에서 검사).
export const lessons = [
  {
    id: 'intro',
    level: 0,
    title: '함수란?',
    heading: '함수란? 이름 붙은 코드 묶음',
    description: 'def로 함수를 만들고 호출하는 법',
    summary: '자주 쓰는 코드를 함수로 묶고, 이름을 불러 실행하는 방법을 배워요.',
    meta: '3분 · 예제 2개',
    sections: [
      {
        title: '함수는 이름을 붙인 코드 묶음이에요',
        body: [
          '같은 코드를 여러 번 써야 할 때가 있어요. 그때마다 똑같은 줄을 복사하면 길고 고치기도 어려워요.',
          '함수(function)는 여러 줄의 코드를 하나로 묶고 이름을 붙여 둔 것이에요. 이름만 부르면 묶어 둔 코드가 한 번에 실행돼요.',
        ],
      },
      {
        title: 'def로 함수를 만들어요',
        body: [
          'def 뒤에 함수 이름, 괄호, 콜론(:)을 차례로 써요. 이렇게 함수를 만드는 것을 "정의한다"고 해요.',
          '함수에 들어갈 코드는 다음 줄부터 네 칸 들여 써요. 들여 쓴 줄까지가 함수의 몸통이에요.',
          '정의만 해서는 아무것도 출력되지 않아요. 아래 코드는 함수를 만들기만 하고 부르지는 않았어요.',
        ],
        code: 'def say_hello():\n    print("안녕하세요!")\n    print("함수랩에 오신 걸 환영해요.")',
        tip: {
          title: '들여쓰기를 꼭 맞춰요',
          text: '파이썬은 들여쓰기로 어디까지가 함수인지 구분해요. 함수 몸통의 줄은 모두 같은 칸만큼 들여 써야 해요.',
        },
      },
      {
        title: '이름 뒤에 ()를 붙여 호출해요',
        body: [
          '함수 이름 뒤에 괄호를 붙여 쓰면 함수가 실행돼요. 이것을 "호출한다"고 해요.',
          '한 번 정의한 함수는 원하는 만큼 여러 번 호출할 수 있어요.',
          '그림은 함수를 상자로 그린 거예요. 왼쪽에서 값이 들어가고, 오른쪽으로 결과가 나와요. say_hello는 넣는 값도 돌려주는 값도 없어서 오른쪽에 None이라고 적혀 있어요. None은 "값이 없음"이라는 뜻이고, LESSON 2에서 자세히 배워요.',
        ],
        code: 'def say_hello():\n    print("안녕하세요!")\n    print("함수랩에 오신 걸 환영해요.")\n\nsay_hello()\nsay_hello()',
        visual: { fn: 'say_hello', inputs: [], output: 'None' },
      },
    ],
    practice: {
      code: 'def cheer():\n    print("할 수 있어요!")\n    print("파이팅!")\n\ncheer()',
      expected: '할 수 있어요!\n파이팅!',
    },
  },
  {
    id: 'params',
    level: 1,
    title: '매개변수',
    heading: '매개변수: 함수에 값 전달하기',
    description: '함수에 값을 전달하는 방법',
    summary: '함수를 부를 때 값을 넘겨주고, 함수 안에서 그 값을 쓰는 방법을 배워요.',
    meta: '5분 · 예제 3개',
    sections: [
      {
        title: '매개변수로 값을 받아요',
        body: [
          '함수를 정의할 때 괄호 안에 이름을 적으면, 호출할 때 넘겨준 값을 그 이름으로 받을 수 있어요. 이 이름을 매개변수(parameter)라고 해요.',
          '같은 함수라도 넘겨주는 값에 따라 다른 결과를 낼 수 있어요.',
        ],
        code: 'def greet(name):\n    print(name + "님, 안녕하세요!")\n\ngreet("철수")\ngreet("영희")',
      },
      {
        title: '매개변수와 인자',
        body: [
          '함수를 정의할 때 괄호 안에 적은 이름은 매개변수예요. 아래 코드에서는 a와 b예요.',
          '함수를 호출할 때 괄호 안에 넣는 실제 값은 인자(argument)라고 해요. 아래 코드에서는 3과 5예요.',
          '매개변수가 여러 개면 쉼표(,)로 구분해요.',
          '그림처럼 인자 3은 a로, 5는 b로 들어가요. 이 함수는 print로 화면에 보여 주기만 하고 돌려주는 값은 없어서 오른쪽은 None이에요.',
        ],
        code: 'def add(a, b):\n    print(a + b)\n\nadd(3, 5)',
        visual: { fn: 'add', inputs: [{ name: 'a', value: '3' }, { name: 'b', value: '5' }], output: 'None' },
      },
      {
        title: '인자는 순서대로 들어가요',
        body: [
          '인자는 적은 순서대로 매개변수에 들어가요. 첫 번째 인자는 첫 번째 매개변수에, 두 번째 인자는 두 번째 매개변수에 들어가요.',
          '그래서 같은 값이라도 순서를 바꾸면 결과가 달라질 수 있어요.',
        ],
        code: 'def minus(a, b):\n    print(a - b)\n\nminus(10, 3)\nminus(3, 10)',
        tip: {
          title: '인자 개수를 맞춰요',
          text: '매개변수가 2개인 함수에 인자를 1개만 넣거나 3개를 넣으면 오류가 나요. 매개변수 개수만큼 인자를 넣어요.',
        },
      },
    ],
    practice: {
      code: 'def rect_area(width, height):\n    print(width * height)\n\nrect_area(3, 4)\nrect_area(5, 2)',
      expected: '12\n10',
    },
  },
  {
    id: 'return',
    level: 2,
    title: 'return',
    heading: 'return: 결과를 돌려주기',
    description: '결과를 돌려받는 방법, print와의 차이',
    summary: '함수가 계산한 값을 호출한 곳으로 돌려받는 방법을 배워요.',
    meta: '6분 · 예제 3개',
    sections: [
      {
        title: 'return은 결과를 "돌려주는" 명령이에요',
        body: [
          'return 뒤에 값을 쓰면, 함수는 그 값을 자기를 호출한 곳으로 돌려주고 끝나요. 이렇게 돌려주는 값을 반환값이라고 해요.',
          '돌려받은 값은 변수에 저장하거나 다른 계산에 다시 쓸 수 있어요.',
          '그림처럼 3과 5가 들어가면 함수 상자가 8을 돌려줘요. 그 8이 result에 담겨요.',
        ],
        code: 'def add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)\nprint(add(1, 2) * 10)',
        visual: { fn: 'add', inputs: [{ name: 'a', value: '3' }, { name: 'b', value: '5' }], output: '8' },
        tip: {
          title: 'print와 return은 달라요',
          text: 'print는 값을 화면에 보여 주기만 해요. return은 값을 호출한 곳으로 돌려줘서, 그 값을 변수에 담거나 계산에 쓸 수 있게 해요.',
        },
      },
      {
        title: 'print만 쓰면 값을 돌려받을 수 없어요',
        body: [
          '두 함수 모두 화면에 8이 보이는 것은 같아요. 하지만 결과를 변수에 담아 다시 쓰려고 하면 차이가 드러나요.',
          'print만 쓴 함수는 아무 값도 돌려주지 않아서, 변수에는 "값이 없음"을 뜻하는 None이 들어가요.',
        ],
        compare: [
          {
            label: 'print만 쓴 경우',
            code: 'def add(a, b):\n    print(a + b)\n\nresult = add(3, 5)\nprint(result)',
          },
          {
            label: 'return을 쓴 경우',
            code: 'def add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)',
          },
        ],
      },
      {
        title: 'return이 없으면 None을 돌려줘요',
        body: [
          'return이 없는 함수도 호출한 곳에 무언가를 돌려주긴 해요. 그 값이 바로 None이에요.',
          '그래서 아래 코드는 함수 안의 print가 먼저 "안녕!"을 출력하고, 바깥의 print가 돌려받은 None을 출력해요.',
        ],
        code: 'def hello():\n    print("안녕!")\n\nresult = hello()\nprint(result)',
      },
    ],
    practice: {
      code: 'def square(n):\n    return n * n\n\nresult = square(4)\nprint(result)\nprint(square(3) + 1)',
      expected: '16\n10',
    },
  },
  {
    id: 'default',
    level: 3,
    title: '디폴트 매개변수',
    heading: '디폴트 매개변수: 기본값 주기',
    description: '매개변수에 기본값을 주는 방법',
    summary: '인자를 넣지 않았을 때 쓸 기본값을 매개변수에 정해 두는 방법을 배워요.',
    meta: '4분 · 예제 2개',
    sections: [
      {
        title: '매개변수에 기본값을 줄 수 있어요',
        body: [
          '정의할 때 매개변수 뒤에 =와 값을 쓰면, 그 값이 기본값이 돼요. 기본값이 있는 매개변수를 디폴트 매개변수라고 해요.',
          '호출할 때 그 자리의 인자를 생략하면 기본값이 쓰이고, 인자를 넣으면 넣은 값이 쓰여요.',
          '그림은 order("라면")처럼 size를 생략한 경우예요. size에는 기본값 "보통"이 들어가요. 이 함수도 print만 해서 돌려주는 값은 None이에요.',
        ],
        code: 'def order(menu, size="보통"):\n    print(menu, size)\n\norder("라면")\norder("라면", "곱빼기")',
        visual: {
          fn: 'order',
          inputs: [{ name: 'menu', value: '"라면"' }, { name: 'size', value: '"보통"' }],
          output: 'None',
        },
      },
      {
        title: '기본값이 있는 매개변수는 뒤에 둬요',
        body: [
          '기본값이 있는 매개변수 뒤에 기본값이 없는 매개변수를 두면 오류(SyntaxError)가 나요. 함수를 정의하는 순간 바로 오류가 나서 호출해 볼 수도 없어요.',
          '인자는 앞에서부터 순서대로 들어가기 때문에, 생략할 수 있는 매개변수는 뒤쪽에 모아 둬야 해요.',
        ],
        compare: [
          { label: '오류가 나는 순서', code: 'def order(size="보통", menu):\n    print(menu, size)' },
          { label: '올바른 순서', code: 'def order(menu, size="보통"):\n    print(menu, size)' },
        ],
        tip: {
          title: '기본값 매개변수는 맨 뒤에',
          text: '기본값이 없는 매개변수를 먼저 쓰고, 기본값이 있는 매개변수는 그 뒤에 써요.',
        },
      },
    ],
    practice: {
      code: 'def coffee(kind, shots=1):\n    print(kind, "샷", shots)\n\ncoffee("아메리카노")\ncoffee("라떼", 2)',
      expected: '아메리카노 샷 1\n라떼 샷 2',
    },
  },
  {
    id: 'swap',
    level: 4,
    title: 'swap',
    heading: 'swap: 두 값을 바꾸기',
    description: '함수 안에서 값을 바꾸면 어떻게 될까?',
    summary: '두 변수의 값을 바꾸는 방법과, 함수로 바꿀 때 주의할 점을 배워요.',
    meta: '6분 · 예제 3개',
    sections: [
      {
        title: '두 변수의 값을 한 줄로 바꿔요',
        body: [
          '두 변수의 값을 서로 바꾸는 것을 swap이라고 해요.',
          '파이썬에서는 a, b = b, a 한 줄이면 a와 b의 값이 바뀌어요. 오른쪽의 b, a를 먼저 읽은 뒤 왼쪽의 a, b에 차례로 넣기 때문이에요.',
        ],
        code: 'a = 1\nb = 2\na, b = b, a\nprint(a, b)',
      },
      {
        title: '함수 안에서 바꿔도 바깥 변수는 그대로예요',
        body: [
          'swap 함수를 호출하면 x와 y의 값이 매개변수 a와 b에 전달돼요. a와 b는 값을 받아 온 새 이름일 뿐, x와 y 자체가 아니에요.',
          '그래서 함수 안에서 a와 b를 바꿔도 바깥의 x와 y는 바뀌지 않아요.',
        ],
        code: 'def swap(a, b):\n    a, b = b, a\n    print("함수 안:", a, b)\n\nx = 1\ny = 2\nswap(x, y)\nprint("함수 밖:", x, y)',
      },
      {
        title: 'return b, a로 돌려받아요',
        body: [
          '바뀐 값을 바깥에서 쓰려면 함수가 return으로 돌려주고, 호출한 곳에서 받아야 해요.',
          'return b, a처럼 쉼표로 값 두 개를 돌려주면, x, y = swap(x, y)처럼 변수 두 개로 한 번에 받을 수 있어요.',
          '그림처럼 1과 2가 들어가면 순서를 바꾼 2, 1이 나와요. 이 두 값이 차례로 x와 y에 들어가요.',
        ],
        code: 'def swap(a, b):\n    return b, a\n\nx = 1\ny = 2\nx, y = swap(x, y)\nprint(x, y)',
        visual: { fn: 'swap', inputs: [{ name: 'a', value: '1' }, { name: 'b', value: '2' }], output: '2, 1' },
        tip: {
          title: '돌려받는 것까지가 swap이에요',
          text: '함수가 return만 하고 호출한 쪽에서 x, y = 로 받지 않으면, 바깥 변수는 여전히 그대로예요.',
        },
      },
    ],
    practice: {
      code: 'def swap(a, b):\n    return b, a\n\nfirst = "사과"\nsecond = "바나나"\nfirst, second = swap(first, second)\nprint(first, second)',
      expected: '바나나 사과',
    },
  },
  {
    id: 'collections',
    level: 5,
    title: '리스트·딕셔너리 매개변수',
    heading: '리스트·딕셔너리를 인자로 넘기기',
    description: '여러 값을 한 번에 함수에 넘기는 법',
    summary: '리스트와 딕셔너리를 인자로 넘기고, 함수 안에서 그 안의 값을 꺼내 쓰는 방법을 배워요.',
    meta: '5분 · 예제 2개',
    sections: [
      {
        title: '리스트를 통째로 넘길 수 있어요',
        body: [
          '리스트(list)는 여러 값을 대괄호 [ ] 안에 쉼표로 나열해 한 덩어리로 묶은 것이에요.',
          '리스트도 숫자나 글자처럼 인자로 넘길 수 있어요. 그러면 매개변수 하나가 리스트 전체를 받아요.',
          '리스트 안의 값은 위치 번호로 꺼내요. 위치 번호는 0부터 세서, fruits[0]은 첫 번째 값, fruits[1]은 두 번째 값이에요.',
          '그림처럼 리스트 칸 3개가 fruits로 들어가고, 함수는 0번 칸의 "사과"를 돌려줘요.',
        ],
        code: 'def first(fruits):\n    return fruits[0]\n\nprint(first(["사과", "바나나", "포도"]))',
        visual: {
          fn: 'first',
          inputs: [{ name: 'fruits', value: ['"사과"', '"바나나"', '"포도"'] }],
          output: '"사과"',
        },
        tip: {
          title: '첫 번째 값은 0번이에요',
          text: '사람은 1부터 세지만 파이썬의 위치 번호는 0부터 시작해요. 그래서 첫 번째 값은 [1]이 아니라 [0]으로 꺼내요.',
        },
      },
      {
        title: '딕셔너리는 이름표로 값을 꺼내요',
        body: [
          '딕셔너리(dictionary)는 "키: 값" 쌍을 중괄호 { } 안에 묶은 것이에요. 키는 값에 붙인 이름표예요.',
          '딕셔너리도 인자로 넘길 수 있어요. 함수 안에서는 user["name"]처럼 대괄호 안에 키를 써서 값을 꺼내요.',
          '그림처럼 name→"철수", age→20 두 줄이 user로 들어가고, 함수는 name 키의 값 "철수"를 돌려줘요.',
        ],
        code: 'def get_name(user):\n    return user["name"]\n\nprint(get_name({"name": "철수", "age": 20}))',
        visual: {
          fn: 'get_name',
          inputs: [{ name: 'user', value: { name: '"철수"', age: '20' } }],
          output: '"철수"',
        },
        tip: {
          title: '리스트는 번호, 딕셔너리는 키',
          text: '리스트는 fruits[0]처럼 위치 번호로, 딕셔너리는 user["name"]처럼 키로 값을 꺼내요.',
        },
      },
    ],
    practice: {
      code: 'def first(items):\n    return items[0]\n\ndef get_age(user):\n    return user["age"]\n\nprint(first(["가", "나", "다"]))\nprint(get_age({"name": "영희", "age": 21}))',
      expected: '가\n21',
    },
  },
]
