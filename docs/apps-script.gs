/**
 * 마이크로 사이트 → 구글 스프레드시트 연결용 Apps Script
 *
 * 사용법 (README의 "구글 스프레드시트 연결하기" 참고)
 * 1. 새 구글 스프레드시트를 만들고 [확장 프로그램 → Apps Script]를 열어요.
 * 2. 기본 코드를 모두 지우고 이 파일 내용을 붙여넣은 뒤 저장해요.
 * 3. [배포 → 새 배포 → 유형: 웹 앱], 실행: 나, 액세스 권한: 모든 사용자 → 배포
 * 4. 나온 웹 앱 URL(https://script.google.com/macros/s/…/exec)을
 *    src/config.ts 의 sheetEndpoint 에 붙여넣어요.
 *
 * 신청은 '사전 신청' 시트에, 문의는 '문의' 시트에 한 줄씩 쌓여요.
 */

var SHEETS = {
  waitlist: { name: '사전 신청', cols: ['받은 시각', '유형', '이메일', '창업 단계', '아이템 한 줄', '사는 동네', '나이대', '기관 이름', '보낸 페이지'],
              keys: ['role', 'email', 'stage', 'item', 'town', 'age', 'org', 'page'] },
  contact:  { name: '문의',     cols: ['받은 시각', '문의 유형', '이름·소속', '이메일', '내용', '보낸 페이지'],
              keys: ['kind', 'name', 'email', 'message', 'page'] },
}

function doPost(e) {
  var p = (e && e.parameter) || {}
  var conf = SHEETS[p.type] || SHEETS.waitlist
  var lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    var book = SpreadsheetApp.getActiveSpreadsheet()
    var sheet = book.getSheetByName(conf.name) || book.insertSheet(conf.name)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(conf.cols)
      sheet.setFrozenRows(1)
      sheet.getRange(1, 1, 1, conf.cols.length).setFontWeight('bold')
    }
    var row = [new Date()].concat(conf.keys.map(function (k) { return String(p[k] || '').slice(0, 2000) }))
    sheet.appendRow(row)
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
  } finally {
    lock.releaseLock()
  }
}

/** 주소창에서 웹 앱 URL을 열었을 때 연결 확인용 */
function doGet() {
  return ContentService.createTextOutput('마이크로 신청 접수 주소가 잘 연결됐어요.')
}
