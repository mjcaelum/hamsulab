// 구글시트(Apps Script 웹앱)로 { studentId, name, dept, scores, score, comments }를 보낸다. 성공하면 true.
export async function sendToSheet(payload, url = import.meta.env.VITE_SHEET_URL) {
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      // text/plain이라야 사전 요청(preflight)이 없어 Apps Script에서 CORS 오류가 안 난다
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    })
    // Apps Script는 잘못된 요청에도 200과 { ok: false }를 돌려준다
    return res.ok && (await res.json()).ok === true
  } catch {
    return false
  }
}
