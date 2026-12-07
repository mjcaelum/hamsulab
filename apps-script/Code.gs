// 함수랩 퀴즈 결과를 시트에 한 행씩 추가한다.
// 열: 제출시각 | Q1 | Q2 | Q3 | Q4 | Q5 | 점수
// 웹앱 주소는 누구나 호출할 수 있으므로 형식이 맞는 요청만 저장한다.

var HEADER = ['제출시각', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', '점수'];
var MAX_ANSWER_LENGTH = 100;

function doPost(e) {
  var data;
  try {
    // 브라우저는 사전 요청을 피하려고 text/plain 본문으로 JSON을 보낸다
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return respond_({ ok: false, error: 'invalid json' });
  }

  if (!isValid_(data)) {
    return respond_({ ok: false, error: 'invalid payload' });
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADER);
    sheet.appendRow([new Date()].concat(data.answers.map(safeCell_), [data.score]));
  } finally {
    lock.releaseLock();
  }
  return respond_({ ok: true });
}

function isValid_(data) {
  if (!data || !Array.isArray(data.answers) || data.answers.length !== 5) return false;
  for (var i = 0; i < data.answers.length; i++) {
    var a = data.answers[i];
    if (typeof a !== 'string' || a.length > MAX_ANSWER_LENGTH) return false;
  }
  var s = data.score;
  return typeof s === 'number' && Math.floor(s) === s && s >= 0 && s <= 100;
}

// =, +, -, @ 로 시작하는 글자는 시트가 수식으로 해석하므로 글자로 고정한다
function safeCell_(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function respond_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
