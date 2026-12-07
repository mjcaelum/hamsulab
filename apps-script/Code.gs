// 함수랩 퀴즈 결과를 시트에 한 행씩 추가한다.
// 열: 제출시각 | 학번 | 이름 | 학과 | Q1 | Q2 | Q3 | Q4 | Q5 | 총점 | 코멘트1 | 코멘트2
// 웹앱 주소는 누구나 호출할 수 있으므로 형식이 맞는 요청만 저장한다.

var HEADER = ['제출시각', '학번', '이름', '학과', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', '총점', '코멘트1', '코멘트2'];
var MAX_INFO_LENGTH = 50;
var MAX_COMMENT_LENGTH = 500;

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

  var submittedAt = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
  // 학번은 앞에 '를 붙여 항상 글자로 저장한다(숫자로 바뀌어 앞자리 0이 사라지는 것과 수식 해석을 함께 막는다)
  var row = [submittedAt, "'" + data.studentId.trim(), safeCell_(data.name.trim()), safeCell_(data.dept.trim())]
    .concat(data.scores, [data.score], data.comments.map(function (c) { return safeCell_(c.trim()); }));

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADER);
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return respond_({ ok: true });
}

function isValid_(data) {
  if (!data) return false;
  if (!isText_(data.studentId, MAX_INFO_LENGTH) || !isText_(data.name, MAX_INFO_LENGTH) || !isText_(data.dept, MAX_INFO_LENGTH)) return false;

  if (!Array.isArray(data.scores) || data.scores.length !== 5) return false;
  var sum = 0;
  for (var i = 0; i < 5; i++) {
    if (data.scores[i] !== 0 && data.scores[i] !== 20) return false;
    sum += data.scores[i];
  }
  if (data.score !== sum) return false;

  if (!Array.isArray(data.comments) || data.comments.length !== 2) return false;
  return isText_(data.comments[0], MAX_COMMENT_LENGTH) && isText_(data.comments[1], MAX_COMMENT_LENGTH);
}

// 공백만 있는 글자는 미입력으로 본다
function isText_(v, max) {
  return typeof v === 'string' && v.trim().length > 0 && v.length <= max;
}

// =, +, -, @ 로 시작하는 글자는 시트가 수식으로 해석하므로 글자로 고정한다
function safeCell_(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function respond_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
