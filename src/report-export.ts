import { HYPS, MARKET, PROJECT, calc, krw } from './data'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const money = (n: number) => { const k = krw(n); return `${k.v}${k.u}원` }

/** 보고서를 한 파일 HTML로 내려받아요. 브라우저에서 열어 인쇄하면 PDF로 저장할 수 있어요. (시연용 예시 내용) */
export function downloadReport() {
  const rows: [string, string, string][] = [
    ['TAM', `경기도 20~39세 1인 가구 ${MARKET.tamHouseholds.toLocaleString('ko-KR')} × 연 ${MARKET.perMonth * 12}회 × ${MARKET.price.toLocaleString('ko-KR')}원`, money(calc(MARKET.tamHouseholds, MARKET.perMonth, MARKET.price))],
    ['SAM', `시흥시 ${MARKET.samHouseholds.toLocaleString('ko-KR')}가구`, money(calc(MARKET.samHouseholds, MARKET.perMonth, MARKET.price))],
    ['SOM', `정왕동 대학가 ${MARKET.somHouseholds.toLocaleString('ko-KR')}가구 × ${MARKET.share}%`, money(calc(MARKET.somHouseholds, MARKET.perMonth, MARKET.price, MARKET.share))],
  ]
  const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(PROJECT.name)} · AI 시장·고객 분석 보고서 (예시)</title>
<style>
  body{font-family:'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#0F1B33;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6}
  .note{background:#FFF7E6;color:#9A6500;border-radius:10px;padding:10px 14px;font-size:13px}
  h1{font-size:26px;line-height:1.35;margin:18px 0 6px} h2{font-size:18px;margin:32px 0 10px;color:#1D4FD6}
  table{width:100%;border-collapse:collapse;font-size:14px} td,th{border-bottom:1px solid #E3E9F2;padding:9px 6px;text-align:left;vertical-align:top}
  th{color:#6B7A90;font-weight:600} .num{text-align:right;font-weight:800;white-space:nowrap}
  ol li{margin:6px 0} .muted{color:#6B7A90;font-size:13px}
  @media print{.note{border:1px solid #E09B12}}
</style></head><body>
<p class="note">마이크로 시연용 예시 보고서예요. 프로젝트·숫자·출처는 실제 시장 정보가 아니에요. 인쇄(⌘P / Ctrl+P)에서 PDF로 저장할 수 있어요.</p>
<p class="muted">AI 시장·고객 분석 보고서 · 11/17 생성 · 출처 3개 · 계산 4개</p>
<h1>정왕동 대학가 1인 가구에게<br>11,000원짜리 미나리 도시락은 팔릴까</h1>
<p>${esc(PROJECT.oneLiner)}</p>
<h2>1. 시장 규모</h2>
<p class="muted">대상 가구 수 × 연 구매 횟수 × 한 끼 가격</p>
<table><tbody>${rows.map(([k, d, v]) => `<tr><th>${k}</th><td>${esc(d)}</td><td class="num">${v}</td></tr>`).join('')}</tbody></table>
<h2>2. 가격대</h2>
<p>편의점 도시락 5,000~7,000원 · 샐러드·건강식 9,000~13,000원 · 내 가정 한 끼 11,000원</p>
<h2>3. 출처와 가정</h2>
<table><thead><tr><th>구분</th><th>값</th><th>출처·근거</th></tr></thead><tbody>
<tr><td>자료</td><td>경기도 20~39세 1인 가구 610,000 · 시흥시 34,000</td><td>통계청 가구 통계 (예시 인용)</td></tr>
<tr><td>AI 추정</td><td>정왕동 대학가 반경 2km 9,000가구</td><td>행정동 가구 수를 면적 비율로 나눔</td></tr>
<tr><td>AI 추정</td><td>편의점 도시락 5,000~7,000원</td><td>정왕동 편의점 4곳 판매가 비교 (예시)</td></tr>
<tr><td>내 가정</td><td>한 끼 11,000원 · 월 2회 · 1년 차 점유 4%</td><td>시장 가설 화면에서 입력</td></tr>
</tbody></table>
<h2>4. 인터뷰 질문과 가설</h2>
<ol>${HYPS.map((h) => `<li><b>${esc(h.q)}</b><br><span class="muted">가설 ${h.id} · ${esc(h.text)}</span></li>`).join('')}</ol>
<p class="muted">AI 분석은 출발점이에요. 인터뷰 몇 명의 대답을 시장 전체의 구매율로 넓혀 읽지 않아요.</p>
</body></html>`
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `마이크로_${PROJECT.name.replace(/\s/g, '')}_시장분석보고서_예시.html`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
