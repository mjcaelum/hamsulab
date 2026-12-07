const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/'

let pyodidePromise
let loaded = false

// 실행 버튼을 처음 누를 때만 CDN에서 불러온다. 실패하면 다음 클릭 때 다시 시도한다.
function getPyodide() {
  pyodidePromise ??= import(/* @vite-ignore */ `${PYODIDE_URL}pyodide.mjs`)
    .then((m) => m.loadPyodide({ indexURL: PYODIDE_URL }))
    .then((py) => {
      loaded = true
      return py
    })
    .catch((e) => {
      pyodidePromise = undefined
      throw e
    })
  return pyodidePromise
}

export const isPythonLoaded = () => loaded

// 파이썬 트레이스백에서 마지막 줄(예: "NameError: name 'x' is not defined")만 뽑는다.
export function lastErrorLine(message) {
  const lines = String(message).split('\n').map((l) => l.trim()).filter(Boolean)
  return lines.at(-1) ?? '알 수 없는 오류'
}

// 결과: { output, error }. 오류는 던지지 않고 error에 담는다.
export async function runPython(code) {
  let py
  try {
    py = await getPyodide()
  } catch {
    return { output: '', error: '파이썬을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 보세요.' }
  }
  let output = ''
  const write = { batched: (s) => (output += `${s}\n`) }
  py.setStdout(write)
  py.setStderr(write)
  // 실행마다 새 이름공간을 쓴다. 이전 실행에서 만든 함수가 남아 있으면 NameError가 가려진다.
  const globals = py.globals.get('dict')()
  globals.set('__name__', '__main__')
  try {
    await py.runPythonAsync(code, { globals })
    return { output, error: null }
  } catch (e) {
    return { output, error: lastErrorLine(e?.message ?? e) }
  } finally {
    globals.destroy()
  }
}
