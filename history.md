# 작업 기록 & 남은 작업

## 배경

- 2026-10-08: 계산기 15개 + 가이드 25개 정확도 전수 감사를 진행했다.
  - 분야별 에이전트 6개가 공식을 Node로 실행하고, 수치를 재계산하고, 기준 문서(IRC/ACI/ASTM/TCNA/CPSC/OSHA)와 대조했다.
  - 약 130건이 발견됐다.
- 수정은 4단계로 나눠 진행한다. **1단계(틀린 숫자)는 완료**했고, 아래는 남은 작업이다.
- 줄 번호는 감사 시점 기준이라 일부 어긋날 수 있다. 수정 전에 해당 문구를 검색해서 찾을 것.

## 다음 할 일 (2026-11-24 재감사, **현재 기준 목록**)

### ⛔ 콘텐츠 수정 중단: 2026-12-23 ~ 2027-01-10 (사용자 결정)

- 이유: Bing 노출·클릭이 11월에 최고였다가 11월 말부터 감소(사용자 확인, 일별 수치는 아직 없음). 11-23~11-30에 가이드 대부분을 고친 시기와 추수감사절(11-26)·연말이 겹쳐 **원인 미확정**. 또 글이 날마다 달라지면 다시 온 방문자의 신뢰가 떨어짐
- 중단 기간: 본문·수치·제목·description을 바꾸지 않음(25b 포함 아래 목록 전부 보류). 예외는 안전에 위험하거나 명백히 틀린 내용, 사이트 장애뿐
- 2027-01-11 주: Bing 평일 노출을 11월 초중순과 비교. Pages·Keywords CSV를 11-01~11-22, 11-30~12-20 두 기간으로 받아 많이 고친 페이지만 떨어졌는지 확인. 후보: 포대 계산기 제목에서 뺀 "How Many Bags of Concrete?"(12-08), cubic-yards 제목에서 뺀 "Converter"(12-03)
- 재개 후: 평일 하루 1개 방식 대신 **한 페이지의 수정은 모아서 한 번에** 하고, 같은 페이지를 며칠 간격으로 다시 고치지 않음. 제목은 데이터 근거가 있을 때만 변경
- 2026-12-23 점검: sitemap 42개 주소 200, canonical 자기 주소, noindex 없음, robots.txt 전체 허용 → 색인 차단 문제 없음
- 2026-12-24 점검: sitemap 42개 주소 200, robots.txt 전체 허용. 사이트 수정 없음
- 2026-12-28 점검: sitemap 42개 주소 200, canonical 자기 주소, noindex 없음, http·www → 308, 없는 주소 404, ads.txt 200
- 2026-12-28 Next.js 16.2.7 → 16.5.3 (eslint-config-next 포함, 콘텐츠 변경 없음): `npm audit` critical 1·high 2 → 0. 이 사이트는 Vercel 배포, 전부 정적이고 next/image·서버 액션·미들웨어를 쓰지 않아 실제 노출은 작았을 것으로 판단(권고별 개별 확인은 안 함). 확인: eslint·tsc·빌드 통과, 빌드 HTML 44개를 이전 버전과 비교해 공백 외 차이 없음(6개 페이지에서 태그·엔티티 옆 공백 처리만 달라짐. 모르타르 "ASTM C91) —"와 개인정보 "buildcalczone.com (the"의 빠졌던 띄어쓰기가 생김), sitemap·robots 동일, 42개 주소 × 3개 폭 자동 화면 점검 실패 0, 계산기 15개와 홈에 같은 값을 넣어 결과 동일. 미확인: Vercel 배포본, 이미지 전부를 눈으로 보지는 않음
- 2026-12-29 점검: sitemap 42개 주소 200, canonical 자기 주소, noindex 없음, robots.txt 전체 허용, http·www → 308, 없는 주소 404, ads.txt 200. 어제 미확인이던 Vercel 배포본: 42개 주소를 16.2.7 로컬 빌드와 비교해 본문 글자·title·description·JSON-LD 차이 없음(3개 페이지에서 공백만 다름, 16.5.3에서 생기는 띄어쓰기라 새 버전 배포로 판단). eslint·tsc 통과. 사이트 수정 없음. 미확인: 배포본에서 계산기 입력·화면
- 2026-12-29 의존성: `pnpm audit` 30건(critical 1·high 22·moderate 7), `--prod`는 5건(high 3·moderate 2). 12-28의 "0"은 `npm audit` 결과이며 다시 재현하지 못함(npm lockfile 없음). 모두 eslint·postcss·browserslist 등 간접 의존성, 사이트는 전부 정적이라 방문자 노출은 작을 것으로 판단(권고별 개별 확인은 안 함). **처리**: `pnpm-lock.yaml`에서 해당 간접 의존성만 올림(cross-spawn 7.1.2, js-yaml 4.3.3, postcss 8.5.23·8.5.35, browserslist 4.30.0 등, package.json 변경 없음) → 30건에서 moderate 2건(critical·high 0). 남은 2건은 typescript-eslint가 쓰는 minimatch 10.x로, 수정판이 메이저 11이라 강제로 올리지 않음(개발용 eslint에만 쓰임, eslint 쪽 업데이트 후 재확인). 확인: eslint·tsc·빌드 통과, 빌드 HTML 등 50개와 CSS·JS 파일 이름이 업데이트 전과 동일, 홈·계산기·일부 가이드 20개 주소 × 3개 폭 자동 화면 점검 실패 0, 콘크리트 계산기 입력 1건 일치. 미확인: 화면 이미지는 눈으로 보지 않음
- 2026-12-30 점검: sitemap 42개 주소 200, canonical 자기 주소, noindex 없음, robots.txt 전체 허용, http·www → 308, 없는 주소 404, ads.txt 200. `pnpm audit` moderate 2건 그대로(minimatch), eslint·tsc 통과. 12-29에 미확인이던 **배포본 계산기**: 계산기 15개 + 홈을 3개 폭으로 열어 자동 점검 실패 0, 빈칸을 채우고 첫 입력을 바꾸면 결과가 모두 바뀜(외부 접속 차단, AdSense·GA 요청 없음). 이미지는 홈 375·계단 375·콘크리트 1280 3장만 봄. 미확인: 기본 탭 외의 탭·단위 전환, 나머지 이미지, 가이드 화면. 사이트 수정 없음
- 2026-12-30 문서: `npx eslint`·`npx tsc`가 `D:\eslint\...`를 찾다가 실패함(Git Bash·PowerShell 둘 다, exit 1). 코드 오류가 아니라 npx가 실행 스크립트를 부를 때 경로를 잘못 잡는 것으로 추정(언제부터인지는 미확인). `pnpm exec`는 정상이라 docs 4개와 `scripts/verify-ui.mjs` 주석의 명령을 `pnpm exec`로 바꿈
- 2026-12-31 점검: sitemap 42개 주소 200, canonical 자기 주소, noindex 없음, robots.txt 전체 허용, http·www → 308, 없는 주소 404, ads.txt 200. `pnpm audit` moderate 2건 그대로(minimatch), eslint·tsc·빌드 통과. 사이트 수정 없음
- 2026-12-31 어제 미확인이던 **탭·단위 전환·가이드 화면**(로컬 빌드, 외부 접속 차단): 계산기 14개의 유형 탭과 선택 버튼 조합에서 빈 결과·NaN 없음(유형 탭 외 선택은 한 번에 하나씩). 길이 단위를 바꾸고 같은 길이를 넣었을 때 결과가 모두 동일. 단위 변환기 230쌍은 별도 계수로 계산한 값이 화면에 있음(오차 0.1% 이내). 가이드 24개·/guides·개인정보 × 3개 폭 자동 점검 실패 0, 가이드 24개의 375 화면은 첫 부분과 중간 부분만 눈으로 봄. 미확인: 나머지 구간과 500·1280 이미지, 낭비율 슬라이더, 홈 빠른 계산기 탭, 배포본에서의 같은 시험. 결과 수식을 1차 출처와 다시 대조하지는 않음

### 2026-12-24 Bing Pages·Keywords CSV 분석 (재개 후 우선순위)

- 자료: 12-24 내보내기, **합계만 있고 조회 기간 표시 없음** → 11월 말 이후 감소 원인은 판단 불가. 일별 SearchPerformanceOverview와 두 기간 Pages CSV가 여전히 필요
- 전체(35페이지): 노출 17,795, 클릭 204, CTR 1.15%, 평균 순위 5.6
- 페이지별 노출/클릭/CTR/순위: 계단 코드 12,384/103/0.83%/5.6 (노출 70%, 클릭 50%), 강도 등급 1,928/28/1.45%/5.6, single-vs-double 708/23/3.25%/4.6, 모르타르 439/11/2.51%/5.8, 벽돌 m² 413/4/0.97%/5.8, 줄눈 402/4/1.00%/5.2, 손비빔 338/11/3.25%/5.1, 석고 나사 338/3/0.89%/6.3. 가이드 외 11개 페이지는 합계 160/6
- 검색어 1,407개는 노출 2,338로 페이지 합계의 13%뿐 → 검색어 쪽 결론은 참고용
- **올림**: 계단 코드 제목·description 검토(순위가 비슷한 강도 등급보다 CTR 낮음) → 강도 등급의 25b(MPa 뜻을 묻는 검색 많음)
- **낮춤**: 29번("school brickwork" 노출이 11-03과 같은 62 → 이후 새 노출이 거의 없었던 것으로 추정), 30번의 80 lb 포대 가이드(포대 관련 검색어 13개·노출 22·클릭 0)


- 범위: 가이드 25개 빌드 본문, 계산기 15개(단위 변환기는 처음에 FAQ만 보고 나중에 변환 계수 확인, 화면 입력 테스트는 전부 안 함), 홈/레이아웃/메타/개인정보/README를 **읽어서** 검토. 처음 `node`로 실행한 것은 문제로 적은 일부 수치(벽돌 장수, 지붕 면적, 굴착, 멀치, 트럭, 페인트)뿐. 메타 길이·내부 링크 수는 빌드 HTML로 집계. **외부 1차 출처 대조는 이번에 하지 않음** → 아래 "정확한 값"도 **미확정**. 각 항목 작업 때 `docs/verification.md` 순서로 확인.
- 아래에서 **위에 적힌 순서대로** 평일 하루 1개(번호 순 아님). 끝나면 `[x] (날짜)`. 세부는 2–4단계 목록(줄 번호는 옛것이므로 문구 검색)을 함께 볼 것. ★ = 11-24 재감사에서 새로 찾은 문제, ◆ = 11-24 홈 화면 검증에서 새로 찾은 문제.
- 주의: 2–4단계에 남은 항목 중 10월에 고친 것은 이번에 `[x]` 처리했다.

- 검증 절차 문서 `docs/verification.md` 신설 + `AGENTS.md` 연결 (2026-11-24). 원인: lint/tsc/build를 내용 검증처럼 보고, 바꾼 값의 다른 위치(notice·다른 가이드·FAQ)를 확인하지 않음(펜스 10-16, 타일 10-20, 담장 10-22)
- 첫 화면 시험에서 외부 접속을 막지 않아 로컬 홈이 AdSense에 2회 요청됨(GA 기록 가능성 있음, 클릭 없음)

### 1순위: 방문자가 보고 신뢰를 잃을 문제 (2026-11-24 재배열)

- 기준: ① 위험한 안내 ② 입력하면 바로 드러나는 틀린 결과 ③ 같은 화면·사이트 안의 모순 ④ 없는 기능 약속. 방문자가 먼저 보는 화면과 피해가 큰 것부터 **위에서 아래 순서로** 진행(번호는 기존 번호를 그대로 둠).
- 묶음: 2번과 24a번은 같은 커밋에서 해도 됨. 각 작업은 `docs/verification.md` 0–6단계 통과 후 커밋.

**가. 위험하거나 안전에 관한 안내**
- [x] (2026-11-24) 1. ★ **bricks-for-a-wall 가이드 (안전)**: 예시 A가 반장 벽 정원 담장 **높이 1.2 m** — 같은 사이트 single-vs-double 가이드의 상한(375–525 mm)을 크게 넘는다. 1단계 표 "half-brick = garden walls", "full-brick = load-bearing exterior walls"와 FAQ도 같이 수정. 2 m 벽에 2.1 m 문 예시(불가능), 영국식 쌓기 설명, 8/12 mm 줄눈 63/58 → **61/57**, 모르타르 17 L·20% → 17.6 L·21%, "25 kg 1:4 = 150–200장" 근거, 계산기에 없는 기능 약속(벽돌 크기·모르타르), "Do mortar joint" → "Does"
- [x] (2026-11-24) 1a. ◆ **홈 벽돌 계산기(QuickCalc)**: 기본 예시가 **높이 6 ft(1.83 m)** 인데 벽 두께·용도 안내 없음. 장수는 반장 벽(single wythe) 기준이라 독립 담장이면 사이트의 한도(375–525 mm)를 넘는다. 같은 20×6 ft 벽이 홈 851장(US 6.75/ft², 5%) vs 벽돌 계산기 736장(UK 60/m², 10%, 로직을 따로 계산) → 기준 표시 또는 US 옵션(28번과 함께). 미국 예시에 영국 높이표를 그대로 적용하지 말고 미국 근거 확인
- [x] (2026-11-24) 1b. ◆ **홈 계단 계산기**: 층고 152″·300″도 계단참 안내 없이 단수와 "Shortest total run"을 보여 줌(참 길이 제외). 다른 페이지는 151″ 초과 시 참 필요. "1 treads" 표기도 함께. 홈 벽돌 작은 벽(0.5×0.5 ft) 면적 "0 sq ft"도 함께(22번에서 옮김)
- [x] (2026-11-24) 16. ★ **계단 계산기 판정 문구**: 단 높이·깊이·폭·비행 높이만 보고 "✓ IRC compliant" → "Within the limits checked". flush mount 정의(결정 필요)
- [x] (2026-11-24) 3. **지붕 피치 측정 방법** (가이드 + ★FAQ도 같은 오류): 다락에서는 수평자에서 **위로** 서까래 아랫면까지. 지붕 위 방법은 "flat + bubble centred" 자기모순 → 한쪽 끝만 대고 수평 유지. ★처마 12–18″는 수평 돌출이므로 × pitch factor, ★footprint 면적에 처마 포함 안내

**나. 계산 결과가 틀림**
- [x] (2026-11-24) 4. **지붕 계산기 면적** (결정 필요, 아래): 24×40 ft·6:12 한쪽 면이 322로 나오지만 실제 537 sq ft (40% 과소). 결정 전이라도 결과 숨김 권장. "enter span below"는 위치에 맞는 문구로
- [x] (2026-11-24) 5. **굴착 계산기**: "Sloped sides"에 정사각 구덩이(위 4×4, 아래 2×2, 깊이 2)를 넣으면 24.0, 실제 18.67 m³ (**29% 과다**) → "Trench, sloped sides" 라벨 우선. swell 10–15%는 일반 흙·점토에 과소, 슬라이더 최대 30%. over-excavation과 swell을 한 값으로 섞은 것 분리
- [x] (2026-11-24) 2. ★ **펜스 계산기 notice**: "Burial depth = max(height ÷ 3, 2 ft)"라고 쓰지만 실제 계산·FAQ·가이드는 **높이 ÷ 2** (10-16 변경 때 누락). 함께: 가이드 "vinyl can't be cut", 동결선 "must", "industry-standard … professional contractors", 레일 7–8 ft 공백(계산기는 7 ft 초과 → 4), Step 4 동결선 범위(24–48+)와 FAQ(36–48) 불일치, 게이트 폭을 빼지 않아 피킷·레일 과다
- [x] (2026-11-24) 24a. ◆ **ft/m 결과 불일치**: 같은 100 ft 펜스의 피킷이 ft 입력 240개, 30.48 m 입력 241개(화면 확인). 원인은 반올림된 3.28084 → 1/0.3048로. 같은 값을 쓰는 계산기 6개(bags·drywall·fence·flooring·mulch·roof) 전부 확인. 단위 상수 공통화와 함께
- [x] (2026-11-24) 12. **타일/바닥재 계산기 문구**: 박스당 10장 고정 → 입력 추가, 대각선 안내 "10–15% more **on top**" vs FAQ·가이드 "총 15%", FAQ "about 33" → 34 (12 ÷ 0.603² = 33.002라 **계산기·가이드가 모두 34**. 10-12에 불필요로 봤던 판단을 변경), Flooring "per NWFA" (LVP·카펫·타일에 적용, 코드 주석의 출처도 판매·계산기 사이트)

**다. 사이트 안에서 말이 다르거나 없는 것을 약속**
- [x] (2026-11-24) 17. 문구 일괄: ◆홈 "Metric and imperial"(철근 지름 mm만, 바닥재 결과 sq ft, 지붕 span ft, 계단 디딤판 in), 홈 "Every formula explained in a guide"(철근은 이제 있음, 굴착·바닥재 없음), `SearchAction` 삭제, 관련 링크 "Soil volume & cost" **4곳**(fence·mulch·★stair·★roof), "Tiles & grout estimator", how-many-tiles의 "common mistakes" 약속(메타·카드·schema)
- [x] (2026-11-24) 6. **drywall-calculator FAQ + drywall-sheets**: 차고 ⅝″ Type X "IRC 필수"(R302.6), green board, 4×12가 9 ft 벽 높이 커버(틀림), **낭비율 서로 반대**(본문: 공제 안 하면 15% / FAQ: 공제하면 15%), 테이프 1롤/150 sq ft(과다), 4×12 무게·리프트 대여료, notice "USG / Georgia-Pacific standard" 공제 출처 미확인, 나사 "16″ OC" 라벨(천장은 12″)
- [x] (2026-11-24) 10. **bricks-per-m² 가이드**: 맥시 표 33 vs FAQ 34 (33.3), 점보 23 → 22.2. 한 규칙(올림 또는 반올림)으로 통일하고 계산기·다른 가이드와 맞추기
- [x] (2026-11-24) 13. **페인트 2개 가이드 + 계산기**: masonry 6–10 vs 4–6 m²/L, premium 더 넓게 vs 더 좁게, 10 m²/L "conservative"(407 ft²/gal), 계산기에 없는 coverage 입력 약속, 새 석고 FAQ(2회만 곱함 vs mist + 2), "going from light to dark", 중복 FAQ. Exterior 옵션은 실내와 계산 동일
- [x] (2026-11-24) 32. ◆ ICC 상점에서 2027 **IBC**는 예약 문구 없이 판매 중으로 보임(대리 조회, 재확인 필요) → 계단 가이드의 2024 IBC 비교표·"1011" 서술, `content-rules.md` 1번("IBC도 2024 현행, 2027판은 2027-01") 갱신 여부

### 2순위: 내용 정확도 (아는 사람이 보면 틀렸다고 느낄 것)

- [x] (2026-11-25) 7. **curing 가이드**: "loses 50%+" → 최대 약 50%, "Research confirms … 23%"·"20–30%" 출처 없음, 강도 발현표, "hydration nearly stops", 온도표 공백, ACI 308R "specifies". ★손비빔 가이드(Quikrete 5일/7일, 동결 48시간)와 이 가이드(7일, 72시간) 기준 불일치, CTA "bags, and mix ratios"
- [x] (2026-11-26) 8. **strength-grades 가이드**: C15–C20 → C16/20–C20/25, 공기연행, 표 구간 겹침(3500–4000/4000–4500), "foundations 4000–4500"과 IRC R402.2 관계, 28일 설명
- [x] (2026-11-27) 9. **brick-sizes 가이드** (2026-06-16 이후 미검증): 줄눈표 63/58 → 61/57, NF 52 → **49**, King 행이 Queen과 사실상 같음, Imperial은 nominal, ASTM C652(중공)·BS EN 771-1 귀속, ★빠른 참조표 "10 mm 줄눈" 단서와 본문 ⅜″ 불일치, 계산기에 없는 "joint size 설정" 약속. 백링크용 자료 페이지 후보이므로 정확도 우선 → (2026-11-24 줄눈표·NF·Imperial 개수·줄눈 단서·joint size 약속은 수정, 규격 귀속·King·출처는 남음)
- [x] (2026-11-30) 10a. ◆ **모르타르 계산기 낭비율**: 기본 10%. BIA TN10(2009-02)은 일반적으로 순 모르타르량에 **15–25%** 추가("Mortar Waste"). 벽돌은 **최소 5%** → 벽돌 가이드·계산기 낭비율 서술과 함께 정리. TN10 현행 여부 먼저 확인
- [x] (2026-12-01) 11. **lay-tile 가이드**: 평탄도 1/8″는 15″ 이상 타일만, 대형 기준 12″/18″ 혼재 → 15″, back-butter "required", CTA "grout", FAQ "unprofessional and is structurally weak" 단정, 출처 없는 시간·트로웰 수치
- [x] (2026-12-02) 14. **mulch 가이드** (사용자 결정: 병합 + 301): 400 sq ft 3 in + 10% = 4.07 yd³인데 "Order 4", "delivery included"가 표와 모순, 가격($47–81, $30–45)·"most homeowners 2–4 yd³" 출처 없음, 보충 두께 1–2 in vs 0.5–1 in, ★멀치에 "dye-lot". 병합/차별화 결정과 같이
- [x] (2026-12-03) 15. **콘크리트 계산기·포대**: 트럭 "6 m³ (8 yd³)" → 7.85 yd³, 트럭 용량 문구. concrete-bags "bag size 선택"·"post hole" 약속. ★volume 가이드 "most professionals"·"Contractors typically" 전언 정리. cubic-yards title "Converter"(변환기 없음), ★"factor itself is exact"(0.7646은 반올림)
- [x] (2026-12-04) 21. 개인정보처리방침: first-party 쿠키 서술(GA4 `_ga`), "개인 식별 불가" vs 맞춤 광고. Google Fonts·jsDelivr 누락 문제는 10-26·11-03 제거로 **해소**. 연락 수단·동의 배너는 결정 필요
  - 수정: "first-party 쿠키 없음" → 우리 코드는 쿠키를 쓰지 않으며 GA4가 buildcalczone.com에 first-party `_ga`(사용자 구분)·`_ga_<container-id>`(세션 상태), 기본 만료 2년. "anonymized·IP truncated·개인 식별 불가" 삭제 → Google이 쿠키 식별자와 함께 수집, 우리는 집계 보고서만 봄, GA4는 IP를 기록·저장하지 않음(Google 표현). AdSense 문구를 Required content (a)(b)(c)에 맞춤("Third-party vendors, including Google…"), 맞춤 광고 명시. GA Privacy Disclosures Policy 요구에 따라 google.com/policies/privacy/partners/ 링크 추가. Last updated·sitemap 2026-12-04
  - 출처(2026-12-04 열람): support.google.com/analytics/answer/11397207 ([GA4] Cookie usage), answer/2763052(GA4 IP 비기록 문장), answer/7318509(Privacy Disclosures Policy), support.google.com/adsense/answer/1348695(Required content)
  - 검증: eslint·tsc·build 0, /privacy-policy 1280·500·375 캡처 확인, 404 정상. 법률 적합성(GDPR 등)은 미확인
  - 남음(결정 필요): 7·9절 "contact us"에 연락 수단 없음, EEA/UK 동의 배너(CMP). AdSense 쿠키 이름은 나열하지 않음(business.safety.google/adscookies 미열람)

### 3순위: 표기·메타·접근성·코드

- [x] (2026-12-08) 18. title 60자 초과 **14개** — 계산기: excavation 75, concrete 72, roof 66, unit 65, bags 64, fence 64, rebar 63, mortar 61 / 가이드: rise-run 70, cubic-yards 68, bricks-m² 68, volume 65, tiles 62, paint-coverage 61. description: bags 181, brick 176, stair 168, concrete 166, drywall 166, curing 119
  - 12-08 빌드 HTML 재측정: title 초과 13개(cubic-yards는 12-03에 해결), description 160 초과 6개(rebar 167, concrete 166, drywall 166, paint 164, tiles 가이드 162, stair 161). bags·brick·curing은 이미 해결
  - 수정: title 13개 → 47–60자(excavation 56, concrete 59, roof 60, unit 60, fence 54, bags 57, rebar 56, mortar 51, rise-run 47, bricks-m² 59, volume 53, tiles 51, paint-coverage 52), description 6개 → 140–152자. og title/description 같이, tiles 가이드 articleSchema 설명도 같게. 문구는 계산기 실제 기능으로 확인(콘크리트 유형 5개·트럭 8–12 yd³, 페인트 coverage 입력·1–3회, 철근 m/ft·0.006165 d², 석고보드 문·창 공제). concrete 설명의 "exact volume"과 drywall "instantly" 삭제
  - 날짜: 계산기 11개 sitemap, 가이드 5개 dateModified·sitemap 2026-12-08
  - 검증: eslint·tsc·build 0, 빌드 HTML 전 페이지 title ≤60·description ≤160(404 제외, 19번), 옛 문구 소스·빌드 0건, sitemap 42경로 200·404 정상, concrete·tiles·rise-run 1280·500·375 캡처 확인. 3단계(출처)는 수치를 새로 만들지 않아 해당 없음, 검색 노출 효과는 미확인
  - 남음: 콘크리트 계산기 화면 설명 "round piers" vs 유형 이름 "Round column"(사소, 20번 표기 통일 때)
- [x] (2026-12-09) 19. ★ **404 페이지 title 없음**(배포본 확인). 기본 title 추가 + Breadcrumb name이 SEO 제목 전체인 것 수정
  - 수정: `app/not-found.tsx`에 `metadata.title` "Page Not Found | BuildCalc"(Next 16.2.7, robots noindex는 Next가 자동 추가). 가이드 `BreadcrumbList` 3번째 항목 name을 `meta.title`("… | BuildCalc") → 화면 Breadcrumb(`current`)와 같은 문구로, metaMap에 `crumb` 필드 24개 추가
  - 날짜: 화면 문구·수치 변경 없음 → dateModified·sitemap 갱신 안 함(11-04 선례)
  - 검증: 1단계 eslint·tsc·build 0, diff 2개 파일 + history. 2단계 sitemap 42경로 200, /no-such-page·/guides/no-such-guide 404 + title "Page Not Found | BuildCalc" 1개·noindex, 404 1280·375·curing 가이드 1280 이미지 확인(404 페이지의 자동 검사 FAIL은 문서 404 응답 자체). 빌드 HTML 가이드 24개 schema name = 화면 breadcrumb 문구 24/24 일치, "| BuildCalc"가 든 ListItem 0건. 3–5단계 해당 없음(수치·공식·주장 변경 없음). 리치 결과 테스트·검색 표시 효과는 미확인
  - 남음: 화면 Breadcrumb 문구와 H1·title이 페이지마다 다른 것(예: concrete-volume "…(and How Much You Actually Need)")은 그대로 둠
- [x] (2026-12-10) 20. ★ 표기 통일: metre/meter 혼용(US 대상 계산기 "cubic metres", FAQ "square meter"), 215×102 vs 102.5 mm, 18/17.6/17 L, ton/tonne, "on centre". 규칙을 content-rules에 한 줄로 추가
  - 규칙(content-rules 3절에 추가): 철자는 페이지 단위로 하나. 벽돌·모르타르·페인트·철근 계산기와 벽돌·모르타르·페인트 가이드 = metre/litre/centre, 나머지 = meter/liter/center. 예외: URL, 다른 페이지 제목을 그대로 쓴 링크 문구·카드 설명, `keywords`. 1000 kg = "tonne"(t), 2000 lb = "US ton", 맨 "ton" 안 씀. ("litre"만 쓰는 사이트(79곳)라 사이트 전체 한 철자는 고칠 곳이 많고, bricks-per-square-metre·cubic-meters 주소·제목이 이미 각 철자로 검색되고 있어 페이지 단위를 택함)
  - US 쪽: 콘크리트 계산기 "cubic metres"·"Litres" 라벨, 굴착 계산기, 타일 계산기 "square metres", curing 가이드, 철근 가이드 "millimetres"·"foot or metre", 손비빔 "2.8 litres", 펜스 계산기·FAQ·가이드 "on centre", 지붕 계산기 notice "centre of the ridge"·지붕 가이드 "centred", 단위 변환기 'litre' → 'L'(다른 항목처럼 기호)
  - UK 쪽: 벽돌 계산기 FAQ "square meter(s)" 4곳, 철근 계산기 FAQ "per meter", 페인트 coverage 가이드 "square meters" 5곳 → metre. 철근 계산기 Tonnes 결과 단위 "ton" → "t", 변환기 카드 "kg ↔ lbs ↔ ton" → "kg ↔ lb ↔ tonne"
  - 수치: 모르타르 계산기 FAQ "215×65mm … about 18 litres" → "215×102.5×65mm … about 17.6 litres"(가이드 2개와 같게). `MortarCalc.tsx`의 "17 L"은 80 lb 포대 수율에 관한 코드 주석이라 그대로. 102 mm는 US nominal 4 in(101.6)에만 쓰여 맞음 → 변경 없음
  - 날짜: 계산기 9개 sitemap, 가이드 6개 dateModified·sitemap 2026-12-10
  - 검증: 1단계 eslint·tsc·build 0, diff 21개 파일(app 19 + content-rules + history). 2단계 sitemap 42경로 200·없는 경로 404, 바뀐 15개 페이지 1280·500·375 자동 검사 통과, 단위 변환기·철근 375·콘크리트 1280·모르타르 375 이미지 확인(나머지는 자동 검사만). 6단계에서 벽돌 계산기 FAQ 49행 "square meter" 누락을 발견 → 고친 뒤 1단계부터 재실행(eslint·tsc·build 0, 42경로 200, 벽돌·모르타르 재검사). ※ 재검사 중 이전 `next start`가 포트를 잡고 있던 것을 발견해 종료 후 재기동하고 다시 확인. 3단계 원문 대조는 해당 없음(새 수치 없음, 17.6 L은 가이드에 이미 있던 값). 4단계 변환기 Volume 표 L = 0.001 m³·61.024 in³·0.26417 gal(US), Weight 표 tonne/ton(US) 화면 확인, 다른 계산기는 라벨만 바뀌어 로직 변경 없음. 5단계 node: 59.26장/m², 줄눈 17.61 L/m², 0.297 L/장. 6단계 옛 표기 소스·빌드 HTML 0건(남은 "per square meter"·"per meter"는 keywords)
  - 남음: 카드 설명 "Coverage per litre"(석고보드·바닥재 → 페인트 계산기), "Litres & tins"(타일 → 페인트)는 규칙 예외라 그대로. "colour/grey" 등 다른 영·미 철자는 이번 범위 밖, 확인 안 함
- [x] (2026-12-11) 22. CalcShell: 실제 0이 "—"로 보임(석고보드 공제 > 벽, 1단 계단)
  - 수정: `CalcShell.tsx`에서 주 결과·2·3단 결과 모두 `0`·`"0"`을 빈 값으로 보던 것을 삭제 → `""`·`"—"`만 빈 값("Enter your measurements"/"—"). 계산기 15개의 `value:`를 모두 확인 — 잘못된 입력은 각 계산기가 이미 "—"를 넘기고, 0을 빈 값으로 기대하는 곳 없음. 홈 `QuickCalc` 계단의 같은 문제(층고 ≤ 7¾″ → "Shortest total run" "—")도 `risers > 0` 기준으로 → "0 in, with 0 treads". `scripts/verify-ui.mjs`에 step `shot`(단계 뒤 1280 캡처) 추가 — 지금까지 --steps 캡처는 입력 전 화면이었음
  - 날짜: 화면 문구·수치 변경 없음 → dateModified·sitemap 갱신 안 함(12-09 선례)
  - 검증: 1단계 eslint·tsc·build 0, diff 3개 파일 + history. 2단계 sitemap 42경로 200·없는 경로 404, 계산기 15개+홈 1280·500·375 자동 검사 통과(벽돌 500 이미지 확인 — 기본 화면 변화 없음), 0 결과 3개 화면(석고보드·계단·홈) 이미지 확인. 3단계 해당 없음(수치·공식·주장 변경 없음). 4단계 화면 입력: 석고보드 12×10×8 ft 문1 창1 → 15장·436.0·316.0·120.0·5 gal·449·175 ft, 4×4×8 ft 벽만·문 10 → 0장·0.0·0.0·천장 "—"·0·0·0, 빈 값 → "Enter your measurements"/"—". 계단 108 in → 16·6.750·15·165.0 in·193.6 in·31.5°, 7 in → 1·7.000·0 treads, 0·−5 → "Enter…"/"—". 홈 계단 7 → 1·0 in·0 treads, 108 → 14·7.71·130, 빈 값 "—" — node 독립 계산 일치. 6단계 `=== 0 ||`·`=== "0"` 소스 0건
  - 남음: 계단 1단(7 in)에서 Stringer length "0.0 in — buy next standard length up"·Stair angle 32.5°가 그대로 보임(이번 변경 전부터 문자열이라 표시됐음). 1단 계단 안내 문구는 별도 판단
- [x] (2026-12-15) 23. 접근성: 햄버거 aria-expanded·Escape, skip link, aria-current, Breadcrumb aria, lay-tile 단계 heading, 토글·★가이드 필터 aria-pressed, FAQ 질문 h3, ★/guides 카드 제목 heading
  - 수정: `Layout.tsx` 햄버거 `type="button"`·`aria-expanded`·`aria-controls="mobile-menu"`·라벨 Open/Close menu 전환, 열린 동안 Escape → 닫고 햄버거로 포커스 복귀. "Skip to main content" 링크(포커스 때만 보임) → `<main id="main-content" tabIndex={-1}>`. 사이드바·드로어 `<nav aria-label="Calculators and guides">`, 헤더 링크 `<nav aria-label="Main">`, 현재 페이지 링크(로고·Guides·Converter·사이드바 항목) `aria-current="page"`, 장식 아이콘 `aria-hidden`
  - 가이드: `Breadcrumb`(shared.tsx) → `<nav aria-label="Breadcrumb"><ol>`, 구분자 `/` `aria-hidden`, 현재 항목 `aria-current="page"`. 목차 활성 링크 `aria-current="location"`. FAQ 질문 `<p>` → `<h3>` 24개 가이드(목차는 h2만 모으므로 영향 없음). lay-tile 단계 제목 7개 `<h3>`
  - 토글: CalcShell 유형 탭·석고보드 천장·바닥재 패턴·모르타르 단위·멀치 모양·페인트 횟수·계단 마운트 → `type="button"`·`aria-pressed`, 묶음에 `role="group"` + 보이는 라벨과 같은 `aria-label`. /guides 필터도 같게 + 카드 제목 `<p>` → `<h2>`(h1 아래)
  - 스타일: 인라인 스타일 그대로라 화면 변화 없음(breadcrumb 알약은 `inline-block` 추가로 이전 flex 항목과 같은 모양)
  - 날짜: 화면 문구·수치 변경 없음 → dateModified·sitemap 갱신 안 함(12-09 선례)
  - 검증: 1단계 eslint·tsc·build 0, diff 35개 파일 + history. 2단계 sitemap 42경로 200(홈 포함)·없는 경로 404, 홈·/guides·가이드 2개·계산기 7개 1280·500·375 자동 검사 통과, lay-tile 1280·/guides 1280·roof-pitch 가이드 375·석고보드 375 이미지 확인(배치 변화 없음). 헤드리스 Chrome(CDP, 외부 접속 차단) 동작: 375 첫 Tab = skip link(top 12px), Enter → #main-content 포커스, 햄버거 false/Open → 클릭 true/Close·드로어 aria-current "Drywall calculator" → Escape false·드로어 닫힘·포커스 햄버거, "Walls only" 클릭 → aria-pressed 전환, /guides "Tile" 필터 pressed·카드 h2 3개, lay-tile breadcrumb aria-current·h3 12개(단계 7 + FAQ 5). 빌드 HTML: 가이드 24개 모두 Breadcrumb nav, 계산기 7개 aria-pressed·role=group, 소스 `<button>` 12개 모두 type 지정, `<p>{f.question}` 0건. 3–5단계 해당 없음(수치·공식·주장 변경 없음)
  - **미확인**: 실제 스크린리더(NVDA·VoiceOver) 읽기, 목차 aria-current는 속성만 확인(스크롤 위치 전환은 기존 로직). 계산기 FAQ(`CalcFaq` details/summary)는 summary 안에 heading을 넣으면 버튼 역할과 겹쳐 그대로 둠. 드로어 열림 중 포커스 가두기(focus trap)는 안 함
- [x] (2026-12-17) 24. 코드: 레지스트리 통합, `docs/` 2개, README(계산기 13 → 15, 가이드 20 → **24**, "광고 없이", 모르타르 "물 배합")
  - 레지스트리: `app/registry/calculators.ts`(사이드바·홈 타일·sitemap), `app/registry/guides.ts`(/guides 카드·메타·BreadcrumbList·정적 경로·sitemap) 신설. Layout·홈·/guides·[slug]·sitemap에 따로 있던 목록 삭제. 새 페이지 등록 위치 3곳 → 2곳(registry + 홈 `calcIcons` 또는 [slug] `contentMap`), 빠뜨리거나 카테고리·홈 링크가 틀리면 타입 에러
  - **sitemap 날짜는 이제 registry의 `lastModified`에서 고친다**(홈·/guides·개인정보만 `app/sitemap.ts`). 가이드 본문 `dateModified`는 그대로 따로 있으므로 같은 날짜로 맞출 것(작업 시점 24개 모두 일치)
  - 문서: `docs/adding-a-*.md` 등록 절차 교체, 계산기 예시에 openGraph·siteOpenGraph, 가이드 예시 FAQ 질문 h3. `content-rules.md`·`verification.md`·`AGENTS.md`의 파일 위치 갱신
  - README: 석고보드·지붕 계산기 추가, 가이드 목록 24개로 갱신, "광고 없이" 삭제 + AdSense 사용 명시, "물 배합"·근거 없는 "Most used" 삭제
  - 날짜: 화면 문구·수치 변경 없음 → dateModified·lastModified 갱신 안 함, IndexNow 제출 안 함
  - 검증: 1단계 eslint·tsc·build 0. 변경 전후 빌드 HTML 44개(스크립트 중 JSON-LD만 포함, RSC 페이로드·청크 경로 제외) 동일, sitemap 42경로 URL·날짜·우선순위 동일(순서만 바뀜). 2단계 42경로 200, 없는 경로·/guides/constructor 404, 멀치 옛 주소 308, 4개 페이지 자동 검사 통과, 홈·/guides 1280 이미지 확인, 카테고리 필터(Conversion 2·Finishing 2·All) 동작. 일부러 아이콘·콘텐츠 누락과 잘못된 카테고리를 넣어 tsc 에러 확인 후 원복. 3–5단계 해당 없음(수치·공식·주장 변경 없음)

### 4순위: 추가하면 좋은 것

- [x] (2026-12-21, 일부 — 나머지는 25a) 25. ★ **Sources 블록** 공통 컴포넌트: 출처를 확인한 가이드(계단·모르타르·지붕·나사·줄눈·철근·손비빔·single/double) 끝에 1차 출처·판·확인일. 신뢰도와 편집 링크 요청에 쓸 자료
  - 컴포넌트: `shared.tsx`에 `<Sources checked="…">`(h2 "Sources" — 목차에 자동 포함 + "Checked …." + 목록)·`<Source>`(li). 손으로 짜던 5개 가이드(cubic-yards·mulch·concrete-volume·lay-tile·brick-sizes)를 이것으로 교체 — 화면 변화 없음 → 날짜 갱신 안 함. `docs/adding-a-guide.md` 템플릿·규칙에 추가
  - 새로 단 6개(날짜 = history에 기록된 원문 열람일): drywall-screw(10-19: IRC Table R702.3.5·각주 4, R702.3.5.1, Table R702.3.6 각주, UpCodes GSA 무수정본 / ASTM C1002-22는 ASTM 요약), grout(10-20: ANSI A108.02 4.3.8·4.3.8.1·이동 줄눈은 CTEF·Custom TB87 인용, EJ171은 제조사 자료 인용 — 둘 다 "원문 안 읽음" 명시), roof-pitch·roof-degrees(10-21: OSHA 1926.500(b)·501(b)(10)(11)(13), IRC R905 — roof-pitch는 R905.2.2·이중 언더레이 R905.1.1), single/double(10-22: GOV.WALES·ODPM 리플릿(BRE GBG 13·14 원문 안 읽음 명시)·ADA 2013 2C8·Table 5·GPDO 2015 Sch 2 Pt 2 Class A), rebar(10-23: IRC R506.1·R506.3.4·R403.1.3(.5)·Figure R403.1(1)·R301.1.3, ACI 318-19 24.4.3.2·.3은 인용 자료(원문 안 읽음, 현행 318-25), 1.4.8·360R은 ACI FAQ, ASTM A615/A615M-26 Table 1 안 읽음)
  - 날짜: 위 6개 dateModified·registry lastModified 2026-12-21
  - 검증: 1단계 eslint·tsc·build 0, diff 14개 파일(shared + 가이드 11 + registry + adding-a-guide) + history. 변경 전 빌드 HTML과 비교: 교체한 5개는 `<!-- -->` 제외 동일, 새 6개는 Sources 블록·dateModified 외 동일. 2단계 sitemap 42경로 200·없는 경로 404·sitemap lastmod 2026-12-21 6개, 가이드 8개 1280·500·375 자동 검사 통과, rebar 1280·single/double 375·grout 500·roof-degrees 375·lay-tile 1280 하단 이미지 확인. 3단계: 각 항목을 history 기록(10-19~10-23)과 대조 일치. 오늘 다시 연 것: ACI FAQ 226(1.4.8·360R 문구 PASS), gov.wales·gov.uk ADA·legislation.gov.uk GPDO 페이지 200·제목 일치. **미확인**: OSHA·ASTM(403), UpCodes IRC 2024(404) 오늘 재열람 못 함 → 표시 날짜는 당시 열람일. 4·5단계 해당 없음(수치·공식 변경 없음)
  - 남음(범위 밖, 발견): lay-tile 기존 Sources의 "TCNA Handbook, EJ171"에 "원문 안 읽음" 단서 없음(grout와 다름). drywall-screw 본문의 ASTM C954·C1513은 Sources에 없음(IRC R702.3.5.1 문구 경유로 보임, 확인 안 함)
- [x] (2026-12-23, 일부 — 나머지는 25b) 25a. Sources: **모르타르·손비빔** 가이드
  - 추가: 모르타르 6항목, 손비빔 4항목. 원문을 읽지 않은 ASTM C270-26·TMS 602-22는 BIA TN 8·TN 1 경유, ACI PRC-211.1-22는 무료 미리보기만 열람했음을 페이지에 명시
  - 출처(2026-12-23 원문 PDF를 pdftotext로 열람): BIA TN 8·8B(2020-03), TN 1(2018-06), TN 10(2009-02), gobrick.com/media/file/8-tn-8-2020-03.pdf·8b-tn-8b-2020-03.pdf·1-tn1.pdf·10-dimensioning-and-estimating-brick-masonry.pdf / MPA Mortar Data Sheet 02(Issue 6, 2023-10) / Quikrete 1101(2022-10), 1102·1136(2020-11), 1004-50(2025-11), 1125-70(날짜 없음), SDS C1(2023-02). C270-26이 최신인 것과 TMS 402/602-22 현행은 검색 결과로만 확인
  - 함께 수정: 손비빔 FAQ "2.8 to 4.3 litres" → liters(12-10 표기 통일 때 누락)
  - 날짜: 두 가이드 dateModified·lastModified 2026-12-23
  - 검증: 1단계 eslint·tsc·build 0(litres 수정 후 재실행). 2단계 sitemap 42경로 200·없는 경로 404, 두 가이드 1280·500·375 자동 검사 통과, 하단(Sources) 이미지 6장 확인(litres 수정 전 빌드, 수정 후는 자동 검사만). 3단계 모르타르 종류·배합·강도·용도·물·재비빔·한중·낭비율·영국 표, Quikrete 물·수율·양생·SDS 문구 = 원문 일치. **미확인**: ACI PRC-211.1-22 Table A.7.1(소규모 배합표)·Table 5.3.4(물시멘트비) 값과 "slides, not runs" 문구(유료). 4단계 해당 없음(계산기 변경 없음). 5단계 node: 줄눈 17.61·18.20·13.69 L/m², 포대 90/72/60/45, 배합비·pt→L·psi→MPa 일치. 6단계 옛 표기 0건
- [ ] 25b. Sources 나머지: 기록이 구체적인 curing(11-25)·strength(11-26)·bricks-for-a-wall·bricks-m²(11-30 BIA TN 10)·rise-run. **계단 코드**는 사용자의 ICC 원문 전달 후(IRC R318.7, 2024 IBC 1011)
- [ ] 26. ★ **About/Contact + 검토 기준 페이지** (연락 수단 결정 후). 현재 사이트에 운영자·연락처·계산 검증 방법 설명이 없음
- [ ] 27. 관련 가이드 나머지: ★계산기 유입 링크가 적은 flooring·fence(각 2), 가이드는 drywall-screw·single-double·rebar·mulch·fence(각 3). `RelatedGuides`가 없는 가이드 12개 중 관련 글이 있는 것부터(paint-coverage → wall-area, curing ↔ strength, 계단 2개, 벽돌 3개, volume ↔ cubic-yards)
- [ ] 28. 계산기 기능: 벽돌 US 모듈러(6.75/ft²)와 ft² 출력(홈 QuickCalc는 US·5%, 계산기는 UK·10%로 결과가 다름), 철근 #3–#11 선택 + lb, 페인트 갤런·도포율, 모르타르 94 lb, 콘크리트 ft³ 출력, ★포대 계산기 원형(기둥 구멍), ★계단 디딤판·폭의 cm 입력, 굴착 네 면 경사, 펜스 체인링크 레일
- [ ] 29. (2026-12-24 낮춤, 위 CSV 분석 참고) Bing CTR: single-vs-double 내벽 섹션 + title/description ("school brickwork" 9위·클릭 0)
- [ ] 30. 새 가이드 후보(수요 순, 1차 출처 확보 가능한 것): 80 lb 포대 1개 부피(Bing 손비빔 3–5위; 2026-12-24 낮춤, 수요 근거 약함) → Type S vs N → 데크 계단 코드 → 철근 무게표 → 굴착 swell
- [ ] 31. 얇은 가이드 확장: cubic-yards(약 610단어), bricks-m²(680), mulch(2026-12-02 병합 후 1개), paint-coverage(750), roof-degrees(760). 분량보다 검색 의도를 채우는 표·예시 위주
- 낮춤: "FAQ 4개뿐인 가이드에 FAQ 추가"(현재 7개: volume·cubic-yards·grout·strength·tiles·paint·bricks-m²)는 실제 검색어가 확인될 때만. 개수 채우기 목적의 FAQ는 추가하지 않음

### 날짜가 정해진 일

- [ ] 2026-12 초: SEO 점검 (Bing Pages·Keywords CSV 포함)
- [ ] 2027-01 말: ★ 2027 **IRC** 출간 확인 (상점 문구 "available late January 2027") → stair 가이드 "2027 edition has not been released yet", content-rules 1번, "2024 IRC" 표기 전체 재검토

### 사용자 결정 필요

- 지붕 면적(길이 입력 추가 권장 / 결과 삭제), 계단 flush mount 정의, 연락 수단 (멀치 2개는 2026-12-02 병합(308)으로 결정·완료), EEA 동의 배너

### 원문 확인이 필요한 것 (◆ 2026-11-24 검증에서 미확인)

- [ ] 2024 IRC R318.7.5.1(7¾″)·R318.7.5.2(10″)·R318.7.3(151″): codes.iccsafe.org 403, UpCodes에서 IRC 2024를 찾지 못함. 사이트가 여러 곳에서 인용하므로 **사용자가 브라우저로 ICC 원문을 열어 문구를 전달**해 주는 것이 가장 확실함
- [ ] ACI PRC-211.1-22 Table A.7.1·5.3.4: 유료, 미리보기에는 목차만 있음(2026-12-23). 손비빔 가이드의 배합표·물시멘트비가 여기에 의존 → 원문을 볼 수 있으면 대조
- [ ] 2024 IRC Table R402.2(콘크리트 최소 강도·공기연행 각주): ICC 403. 받으면 strength-grades 가이드에 수치 추가 검토
- [x] (2026-11-30) BIA TN10(2009)의 현행 여부: BIA Tech Note INDEX Nov 2026에 "10 [Feb. 2009]"로 현행 표시
- [ ] 실제 휴대폰·다른 브라우저 화면 (375는 Chrome 모바일 모드만 확인)

### 2026-12-03 콘크리트 계산기·포대·volume/cubic-yards 가이드 (15번)
- 콘크리트 계산기: 트럭 "6 m³ 고정"(FAQ "6 m³ (8 yd³)", 실제 7.85 yd³) → NRMCA CIP 31의 트럭 용량 **8–12 yd³**로 범위 표시(예: 43.16 yd³ → "4–6"대, 같으면 한 숫자). notice "Always order 5–10%" → NRMCA 4–10%(CIP 31)·혼합 작업은 더 크게(CIP 8). FAQ 트럭·낭비율·부피 문구 교체. 낭비 기본값 10%는 범위 안이라 유지
- 포대 계산기: 메타 description의 없는 "select bag size"·"exact" 삭제(150자), 설명의 "post hole" → 사각 slab·pad·footing(원형은 notice에 π r² 안내), notice "1 yd³ 넘으면 ready-mix가 더 경제적"(출처 없음) → Quikrete 1101 수율 출처 표시, FAQ "bags vs ready-mix" 기준선 삭제 → 45포대=3,600 lb·트럭 8–12 yd³·공급사 최소량. 계산 로직 변경 없음
- volume 가이드: "most professionals"·"Contractors typically"·5/10/15% 목록(출처 없음) 삭제 → NRMCA CIP 8 원인 목록·1/8″/4″=3% 예시·4–10%·반복 작업/혼합 작업. "최소 주문 1 yd 정도" 삭제 → 공급사별 확인. 포대 수율 Quikrete 1101 표시, 2,800 kg → 2,830 kg, 78포대가 10% 포함임을 명시, 도입·마무리 전언 문구 정리, Sources 추가
- cubic-yards 가이드: 메타 title "Converter" 삭제 → "Cubic Yards to Cubic Meters: Formula & Table | BuildCalc"(56자). "factor itself is exact" → 0.9144³ = 0.764554857984(정확), 0.7646·1.308은 반올림, 10 yd³에서 차이 < 0.001 m³. FAQ "historically… calibrated" → ASTM C94 기준 부피 판매(CIP 8·31). "small load surcharge"·"almost always"·최소 1 yd 삭제. Sources 추가
- 출처(2026-12-03 원문 PDF를 pdftotext로 열람): NRMCA CIP 8 "Discrepancies in Yield"(1979/1991/2000/**2016**, nrmca.org/wp-content/uploads/2021/01/08pr.pdf), CIP 31 "Ordering Ready Mixed Concrete"(2000/2016/**2023**, …/31pr.pdf), QUIKRETE Concrete Mix 1101 데이터시트(Revised October 2022: 40 lb 0.30, 50 lb 0.375, 60 lb 0.45, 80 lb 0.60, 90 lb 0.675 ft³), NIST SP 811 App. B.8/B.9(yard 9.144 E-01 굵은 글씨=exact, yd³ 7.645 549 E-01, ft³ 2.831 685 E-02 — 대리 조회, 앞부분 원문 인용). NRMCA는 content-rules 목록 밖 기관(업계 협회)이라 기관 출처로 사용했음을 기록. ASTM C94 원문은 유료라 NRMCA 서술로만 인용
- 검증: 1단계 eslint·tsc·build 0, diff 8개 파일(계산기 4, 가이드 2, [slug], sitemap) + history. ※ 처음 수정 스크립트를 python으로 돌렸는데 Windows 스토어 스텁이라 **아무것도 적용 안 됨**(git status로 발견) → node로 재적용 후 diff 확인. 2단계 sitemap 42개 200, 없는 경로 404, 4개 페이지 자동 검사 통과, 계산기 1280·포대 375·가이드 1280/375 이미지 확인. 3단계 위 원문과 대조 PASS. 4단계 화면 입력: 5×4×0.15 m → 3.300 m³·4.32 yd³·1대, 20×10×0.15 → 43.16 yd³·4–6대, 100×50 ft×4 in → 67.90 yd³·6–9대, 0·음수 → "—", 원형 기둥 동작, 포대 10×10 ft×4 in → 62/82/123, 3×3 m×10 cm → 59/78/117, 빈 값 "—" — node 독립 계산 일치. 5단계 cubic-yards 표 12칸·5 yd³/5 m³ FAQ·10×10 slab FAQ·1.32 m³→1.73 yd³→78포대·6,240 lb=2,830 kg·원형 0.14 m³·31%/23.5%·3 m³=3.92 node 일치. 6단계 옛 문구 소스·빌드 HTML 0건, 다른 가이드(curing·strength·mix-by-hand·fence)의 ready-mix·포대 서술과 모순 없음
- **미확인**: 실제 정확한 경계값(정확히 24 yd³ → "2–3")은 node로만 확인, 화면 입력 안 함

### 2026-12-02 멀치 가이드 병합 (14번)
- 사용자 결정: 두 가이드 병합. how-to-calculate-mulch 삭제 → `next.config.ts` redirects로 /guides/how-much-mulch-do-i-need에 **308**(Next의 permanent). 가이드 수 25 → 24, sitemap 경로 43 → 42
- 합친 가이드 구성: 공식(324 유래) → 1단계 면적(사각·원·불규칙) → 2단계 깊이(출처 열 포함 표) → 3단계 yd³(1 yd³ 덮는 면적, 면적별 표) → 4단계 포대(1.5/2/3 cu ft) → 5단계 낭비율 → CTA → 관련 가이드(cubic-yards) → FAQ 5개 → Sources
- 삭제(출처 없음): 가격 $47–81·$30–45, "bulk 30–50% 절약", "3 yd³ 이상 배송 포함"(표와 모순), "Most homeowners 2–4 yd³", 3–4 in 잡초 억제·"4 in 넘지 말 것", 보충 1–2 in / 0.5–1 in(불일치) → "기존 깊이를 재고 2–3 in까지만"(Illinois·UNH), 멀치 "dye-lot", 시공 시기 FAQ, "most common mistake", "Every legitimate calculator", 낭비 15–20%
- 고침: 400 sq ft 3 in 예시 "Order 4" → 3.70 × 1.1 = 4.07 yd³ = 110 cu ft = 55포대. 줄기 거리 2–3 in → 약 3 in(UMD·UNH). 10% 낭비율은 rule of thumb으로 표시. CPSC: 최소 압축 깊이 9 in, 25% 이상 압축 → 우드칩 9 in는 처음 12 in, CCA 처리·CCA 여부 모르는 멀치 사용 금지, 보호 낙하 높이는 재료별(Table 2)
- 계산기: notice 깊이 문구(3–4 in 삭제, extension·CPSC, 약 3 in, 10% rule of thumb), FAQ 깊이·1,000 sq ft("order 7 or 11" → rule of thumb 표시)·bag vs bulk(가격 삭제 → 포대가 × 13.5와 bulk 단가 비교), 관련 가이드 링크 1개로. 계산 로직 변경 없음
- 메타 title "How Much Mulch Do I Need? Cubic Yards & Bags | BuildCalc"(56자), description 136자, 카드 desc, 키워드에 "how to calculate mulch" 추가. dateModified·sitemap 2026-12-02(가이드·mulch-calculator·/guides)
- 출처(2026-12-02 열람): CPSC Public Playground Safety Handbook Pub. 325(2010-11, 2015-12-29 CPSC 서한에 "most recent version"), 2.4.2.2·Table 2(pdftotext — Table 2의 모래·우드 멀치 낙하 높이 숫자는 추출 안 됨 → 사이트에 쓰지 않음). Illinois Extension "mulch volcanoes"(2020-08-26), UNH Extension "How to Mulch Trees and Shrubs"(2018-05-11), UMD Extension "Mulching Trees and Shrubs"(날짜 표기 없음). 대학 extension은 content-rules 목록에 없는 기관이라 기관 출처로 사용했음을 기록
- 검증: 1단계 eslint·tsc·build 0(sitemap /guides 날짜 수정 후 재실행 0), diff 8개 파일(가이드 수정·삭제, [slug], guides 카드, sitemap, 계산기 2, next.config) + history. 2단계 sitemap 42개 경로 200, 없는 경로 404, 옛 URL 308 → 새 URL, 3개 페이지(가이드·계산기·/guides) 자동 검사 통과, 가이드 1280·375·계산기 1280 이미지 확인(/guides·500은 자동 검사만). 3단계 위 원문과 문구 대조 PASS. 4단계 화면 입력: 20×20 ft·3 in → 4.07 yd³·55포대·110 cu ft, 6.096×6.096 m 같은 값, 3 cu ft → 37포대 — node 독립 계산 일치(빈 값·음수는 미확인, 로직 변경 없음). 5단계 면적표 10칸·포대 수·덮는 면적·원 113·400 sq ft 예시·1,000 sq ft FAQ node 재계산 일치. 6단계 옛 문구 소스·빌드 HTML 0건(남은 15–20%·3–4 in는 타일·펜스·페인트의 다른 내용), how-to-calculate-mulch 링크 0건
- **미확인**: 2010판 CPSC 핸드북보다 새 판 여부는 CPSC 서한(2015)까지만 확인

### 2026-12-01 lay-tile 가이드 (11번)
- 평탄도: "1/8″ in 10 ft per ANSI A108" 일괄 적용 → 한 변이라도 15″ 이상인 타일만 1/8″ in 10 ft·1/16″ in 24″(고점 기준). 작은 타일은 "더 느슨한 한도, 접착제 제조사 안내 확인"으로(1/4″ in 10 ft는 2차 자료만 있어 수치 안 씀). "thinset로 낮은 곳 채우지 말 것"(Custom TDS)
- 목재 하지: "합판 직접 시공 not recommended" 삭제(Custom·MAPEI TDS는 외장 합판을 실내 건조 구역 하지로 허용) → Custom 합판 처짐 L/360, 접착제 제조사가 허용한 하지 사용
- back-butter "required(12″+)" → ANSI A108.5 접착 면적 80%(외부·샤워 95%), 모서리 지지, 타일 들어 확인. 큰 타일·깊은 뒷면 패턴·자연석은 큰 노치나 back-buttering이 필요할 수 있음(Custom). 대형 기준 12″/18″ 혼재 문구 전부 삭제
- 출처 없는 수치 삭제: 트로웰 크기표(FAQ), 3–4 sq ft 구획, 오픈타임 20–30분, 스페이서 20–30분, 줄눈 48시간(대형·석재), 그라우트 20–30분 후 청소, 실링 48–72시간, sanded/unsanded 1/8″ 경계·대리석 긁힘(10-20 백로그 포함, Polyblend 페이지 404라 포대 표기 확인으로 변경), "peanut butter", "slight twist" → Custom 문구(paste-like, 리지 수직으로 앞뒤로)
- 남긴 수치(출처 표기): slake 5–10분(Custom SureBond·PremiumPlus), 줄눈 전 24시간 지침(Custom)·16–24시간(MAPEI), 줄눈 깊이 2/3 확보(MAPEI, ANSI A108.10)
- FAQ: 중앙 시작 "unprofessional and structurally weak" 삭제 → dry layout으로 결정. 실링 FAQ는 타일·실러 제조사 지침으로. 레이아웃 "반 장 이상"은 rule of thumb 표시
- CTA "tile count, grout, and waste" → 계산기에 grout 양 없음 → "tile count with waste". Sources 블록 추가
- 출처(2026-12-01 열람): Custom Building Products TDS-195 SureBond Unsanded·TDS-193 PremiumPlus(2024-05-14, pdftotext), MAPEI Ceramic Tile Mortar(Edition 2018-07-17, buildsite.com PDF), Ceramic Tile Education Foundation 글 2개(A108.02 4.1.4.3.1 인용 2020 갱신, A108.5 3.3.2 2017판 인용 2024 갱신)
- **미확인**: ANSI A108.02·A108.5 원문(유료)과 현행판 조항 번호(2차 자료에 2023판 4.2.1/4.2.2 언급), 15″ 미만 타일 평탄도(1/4″ in 10 ft·1/16″ in 1 ft는 업계지·협회 슬라이드만), MAPEI 2018판 TDS가 현행인지(mapei.com 403), Custom 그라우트 TDS(404)
- 검증: 1단계 eslint·tsc·build 0, diff 2개 파일(가이드·sitemap) + history. 2단계 sitemap 44개 경로 200·없는 경로 404, 자동 검사(1280/500/375) 통과, 1280 이미지 확인, 375는 축소 이미지만 봄. 3단계 위 출처와 문구 대조(원문 열람분 PASS, ANSI 원문은 미확인). 4·5단계 해당 없음(계산기·계산 예시 변경 없음). 6단계 옛 문구 13개 소스·빌드 HTML 0건(48–72는 curing 가이드의 다른 내용), 타일 관련 다른 가이드·계산기에 반대 서술 없음. dateModified·sitemap 2026-12-01

### 2026-11-30 모르타르 계산기 낭비율 (10a번)
- 출처(2026-11-30 원문 PDF, pdftotext): BIA TN 10 "Dimensioning and Estimating Brick Masonry"(Feb. 2009) — "Mortar Waste … as a general rule, add 15 to 25 percent to the net mortar quantities", "Brick Breakage and Waste … at least 5 percent is added to the net brick quantities". Table 4 모르타르량은 "not including waste". 현행 여부: BIA "Tech Note INDEX Nov 2026"에 `10 [Feb. 2009]`(괄호 = 현행판 발행일), 기술노트 목록에 "Update In Progress" 표시 없음
- 모르타르 계산기: 낭비 기본값 10% → **15%**(TN 10 하한), notice에 "BIA TN 10 adds 15–25% to the net mortar quantity" 추가, FAQ 1번 같은 내용. 슬라이더 0–30% 그대로
- brick-mortar-mix-ratio 가이드: 본문·FAQ의 "waste allowance/margin"에 TN 10 15–25% 추가
- how-many-bricks-per-square-metre 가이드: 출처 없던 "Recommended waste" 표·FAQ → BIA 최소 5% + 표는 rule of thumb으로 표시(bricks-for-a-wall과 같은 방식). 벽돌 계산기(기본 10%, FAQ에 BIA 5%)·bricks-for-a-wall·brick-sizes는 이미 TN 10 기준이라 변경 없음
- dateModified 2개, sitemap 3개(mortar-calculator, 두 가이드) 2026-11-30
- 검증: 1단계 eslint·tsc·build 0, diff 5개 파일 의도대로. 2단계 sitemap 경로 전부 200·없는 경로 404, 3개 페이지 자동 검사(1280/500/375) 통과, 모르타르 375(입력 후)·벽돌/m² 1280 이미지 확인, 나머지 이미지는 자동 검사만. 3단계 TN 10 원문 문구와 대조 PASS. 4단계 화면 입력: 10×1 m 벽돌 Type N → 202.6 L·20포대·시멘트 2·모래 316 kg·석회 0.033, Type S → 시멘트 3·석회 0.022, 107.64 m² → 2180.4 L·208포대 — `node` 독립 계산(17.615 L/m² × 1.15, ÷ 10.5)과 일치. ft 단위·빈 값·음수는 이번에 미확인(로직 변경 없음). 6단계 빌드 HTML·소스 옛 문구 0건
- 남은 것: 포대 수는 Quikrete 커버리지(현장 손실 포함)로 맞춘 10.5 L/포대에 낭비율을 또 곱함 → 포대 수는 보수적(이중 계산 가능성). 28번(모르타르 94 lb 등) 때 포대 모델 재검토. 계산기 FAQ "about 18 litres" vs 가이드 17.6 L는 20번(표기 통일)

### 2026-11-27 brick-sizes 가이드 (9번)
- 미국 표를 BIA TN 10(2009-02) Table 1·2·4 원문으로 교체: Modular 7½–7⅝ × 3½–3⅝ × 2¼ in, nominal 8 × 4 × 2⅔ in(높이 68 mm, 67 → 68), 72.7/m². "Jumbo Modular"(BIA에 없는 이름) → Engineer Modular(nominal 3⅕ in, 60.5). Standard 203 × 95 → 89–92 mm·70.5. Queen 59.2, **King 9⅝–9¾ in 길이·49.0**(Queen과 같던 행 수정). 제조사마다 이름·치수가 다르다는 BIA 문구, 규격 범위 표시
- ASTM 귀속: 크기는 BIA 업계 명칭, 허용오차는 C216(facing)·C652(hollow) (TN 10 문구 그대로). BS EN 771-1은 크기를 정하지 않고 허용오차 시험·신고 방식(T2 ±4/±3/±2 mm, Wienerberger UK 03/23 rev 2)
- 독일 DF 64·NF 48·2DF 32는 DIN 4172 8분 격자(125 mm, 1 cm 줄눈 기준)로 재계산(기존 NF 49·DF 65는 10 mm 단순 계산). 출처: 독일 벽돌산업협회(Bundesverband der Deutschen Ziegelindustrie) Architekten-Ordner 2017, Lücking 2024 데이터시트(NF 48·2DF 32). 네덜란드: "WDF (Waalformat)" 혼동 → WF 210×100×50(~76)·WDF 210×100×65(~61), 줄눈은 출처가 없어 10 mm **가정**으로 표시
- 호주: PGH Bricks FAQ(230 × 110 × 76 mm "Australian Standard", 모두 따르지는 않음) → AS/NZS 4455 귀속 삭제, 출처 없는 Modular 290×90×90 행 삭제
- **삭제**(현행 원문 못 찾음): 영국 Imperial 행·1969 FAQ, 남아공(SANS 227) 절, 인도 절(IS 1077:1992 원문은 확인했으나 2025년 6차 개정판(2025-08-26 관보)이 현행이고 원문 미확인), 프랑스 행, "Why do sizes vary" FAQ, "Most countries assume 10 mm", "15 mm blockwork" 예. 낭비율은 BIA "at least 5%"로. 끝에 Sources 목록(확인일) 추가
- 함께 수정: bricks-for-a-wall 가이드 국가별 표(DF 65 → 64, 남아공·인도 행 삭제), meta description, 가이드 목록 카드, sitemap 날짜 2개
- 출처(2026-11-27 원문 열람, PDF는 pdftotext): BIA TN 10(gobrick.com), Wienerberger UK Dimensions and Tolerances 03/23 rev 2 + "Does brick size matter" 글, backstein.com Architekten-Ordner Kap. 1(2017), Lücking Kleinformate 2024, pghbricks.com.au FAQ
- **미확인**: BIA TN 10이 현행인지(NBS 목록에는 Current, BIA 2026 TN 목록 미열람), DIN 4172 현행 여부(2017 자료 기준), AS/NZS 4455 원문, IS 1077:2025 치수, SANS 227, Wienerberger DE 기술자료(404). 네덜란드 줄눈 두께
- 남은 것(범위 밖): how-many-bricks-per-square-metre의 "maxi … commonly used in South Africa"·팔레트 500장 출처 없음, brick-mortar-mix-ratio의 maxi/jumbo 예
- 검증: eslint·tsc·build 0. sitemap 43개 중 42개 경로 200(홈은 검사 루프에서 빠짐, 이번 변경과 무관)·없는 경로 404. 3개 페이지 자동 검사(1280/500/375) 통과, brick-sizes 1280 전체·375 일부(미국·호주·독일 표) 이미지 확인, 나머지는 자동 검사만. m²당 개수 전부 `node` 재계산(UK 59.26/61.43/57.21, AU 48.45, DE 64/48/32, NL 75.76/60.61, BIA 100 sq ft ↔ 10 m² 환산 일치). 빌드 HTML 옛 문구 0건, `</strong>[A-Za-z0-9]` 0건. 계산기 변경 없음(4단계 해당 없음). 실제 휴대폰 미확인

### 2026-11-26 strength-grades 가이드 (8번)
- 미국 강도표를 NRMCA 원문 기준으로 교체: CIP 35(2500 psi 주거 ~ 4000+ 상업, 28일, 4×8/6×12 실린더, ASTM C39, 3·7일 시험은 불합격 근거 아님), CIP 2(외부 슬래브: 습윤·동결·제빙염 4000 psi, 그 외 3500 psi, 공기연행 약 6%, "ACI 332와 일치"). 구간이 겹치던 표와 출처 없는 "기초 4000–4500"·"5000+" 삭제. 기초·구조는 채택된 코드(IRC R402.2, 주별 개정)와 설계자가 정한다고 안내(수치 없이)
- 동결융해 섹션 신설: 공기연행이 핵심(CIP 2 원인 1번). 드라이브웨이 FAQ도 CIP 2로
- C-등급: EN 1992-1-1:2004 Table 3.1·3.1.2 원문 확인(C12/15부터, characteristic 5%, 28일). 출처 없는 "typical use" 열 삭제, 실린더·큐브 MPa·psi 표로. "C15–C20" → 2500–3000 psi는 C16/20–C20/25 사이(실린더 기준, 근사). C15 등급 없음 명시
- 28일: "large majority"·"industry-standard" 삭제 → CIP 35 + EC2 3.1.2(28일 후에도 강도 증가, 시멘트·온도·양생에 따라 다름). curing 가이드 링크·RelatedGuides 추가(27번 일부)
- 출처(2026-11-26 원문 PDF 열람): NRMCA CIP 2(2014)·CIP 35(2014), EN 1992-1-1:2004 공개본(phd.eng.br 사본, Table 3.1·3.1.2)
- **미확인**: 2024 IRC Table R402.2 원문(ICC 403, UpCodes 404) → 본문에 수치 없이 조항 이름만. 검색 결과상 미네소타 등 주 개정이 있음. EN 206 현행판(+A2:2021 여부), BS 8500 지정 콘크리트(GEN/RC/PAV) 표는 찾지 못해 쓰지 않음. EN 1992-1-1:2023(2세대) 표가 같은지 미확인
- 검증: eslint·tsc·build 0, sitemap 43개 경로 200·없는 경로 404, 자동 검사(1280/500/375) 통과, 1280·500·375 이미지 확인(1차 1280에서 "(f′c)in"이 붙어 보여 `{" "}` 추가 후 1단계부터 재실행. 2차 때 이전 서버가 포트를 잡고 있어 종료 후 새 빌드로 재검사), psi/MPa 환산 `node` 재계산, 옛 문구 0건, `</strong>[A-Za-z0-9]` 0건. 계산기 변경 없음(4단계 해당 없음). 실제 휴대폰 미확인

### 2026-11-25 curing 가이드 (7번)
- 강도 발현표를 ACI 306R-16 Table 8.8(Type I, 70/50°F)과 Quikrete 1101·1007 데이터시트(7일 63%/70%)로 교체. 온도표 공백 제거, 출처 없는 23%·20–30%·10–14일·"ACI 308R specifies"·90일 105–110% 삭제. 보행·차량 시기는 관행으로 표시. 양생 기간은 NRMCA 3–7일 + Quikrete 5/7일(손비빔 가이드와 통일), 동결은 500 psi(50°F에서 48시간 이내) + ACI Table 7.2 노출·무하중 3일/2일. CTA, meta·카드·schema description, 손비빔 가이드 링크 문구("build" 약속 삭제)
- 목록의 "최대 약 50%"는 따르지 않음: NRMCA CIP 27 원문이 동결 시 "more than 50%". CIP 11의 "as much as 50 percent"는 건조한 환경 이야기
- 출처(2026-11-25 원문 PDF 열람): ACI 306R-16 공식 발췌본, NRMCA CIP 11(2017)·12(2014)·27(2014)·35(2014), Quikrete 1101(2022-10)·1007, cement.org curing
- **미확인**: ACI 318/301/308 현행판 7일 조항, ACI PRC-330-21 5.12 교통 개방(유료) → 본문에 쓰지 않음. 306R-16은 ACI 2026 Collection 수록을 검색 결과로만 확인. Table 5.1은 발췌본에 없어 55°F는 NRMCA CIP 27 기준으로 표기
- 검증: eslint·tsc·build 0, sitemap 43개 경로 200·없는 경로 404, 3개 페이지 자동 검사(1280/500/375) 통과, curing 3폭·목록 1280/375·손비빔 375 이미지 확인(손비빔 1280/500과 목록 500은 자동 검사만), 옛 문구 0건. 실제 휴대폰 미확인

### 2026-11-24 1순위 작업 기록
- **1·1a·1b** 벽돌 가이드 예시 A를 0.9 m 한 장 벽(681장), 예시 문·벽 치수를 2.4 m로, 높이 한도 안내, 줄눈 61/57, 모르타르 17.6·45 L, 낭비율은 BIA TN10 최소 5% + 관행 표기. 벽돌 계산기에 US 모듈러(6.75/ft²) 탭, 구조 안전 안내. 홈 벽돌 20×8 ft·10%(계산기와 같은 1,188장)·안내문, 작은 면적 표시, 151″ 초과 계단참 안내, "1 tread". 출처: gov.wales 높이표(2026-11-24 열람), BIA TN10(2009). 검증: 코드 0, 43경로, 화면 입력 17회·재계산 일치. 이미지로 본 것: 벽돌 가이드 1280·375, 벽돌 계산기 375. 미확인: IRC R318.7.3 원문, TN10 현행 여부
- **푸시 전 본문 통독** 바뀐 계산기 13개·가이드 11개의 렌더된 본문을 읽고 (석고보드 가이드와 홈은 이미지로) 이미지를 추가로 열어 봄. 추가 수정: 벽돌 크기 가이드 NF 49·줄눈 61/57·Imperial 49·미국 줄눈 단서·joint size 약속 삭제 (9번의 일부), 페인트 meta, 펜스 간격 공식은 구간 단위로, 굵은 글씨 뒤 공백 6곳(엔티티가 든 여러 줄 JSX 텍스트에서 앞 공백이 빠짐). 멀치·바닥재 m 입력을 화면에서 확인. 굵은 글씨 뒤 공백을 쓰면 빌드 후 HTML에서 `</strong>[A-Za-z0-9]` 검색할 것. 남은 것: 팽창률 슬라이더 끝 라벨, 게이트 폭 합이 길이보다 클 때 안내 없음, 바닥재 대각선(12–15%)과 타일(15–20%)의 관행 수치 차이, 멀치 가격 출처, 이미지는 페이지마다 한두 폭만 열람
- **표 배경·휴대폰 표 잘림** 표 본문 흰 배경(globals.css), 테두리 없던 표 25개를 GuideTable로 통일, 좁은 화면에서 가로 스크롤. 검증 스크립트가 innerWidth와 비교해 휴대폰 넘침을 못 잡던 결함 수정(요청한 폭과 비교, 잘린 표 검사 추가) → 375/500에서 7개 페이지가 걸려 모두 해결, 단위 변환기는 숨김 글자가 폭을 넓히던 것 수정. 이전의 '넘침 없음' 휴대폰 판정은 이 결함 때문에 믿을 수 없었음. 실제 휴대폰 스와이프는 미확인

### 2026-11-24 1순위 작업 기록
- **16·3·4·5·2·24a·12·17·6·10·13·32** 계단 판정 문구를 "Within the limits checked"로, 판정 제외 항목 명시, 따로 놀던 중복 탭 제거(flush mount 정의는 결정 대기). 지붕: 측정 방향 정정(다락은 위로), 처마 × pitch factor, 길이 입력 추가해 24×40 ft·6:12 한쪽 536.7·양쪽 1,073.3 sq ft (사용자 결정 전 권장안 적용). 굴착: 네 면 경사 탭(4×4→2×2, 깊이 2 = 18.67 m³), 과굴착 10%·팽창 25%(관행, 조절 가능) 분리, OSHA 1926.652 안내. 펜스: 매립 = 높이 ÷ 2, 게이트 폭 입력, 관행·동결선 표기. 단위 1/0.3048 (6개). 타일 박스당 장수 입력, 바닥재 NWFA 삭제. 홈 문구·SearchAction·관련 링크. 석고보드 FAQ·낭비율·테이프. 벽돌 m²당 34·23 올림. 페인트: 도포율 입력, 제조사 예시(Benjamin Moore 공식 페이지, Dulux Trade 공식 페이지), 외벽 기본 7. 계단 가이드·content-rules: 2027 IRC 2027-01 말, 2027 IBC 판매 중(ICC 상점). 추가로 찾아 고친 것: CalcShell 결과 중복 표시(굴착·Chain Link), "Example:" 뒤 공백, 빈 펜스 레일 수. 미확인: 토질별 팽창률(CAT 시간 초과, 해병대 PDF 403), USG 테이프·컴파운드 수치, 차고 R302.6 원문, 2024 IRC 원문, 2027 IBC 내용. 검증 방식: 묶어서 1–6단계 실행(작업마다 따로 하지 않음), 바뀐 페이지 본문 전체를 처음부터 끝까지 다시 읽지는 않음

### 2026-11-24 홈 화면 검증 결과 (verification.md 첫 실행, 수정 없음)

결론: **실패 (FAIL 8, 미확인 5)**. FAIL = 예시 높이(1a), 홈과 계산기 장수 차이(1a), 계단참(1b), "Every formula"(17), "Metric and imperial"(17), SearchAction(17), 0 sq ft·"1 treads"(22·1b), 연결된 지붕 가이드·계산기의 기존 오류(3·4번, 다시 대조 안 함). 미확인 = 위 목록 + 다른 가이드 전체 재독(6단계 3번) 안 함

| 단계(당시 번호) | 판정 | 근거 |
|---|---|---|
| 0 범위 | PASS | 홈의 지붕 카드와 홈 주장 7묶음 |
| 1 코드 | PASS | eslint·tsc·build 0 |
| 2 화면 | PASS, 일부 미확인 | 43개 경로 200, 없는 경로 404, 1280·500·375 이미지 확인, 가로 넘침 0 |
| 3 계산기 | FAIL | QuickCalc 32회 입력, 정상·경계값 17개는 별도 계산과 일치, 1b·22 발견 |
| 4 내용 | FAIL, 일부 미확인 | 0.60 ft³ = Quikrete 1101 데이터시트(2022-10), 675장/100 ft²·최소 5% = BIA TN10(2009-02) |
| 5 재계산 | FAIL | 산술 일치, 예시 높이(1a) |
| 6 일관성 | FAIL | 1a, 17, 3·4번 |
| 7 배포 | PASS | 실제 사이트에 카드, 링크 3개 200, sitemap 날짜 일치 |

절차 보완: 내용(3) → 계산기 동작(4) 순서로 교체, 단계 동시 실행 금지, 원문이 막힐 때 경로, `scripts/verify-ui.mjs` 추가. 1–4단계 일부를 동시에 실행한 점은 절차 위반

### 이번에 문제없다고 확인한 것

- (정정 2026-11-24) 처음 이 줄을 쓸 때는 대부분 실행하지 않고 "재계산 일치"로 적었음. 이후 같은 날 `node`로 실행해 **산술만** 일치 확인(원문 대조 아님): 계단 rise-run 예시(사판·각도), 지붕 각도·factor 표, ACI 0.0018 표, 나사 장당 수, 포대 수, 석고보드 예시 표, 줄눈별 타일 감소율, single/double 모르타르 0.018/0.045 m³
- 빌드 HTML: 깨진 내부 페이지 링크 0(본문 `<main>` 기준 스크립트), h1 페이지당 1개

---

## 완료

### 1단계: 틀린 숫자 수정 (2026-10-08)

- `52918ee` 계산기 수치 오류 일괄 수정
  - 올림 오차: `components/calcMath.ts`의 `ceilCount`
  - 음수 입력 차단
  - 펜스: 단위 / 콘크리트 / FAQ
  - 계단: cm 변환 / 각도 / 151″ 판정
  - 단위 변환기: 정확한 계수
  - 멀치: CPSC 9in
  - 모르타르: 설명 / 밀도
  - 철근 안내, 굴착, 페인트 안내문, QuickCalc 라벨
- `0a8dd5a` 가이드 수치 오류 수정
  - 벽돌 모르타르 공식, 시멘트 포대 수, 석고보드 예시 표, 콘크리트 1.36 yd³
  - 멀치, `&apos;` 노출, 카테고리 뱃지

### 판단 메모: 모르타르 포대 수 (에이전트 지적을 따르지 않음)

- 감사 에이전트는 "80 lb 포대 = 10.5 L는 물리적으로 불가능하니 17 L로 바꾸라"고 했다.
- 따르지 않은 이유:
  - 계산기는 **줄눈의 기하학적 부피**만 계산한다.
  - 실제 현장에서는 frog 채우기, 버터링, 떨어지는 양 때문에 약 1.6~1.7배를 쓴다.
  - 제조사 안내도 포대당 표준 벽돌 35~40장이다.
- 결론: 포대 수(10.5 L 기준)는 실사용과 맞으므로 유지하고, 설명만 "실사용 기준"으로 고쳤다.
- 17 L로 바꾸면 약 40% 부족하게 구매하게 된다.

---

## 2단계: 가이드·FAQ 사실 오류 수정 (결정 불필요, 바로 진행 가능)

### 계단 / 지붕

- `guides/content/stair-building-code-requirements.tsx` (2026-10-07에 보강한 가이드인데 놓친 부분)
  - [x] (2026-10-13) 오픈 라이저 면제 조건 (본문 ~236행, FAQ ~45행)
    - 현재: "전체 높이 30″ 이하이면 제한 없음"
    - 정확: R311.7.5.1은 "바닥/지면에서 30″ 이하에 위치한 틈"을 면제한다. 나선 계단도 면제.
  - [x] (2026-10-13) 나선 계단 표 (~401행): 2021 R311.7.10.1 보행선 정의(반지름 24½″ 상한) 반영
  - [x] (2026-10-13) 조명 (~373–379행): 외부 계단은 R303.8. 실내에서 스위치로 켤 수 있어야 함.
- `how-to-calculate-stair-rise-and-run.tsx`
  - [x] (2026-10-14) 사판 예시 (~239–244, ~355–356행)
    - √(108²+165²)=197.2″로 되어 있다.
    - 계산기(standard)와 본문 메모(전체 높이 − 단 하나)는 √(101.25²+165²)=193.6″이다.
  - [x] (2026-10-14) FAQ (~18행): 154″ run(15단 기준)이 본문의 16단 예시와 불일치
  - [x] (2026-10-14) Blondel/DCA 6 인용 (~260–263행)
    - Blondel은 2R+T≈24–25″이다.
    - R+T=17–18″은 목수들의 경험칙이다.
  - [x] (2026-10-14) "Never round down — IRC 최대를 넘는다" (~182–183행)
    - 내림 시 목표 단높이를 넘을 뿐, 코드 위반은 아닐 수 있다.
    - 예: 108÷7 → 15단 × 7.2″는 합법.
  - [x] (2026-10-14) "leading cause of stair falls" (~23행): 근거 없음, 완화
- 지붕 안전 기준 (여러 곳이 서로 모순되고 OSHA와도 다름)
  - 해당 위치:
    - `roof-pitch-calculator/RoofPitchCalc.tsx` 안내문(~217행), `pitchCategory`(~18–25행)
    - `how-to-calculate-roof-pitch.tsx` ~36, ~146행
    - `roof-pitch-to-degrees-conversion.tsx` ~256행
    - `roof-pitch-calculator/page.tsx` FAQ ~41, ~46행
    - 6:12 "장비 없이 걸어도 안전" FAQ 3곳
  - 정확:
    - OSHA 1926.500(b): 4:12 초과가 "steep roof".
    - 1926.501(b)(11), (13): 6 ft 이상 높이에서 추락 방지 장치 필요. 주거 공사는 경사와 무관하다.
    - 12:12 기준은 없다.
- 지붕재 최소 경사 (IRC R905와 다름)
  - 해당 위치:
    - RoofPitchCalc 안내문, `pitchCategory`
    - `how-to-calculate-roof-pitch.tsx` ~131–134행 (3:12~4:12 공백)
    - `roof-pitch-to-degrees-conversion.tsx` ~240–245, ~256, ~262행
  - 정확한 값:
    - 아스팔트 슁글 2:12 (2:12~4:12는 이중 언더레이)
    - 점토/콘크리트 타일 2½:12
    - 금속 슁글 3:12
    - 슬레이트 4:12
    - 목재 슁글/셰이크 3:12
    - 금속 패널: standing seam ¼:12, 실런트 겹침 ½:12
    - 개질 아스팔트 / built-up / single-ply ¼:12
  - "2:12 미만 = 멤브레인만"은 틀렸다 (standing seam 금속은 가능).
- [ ] `how-to-calculate-roof-pitch.tsx` ~169–171행: 다락에서 측정 방향
  - 수평자를 서까래 아래면에 대고 12″ 지점에서 **위로** 측정해야 한다.
  - ~188행 "level flat on the roof, bubble centred"는 자기모순.
- [x] (2026-10-21) `roof-pitch-to-degrees-conversion.tsx` ~23행: "approximately … This is exact" 모순
- [x] (2026-10-21) `RoofPitchCalc.tsx` `pitchCategory`: 분류 전에 x:12를 소수 2자리로 반올림
  - 18.43° 입력 시 3.9989로 "Low slope"가 뜬다.
- [x] (2026-10-21) `RoofPitchCalc.tsx` 안내문 / `pitchCategory`: 위 안전·지붕재 기준에 맞춰 문구 수정

### 콘크리트 / 철근

- [x] (2026-10-23) `what-size-rebar-do-i-need.tsx` ~18행(FAQ), ~196–199행: 수축·온도 철근 최대 간격
  - 현재: "3h 또는 450 mm"
  - 정확: **5h와 18 in(457 mm) 중 작은 값** (ACI 318-19 §24.4.3.3). 3h는 1방향 슬래브 주철근 기준이다.
  - 일반 slab-on-ground는 ACI 360 소관이라는 점도 언급.
  - ~105행: "#번호 = 1/8인치 단위 지름"은 #3–#8에만 해당
  - ~23행: 철근은 균열을 막는 게 아니라 균열 폭을 제어한다
- [x] (2026-11-25) `concrete-curing-time-guide.tsx`
  - ~33, ~210행: 조기 동결 시 "50% 이상 손실" → "**최대** 약 50%" (ACI 306: 500 psi까지 보호)
  - ~316–317행 CTA: 콘크리트 계산기에 없는 "bags, mix ratios"를 약속하고 있음
  - 강도 발현율: 24h 약 10% → 약 16%, 7일 70–75% → 약 65–70%
  - "40°F 이하에서 수화 거의 정지" 과장 (크게 느려질 뿐 약 14°F까지 진행)
  - 온도표 공백: 40–50°F, 80–95°F
  - 70°F 분할 vs "60–80°F 이상적" 불일치
  - "ACI 308R specifies" → 권장 (ACI 301/308.1: 7일 또는 f′c의 70%)
  - "100°F에서 최대 23%" 출처 불명
- [ ] `concrete-strength-grades.tsx`
  - ~7, ~120–121행: 동결융해 저항은 공기연행(5–7%)이 핵심이다.
    - IRC R402.2: 혹독한 기후의 외부 노출 슬래브는 3500 psi + 공기연행.
    - 2500 psi는 온화한 기후에만 해당.
  - ~204행: "C15–C20" → 2500–3000 psi는 **C16/20–C20/25** (C15는 EN 206 등급 아님)
  - ~124–129행: 표 구간 겹침. "기초 4000–4500 psi"는 IRC R402.2 최소(2500 psi) 및 본문 C25/30과 모순
- [ ] `concrete-bags/page.tsx` ~11, ~23행: 없는 "bag size 선택" 기능을 약속. `BagCalc.tsx` ~102행 "post hole" 언급 (원형 모드 없음, 27% 과다)
- [x] (2026-10-16) `how-to-mix-concrete-by-hand.tsx`: "50 litres (roughly 2 ft³)" → 1.8 ft³
- [ ] `guides/[slug]/page.tsx` cubic-yards-to-cubic-meters 메타 title의 "Converter" (페이지에 변환기 없음)
- [x] (2026-10-23) `RebarCalc.tsx` ~102행: "±3%" → ASTM A615은 최대 6% 미달 허용, EN 10080 ±4.5%. "Weight per bar"는 이음 여유 포함임을 명시

### 석공

- [x] (2026-10-15) `brick-mortar-mix-ratio.tsx`
  - ~230행: "Portland cement and **sharp sand**" → soft/building sand (ASTM C144). 계산기 FAQ와 모순.
  - ~18, ~283–286행: "석회 소량 추가해도 강도 크게 안 줄어듦" 오해 소지 (1:1 석회면 Type M→N 수준)
  - ~33, ~345–349행: 벽돌당 0.5–0.7 L / m²당 30–40 L + 10%
    - 계산기(줄눈 약 18 L/m²) 및 계산기 FAQ와 정리 필요 ("줄눈 부피 약 18 L, 실사용은 frog·낭비로 더 많음"으로 통일)
    - "모든 면 vs bed/perp" 설명도 틀림 (차이는 frog 때문)
  - ~315–318행: "네 가지 석회 배합이 Type M/S/N/O에 대응" → 표 첫 행은 무석회(1:0:3–4)
  - ~375–376행: 한중 기준 2°C → 미국 TMS 602는 40°F(4.4°C), 영국 통상 "3°C and falling"
- [x] (2026-11-27) `standard-brick-sizes-by-country.tsx`
  - ~208–211행 King 사이즈 → 약 9⅝×3×2¾ in (244×76×70 mm), m²당 약 50장
  - ~456–468행 줄눈표: 8 mm → **61**, 12 mm → **57**
  - ~18, ~160–163행 Imperial UK: 9×4.5×3 in은 nominal. 실제는 약 8⅝×4⅛×2⅝ in (219×105×67), 약 57/m²
  - ~289–292행 독일 NF: 약 48/m². "older"는 틀림 (현행 규격)
  - US standard non-modular 203×92×57. Queen은 보통 8 in. 솔리드 벽돌은 ASTM C652가 아니라 C216.
  - BS EN 771-1은 215×102.5×65를 규정하지 않음. WF와 WDF 혼동. US modular nominal 높이 68 mm.
- [ ] `how-many-bricks-per-square-metre.tsx`
  - Maxi 33 (FAQ는 34), Jumbo 22 (~8, ~130행)
  - ~103행 "single-leaf = one brick thick" → half-brick(102.5 mm)
- [ ] `how-to-calculate-bricks-for-a-wall.tsx`
  - FAQ ~41행: 8 mm 줄눈 63 → 61
  - ~170, ~186행 예시: 2 m 높이 벽에 2.1 m 문 (불가능)
  - ~26행: 영국식 쌓기 설명 오류 ("매 단에 양방향" 아님)
  - ~362–368행: 계산기에 없는 기능 약속 (벽돌 크기, 모르타르 추정)
- [x] (2026-10-22) `single-vs-double-leaf-brick-wall.tsx` (**안전 관련**)
  - ~18, ~207–213, ~424행: 정원 담장 높이 한계를 Building Regulations(Approved Doc A)로 귀속한 것과 과장
    - 반장 벽 + 기둥 1.8 m는 과장이다. 일반 지침은 약 0.5–0.75 m.
    - 출처는 LABC/BRE/BDA 지침.
  - ~30행: double leaf가 "header 때문에 약간 많음" → 정확히 2배 (118.5)
  - ~13행: 영국식 쌓기 설명 오류
  - ~24, ~133, ~325행: 공동 폭 50–100 mm → 현대 영국 100–150 mm
  - ~461행: 계산기에 없는 모르타르 계산 약속
- [x] (2026-10-22) `brick-calculator/page.tsx` ~48행 FAQ
  - "single leaf = one brick thick" → half-brick
  - double leaf ≠ cavity wall (영국 cavity 내측은 보통 블록)

### 마감

- [x] (아래 4개 항목 2026-10-20 완료, 10-20 항목 참고) `tile-grout-gap-guide.tsx` ~17행(FAQ), ~161–168행 / `how-many-tiles-do-i-need.tsx` ~22행
  - 현재: "줄눈이 넓으면 타일이 더 필요"
  - 정확: **반대로 줄어든다**. 계산기는 맞게 계산한다.
  - 효과 크기: 60 cm 타일 약 1%, 10 cm 약 6%, 모자이크 약 20%
- [x] `tile-grout-gap-guide.tsx` ~12, ~152–157행: lippage 정의 오류
  - lippage = 시공된 인접 타일 간 높이차 (ANSI A108.02)
  - 크기 편차 = facial dimension variation, 휨 = warpage
- [x] 줄눈 폭 지침
  - 해당 위치: grout 가이드 ~12, ~134, ~185행 / `tile-calculator/page.tsx` ~42행
  - "대형 타일은 넓은 줄눈 3–6 mm"는 오해 소지. ANSI A108.02: 실제 치수 편차의 3배 이상, 최소 1/16″(1.6 mm).
  - 모자이크 1.5 mm는 최소 미만
- [x] 줄눈이 "움직임 흡수"한다는 서술 (grout ~103–106, ~22행, lay-tile ~216행): 시멘트 줄눈은 강성이고, 움직임은 movement joint(TCNA EJ171)가 담당
- [x] `drywall-screw-spacing-guide.tsx` (**시공 오류로 이어짐**) — 2026-10-19 완료 (아래 10-19 항목)
  - ~16행(FAQ), 표 ~125–146, ~169–173, ~200행: 가장자리 8″ OC는 **못** 간격. 나사는 벽 16″ / 천장 12″, 가장자리 포함.
  - ~131–134, ~180–181행: 24″ OC 골조 벽에서 나사 간격 24″ → **12″** (IRC Table R702.3.5)
  - ~26, ~36행: "천장에 못 금지, 나사 필수" → IRC는 천장 못 7″ OC 허용 (나사 권장일 뿐)
  - ~146, ~207–209행: 천장 24″ OC는 ⅝″만 가능 → ½″ 직각 시공 허용 (sag-resistant ½″ 존재)
  - ~253행: 이중 시공 나사 길이 반대
    - 하부 1¼″ (½+⅝=1⅛)
    - 상부 1⅝″ 이상 (½+½+⅝=1⅝)
  - ~238행: "1¼″ (6d equivalent)"는 틀림 (6d 못 = 2″)
  - ~301행: 가장자리 "½″ 최소"는 틀림. 정확한 값은 ⅜″ (~154행과 모순)
  - ~258행: Type G 나사는 1½″ 고나사산
  - ~356–357행: 5 lb 박스 약 660개는 낮은 듯 (확신 낮음)
  - ~184행: 수평 시공 권장 조건이 반대 (보통 8 ft 이하 벽에서 수평)
- [ ] `drywall-calculator/page.tsx`
  - ~47행 FAQ: 차고 ⅝″ Type X "IRC 필수"는 과장
    - R302.6: 차고와 주거 사이 벽/천장은 ½″
    - ⅝″ Type X는 차고 위에 거실이 있을 때 천장에만 해당
    - 욕실 green board 서술: R702.4.2상 욕조/샤워 타일 하지는 시멘트/섬유시멘트/유리매트 보드
  - ~37행: "4×12 시트로 9 ft 벽 높이 커버" 틀림 (2단 = 8 ft, 54″ 보드나 필러 필요)
- [ ] `how-to-calculate-drywall-sheets.tsx`
  - FAQ ~18행 vs 본문 ~218–220행: 낭비율 조언 모순 (계산기 FAQ ~37행도)
  - ~357행: ½″ 보드 나사 1⅝″ → 1¼″
  - ~144행: 4×12 무게 약 90 lb는 ⅝″ 기준 (½″는 약 75–85, 확신 낮음)
  - ~354행: 테이프 기준 (아래 3단계 DrywallCalc와 같이)
- [ ] `how-to-lay-tile-step-by-step.tsx`
  - ~184–186행: 평탄도 1/8″ in 10 ft는 15″ 이상 타일에만 해당. 그보다 작으면 1/4″ in 10 ft.
  - 대형 타일 기준 불일치 (~28, ~274행 12″ vs ~18행 18″) → ANSI/TCNA 15″. back-buttering은 "필수"가 아니라 80/95% 접착 확보 수단.
  - (2026-10-20 해소) ~229행: 1/16″ = 1.6 mm (2 mm 아님)
  - ~366행: 없는 "grout 추정" 기능 약속
- [ ] `tile-calculator/page.tsx` ~32행 FAQ: "about 33" → 34 (계산기·가이드와 일치시키기)
- [ ] 대각선/헤링본 낭비율 불일치
  - 해당 위치: `TileCalc.tsx` 안내문 ~247행 "10% 위에 10–15% 추가" vs FAQ/가이드 "총 15%"
  - flooring FAQ 헤링본 12–15% → 통상 15–20%
- [ ] `FlooringCalc.tsx` ~12, ~236행: "NWFA guidelines"를 LVP/라미네이트/타일/카펫에 적용 (NWFA는 목재만). ~241행 관련 링크 "Tiles & grout estimator" (grout 기능 없음)
- [ ] 페인트 가이드 도포율 서술 불일치
  - 조적 페인트: `how-to-calculate-paint-coverage.tsx` ~163행 6–10 m²/L vs `how-to-calculate-wall-area-for-painting.tsx` ~377행 4–6 m²/L
  - 프리미엄 페인트: paint-coverage ~155행, FAQ ~12행 "더 넓게" vs wall-area ~30, ~236행 "더 좁게"
  - paint-coverage ~168행: 10 m²/L = 407 ft²/gal은 미국 기준 상한이라 "conservative" 아님
  - wall-area ~395행: 계산기에 없는 "coverage rate 입력" 약속

### 마당 / 토공

- [ ] `how-to-calculate-fence-post-spacing.tsx`
  - (2026-10-16 해소) ~252–257행: "기둥당 2포대" → 12″×24″ 구멍이면 3포대 (계산기와 맞추기)
  - (2026-10-16 해소, 높이 ÷ 2로 통일) FAQ ~27행: "전체 길이의 1/3, 6 ft 펜스면 8 ft 기둥에 2 ft 매립"은 자기모순 → 계산기 규칙(지상 높이의 1/3, 최소 2 ft)으로 통일
  - ~142행: "vinyl can't be cut" → 짧은 칸은 레일/패널 절단 가능 (계산기 조정 간격과도 모순)
  - ~211행: "반드시 동결선 아래"는 IRC 요건이 아니라 권장 (frost heave 방지). 북부 동결 깊이 36–48″ → 48–72″ 이상인 곳도 많음
- [ ] 굴착 swell 계수 과소
  - 해당 위치: `ExcavationCalc.tsx` 안내문 ~150행 "10–15%", `excavation-calculator/page.tsx` FAQ ~44행
  - 통상 값: 모래/자갈 10–15%, 일반 흙 20–30%, 점토 30–40%, 암반 50% 이상
  - 슬라이더 최대 30%로는 점토/암반을 커버 못 함 (→ 3단계와 연계)
- [ ] "Sloped sides" 라벨: 양쪽 긴 변만 경사진 **트렌치**에만 정확. 네 면 경사 구덩이는 오차 ±20% 이상 (→ 라벨을 "Trench with sloped sides"로, 또는 3단계에서 prismoidal 공식)
- [ ] 관련 링크 "Soil volume & cost" (`FenceCalc.tsx` ~219, `MulchCalc.tsx` ~222행): 굴착 계산기에 비용 출력 없음
- [ ] `how-much-mulch-do-i-need.tsx` ~232–233행: "3 yd³ 이상 배송 포함"은 같은 페이지 표/FAQ와 모순. ~198–199행 400 sq ft 예시 (10% 규칙 적용 시 4.07 yd³)

---

## 3단계: 계산기 기능 보완 (**범위 결정 필요**)

- [ ] **지붕 면적** (`RoofPitchCalc.tsx` ~79, ~133행): "True roof area (one side)"가 건물 길이 대신 폭을 사용한다.
  - 24×40 ft 집이면 40% 과소.
  - 선택지: ① 건물 길이 입력 추가 (권장) ② 결과 삭제
  - span 입력에 단위 선택 없음 (run을 m로 해도 ft)
  - rafter 길이에 처마/릿지보드 미반영 안내
- [ ] **벽돌 계산기**: 영국 벽돌(60/m²)만 지원한다.
  - 미국 모듈러(6.75/ft²) 옵션 추가
  - ft 입력 시 면적을 ft²로 표시
  - 홈 QuickCalc(5%)와 기본 낭비율(10%) 불일치
- [ ] **타일 계산기**: 박스당 10장 고정 (60×60 cm는 박스당 3–4장 → 박스 수 2–3배 과소). 박스당 장수 또는 m² 입력 추가.
- [ ] **페인트 계산기**
  - 갤런/ft² 출력 없음
  - 4 L 통은 미국(3.785 L)도 영국(2.5/5 L)도 아님
  - "Exterior" 옵션이 아무 효과 없음
  - 도포율 입력 없음
  - 낭비 10% 미반영
- [ ] **철근 계산기**
  - #3–#11 선택 드롭다운 (현재는 mm 직접 입력)
  - lb/ft, lb 출력
  - "ton" → "tonne(metric)" 명시
  - "Metric and imperial" 메타 문구와 실제 불일치
- [ ] **계단 flush mount**
  - treads = risers − 1 그대로인데 전체 높이를 사용해 사판 길이가 어느 기하에도 맞지 않는다.
  - flush의 정의(계단 수, 사판 계산)를 정하고 가이드에 설명 추가.
  - "실내 계단에 흔함" 서술도 재검토.
- [ ] **콘크리트 계산기** 트럭 용량 6 m³(7.85 yd³): 미국 통상 8–10 yd³. 옵션 또는 문구 조정.
- [ ] **굴착 계산기**: 토질별 swell 선택, 네 면 경사 구덩이(prismoidal) 지원
- [ ] **석고보드 계산기**
  - 테이프 1롤/150 sq ft는 4–9배 과다. USG 기준 약 370–400 lin ft / 1,000 sq ft (250 ft 롤 약 650 sq ft).
  - 천장 포함 시 나사를 12″ OC로 계산하지 않음 (라벨 "16″ OC" 고정)
- [ ] **모르타르 계산기**: 미국 94 lb 시멘트 포대 옵션 (현재 25 kg만)
- [ ] **펜스 체인링크**: "2 rails/section" → 보통 상단 레일 1개 + 하단 텐션 와이어 (확신 중간)
- [x] **단위 변환기** 빠른 참조표: 열 머리글 없음. 앞 6개 단위만 표시해서 yd³, gallon, acre, 평이 빠짐. (2026-10-30 완료)
- [x] (2026-12-11) **CalcShell**: 실제 결과 0이 "—"로 표시된다.
  - 예: 석고보드에서 공제 > 벽 면적이면 "Enter your measurements" 표시
  - 계단 1단이면 디딤판 0개도 "—"

## 4단계: 사이트 전반 (**일부 결정 필요**)

- [ ] **개인정보처리방침** (`privacy-policy/page.tsx`)
  - ~247, ~262–263행: "연락 달라"는데 연락 수단 없음 → **연락처(이메일/폼) 결정 필요**
  - (10-26·11-03 제거로 해소) 제3자 누락: Google Fonts, jsDelivr Tabler 웹폰트(`@latest` 버전 고정 안 됨)
  - ~222행: "first-party 쿠키 없음"은 틀림 (GA4 `_ga`는 first-party)
  - ~129행: 개인 식별 불가 서술 vs AdSense 맞춤 광고
  - AdSense 사용 시 EEA/영국/스위스 대상 **동의 배너(CMP)** 필요 → 결정 필요 (AdSense 자체 CMP 사용 등)
- [ ] 홈 `page.tsx` ~182행 "Every formula explained in a guide": 철근 무게, 굴착, 바닥재 공식을 설명하는 가이드가 없음 → 문구 수정 또는 가이드 작성
- [ ] 홈 `page.tsx` `websiteSchema`의 `SearchAction` (`?q=`) 삭제 (검색 기능 없음)
- [ ] how-many-tiles-do-i-need: 메타/목록/Article schema가 없는 "common mistakes" 섹션을 약속
  - 위치: `[slug]/page.tsx` ~111행, `guides/page.tsx` ~103행, 가이드 ~44행
- [ ] `guides/[slug]/page.tsx` ~410행: BreadcrumbList name에 전체 SEO 제목(" | BuildCalc" 포함) 사용
- [ ] `sitemap.ts`: 수정한 계산기들의 날짜 갱신
- [x] (2026-12-17) `README.md`
  - "광고 없이" (AdSense 사용 중)
  - 계산기/가이드 개수
  - 모르타르 "물 배합" 출력 (없음)

---

## 이후 (SEO 계획)

- 노출 상위 가이드 3개 보강 완료 (계단, 모르타르, 콘크리트 손비빔). 색인 요청도 완료.
- 다음 할 일:
  - 같은 주제의 롱테일 가이드 추가 (예: Type S vs Type N mortar, deck stair code, how much concrete does one 80 lb bag make)
  - 백링크 확보 — **2026-11-03 방향 수정** (Google 순위가 Bing보다 낮은 원인으로 가장 유력하지만 추론이고 확인된 원인은 아님)
    - [ ] Reddit/Quora: 백링크용 아님(대부분 nofollow라 순위 효과 작음, 홍보성은 차단 위험) → 정말 맞는 질문에만 몇 개, **방문자 유입 목적**으로
    - [ ] 링크받을 만한 자료 페이지 강화: 1순위 계단 코드 가이드(Google 노출 1위, 출처 정리된 표 있음), 후보 나라별 벽돌 규격 비교표
    - [ ] 강화 후 DIY·건축 블로그/포럼/자료 모음 페이지에 자연스러운 편집 링크 요청
    - 하지 않을 것: 링크 구매·교환 (Google 스팸 정책 위반)
  - [ ] Bing CTR 개선: single-vs-double-leaf 내벽(internal wall) 섹션 + title/description ("school brickwork" 노출 62·9위·클릭 0)
- 체크포인트:
  - 2026-11 초: 보강 페이지의 노출수와 순위 → **2026-11-03 점검 완료** (아래)
  - 2027-01: 평균 순위 20–30위대 진입 여부
  - 2027-04~06: 전략 재검토 시점

### 2026-11-03 SEO 체크포인트 (GSC 3개월 내보내기 + Bing 일별 CSV + Bing 검색어 상위 일부)

- **Bing** (8/3–10/31): 클릭 111, 노출 8,901, CTR 1.25%
  - 9/22–10/12: 하루 클릭 1.2 / 노출 91 → 10/13–10/31: **2.8 / 233 (약 2.4배)**, CTR 1.2–1.3% 유지 → 노출 증가가 그대로 클릭 증가
  - 요일 평균 노출(10/13 이후): 월–목 270–320, 금 193, 토 97, 일 137 (주말 하락은 정상 패턴)
  - 시점이 평일 가이드 수정·IndexNow(10/13 설정, 10/15 `--all`)와 겹침. 인과는 미확인
  - 검색어 상위: "what size a internal wall makeup in a school brickwork" 노출 62·순위 9·클릭 0 (single-vs-double-leaf), "mixing cement by hand" 11·**3.6위**·클릭 1, "how to mix concrete by hand" 10·**4.7위**, drywall 천장 나사 간격(blown-in insulation) 11·6.3위
- **Google** (8/1–11/1): 클릭 0, 노출 64, 평균 순위 47 (10/13 스냅샷 61.2). 9/7–10/5 노출 0 → 10/6부터 하루 1–4. 데스크톱 63/64, 미국 22
  - 보강 가이드: 계단 코드 15회·44위, 모르타르 14회·67위, 손비빔 4회·47위 → **순위 변화 없음 (40–60위대)**
  - 계산기 4–10위는 각 노출 7–12회라 의미 낮음
- 결론: 실제 트래픽은 Bing. Google은 새 도메인 신뢰 단계(콘텐츠 문제 아님) → 백링크가 다음 레버. 재구축 불필요 판단 유지
- 후속 후보:
  - single-vs-double-leaf: 내벽(internal wall) 두께·구성 검색에 9위·클릭 0 → 내벽 섹션 보강 + title/description 검토 (content-rules에 따라 1차 출처 필요)
  - 손비빔 주제가 Bing 3–5위 → 같은 주제 롱테일 가이드 우선 (예: 80 lb 포대 1개 부피)
  - 백링크 — 아직 시작 안 함. 방향은 위 "다음 할 일" 참고 (Reddit/Quora는 유입용, 핵심은 자료 페이지 강화 후 편집 링크)
- 다음 점검: 2026-12 초. Bing **Pages·Keywords 탭 CSV**까지 받아 페이지별로 비교 (이번엔 Bing 페이지별 데이터 없음)

---

## 2026-10-12 추가 감사 (기술 / SEO / 접근성 / 코드) + 평일 1커밋 계획

- 2–4단계 백로그 재확인: 전부 아직 열려 있음 (HEAD `0a8dd5a` 기준). 아래는 백로그에 **없던** 새 발견.
- 재검증 결과 불필요한 항목: 타일 FAQ "33 → 34" (12/0.603² = 33.003), US 모듈러 높이 68 mm (67.7 mm라 67 유지 가능).
- 계단 FAQ ~18행은 단 수뿐 아니라 사판도 전체 높이로 계산돼 있어 함께 재계산할 것.
- **원칙: 가이드를 고칠 때마다 그 파일의 `dateModified`와 `sitemap.ts` 날짜를 같은 커밋에서 갱신.**

### 평일 순서 (하루 1커밋)

**1주차: 노출 상위 가이드**
- [x] 월 (2026-10-12): lint 에러 0 (privacy-policy `"` 이스케이프, 미사용 import `formula`, `UnitLen`)
- [x] 화 (2026-10-13): 계단 코드 가이드 (오픈 라이저, 나선 보행선, 조명 R303.8) + title(75자)/description(178자) 축소
- [x] 수 (2026-10-14): rise-and-run 가이드 (사판 193.6″, FAQ, 내림 문구, Blondel, "leading cause") + ~198행 IRC 언급에 계단 코드 가이드 링크
- [x] 목 (2026-10-15): 모르타르 가이드 (sharp sand, 2°C, 4배합, L/m²) + title/description 축소 + `how-many-bricks-per-square-metre`에서 모르타르 가이드·계산기 링크
- [x] 금 (2026-10-16): 손비빔 가이드 1.8 ft³ + title(60자)/description(145자) 축소 + 콘크리트 가이드 5곳에서 링크 (concrete-volume 백 수 문단, strength-grades 마무리, curing 습윤양생 목록 뒤, fence Step 6, mortar "콘크리트 대신" NoteBox — FAQ 답은 JSON-LD 문자열이라 본문에 링크)

**2주차: 안전·시공 오류**
- [x] 월 (2026-10-19): drywall-screw-spacing-guide (2단계 항목 전체) + 계산기 나사 수·drywall-sheets 나사 행 정합 + title/description 재작성
- [x] 화 (2026-10-20): 타일 줄눈 방향 / lippage / 움직임 흡수 — grout 가이드 재작성(ANSI A108.02 줄눈 폭) + how-many-tiles·lay-tile·tile-calculator FAQ 정합 + title/description
- [x] 수 (2026-10-21): 지붕 OSHA 안전 문구 + IRC R905 최소 경사 (+ `pitchCategory` 반올림) — 계산기·가이드 2개·FAQ 정합
- [x] 목 (2026-10-22): single-vs-double-leaf (정원 담장 높이 등) — GOV.WALES/ODPM 높이표, ADA 2C8 공동, 벽돌 계산기 FAQ·관련 가이드 링크
- [x] 금 (2026-10-23): what-size-rebar (5h/18 in 등) + RebarCalc "±3%" — 가이드 재작성(ASTM 바 표 #3–#11, 2024 IRC R506·R403.1.3, ACI 318 0.0018·5h/18 in), 계산기 notice·weight per bar·lap FAQ

**3주차: 기술·접근성**
- [x] 월 (2026-10-26): `layout.tsx:34-37` Tabler 웹폰트(`@latest`, 렌더 차단) 제거 → `shared.tsx:118` NoteBox를 `IconInfoCircle`(`@tabler/icons-react`)로
- [x] 화 (2026-10-27): og:site_name — `app/shared-metadata.ts` `siteOpenGraph`(siteName + og:image)를 layout·전 페이지 `openGraph`에 펼침, drywall/roof-pitch/stair에 `openGraph` 신설
- [x] 수 (2026-10-28): Article schema 필드 누락 4개(drywall-screw, drywall-sheets, roof-pitch, roof-degrees; `how-to-mix-concrete-by-hand.tsx:50-62` 참고) + `docs/adding-a-guide.md` 템플릿. 10/08 수정 가이드 8개 `dateModified`/sitemap 날짜, 홈·/guides sitemap 날짜
- [x] 목 (2026-10-29): 계산기 공통 접근성 — `Field.tsx:36` 단위 select aria-label, `WasteSlider.tsx` label 연결·aria-valuetext, `CalcShell` 결과 aria-live, 결과 보조글 대비(0.7 → 0.85), 입력 테두리 대비, range `:focus-visible`
- [x] 금 (2026-10-30): UnitConverter — label 연결, 값 입력 label, ⇄ 버튼 aria-label, aria-live + 참조표 머리글·누락 단위

**4주차 이후 후보** (미완료 항목은 위 "다음 할 일 (2026-11-24 재감사)"로 옮김)
- [x] Google Fonts → `next/font/google` (lint 경고 해소, 미사용 300/italic 제거) (2026-11-02분, 11-03 커밋)
- [x] 미사용 파일 정리: `public/` 기본 svg들, `favicon.svg`, `icon-192.png`, `tailwind.config.ts`(v4에서 무시), lockfile 1개만 유지 (2026-11-03)
- [x] 계산기 15개 Related guides 마크업 → 공통 컴포넌트, 가이드용 `<RelatedGuides>`(`shared.tsx`) (2026-11-04)
- [x] 가이드 간 상호 링크 없는 쌍: roof 2개, drywall 2개, mulch 2개, lay-tile ↔ grout/tiles, rebar ↔ strength-grades (2026-11-05)
- [x] 계산기 관련 가이드 보강: brick ← single-vs-double-leaf(10-22에 이미 추가돼 있었음), rebar ← strength-grades, fence ← mix-by-hand, mortar ← bricks-for-a-wall, concrete-bags ← curing (2026-11-23)
- [x] 홈 프로젝트 카드에 지붕 추가 (2026-11-24)

### 2026-11-24 홈 프로젝트 카드에 지붕 추가

- `app/page.tsx` "What are you building?"에 "Plan a roof" 카드(stairs 다음): roof-pitch-calculator + how-to-calculate-roof-pitch, roof-pitch-to-degrees-conversion. 라벨은 계산기 페이지 RelatedGuides와 동일(새 수치·주장 없음)
- 홈 카드에 없는 계산기는 unit-converter만 남음(특정 작업이 아니라 제외, All calculators에는 있음)
- sitemap 홈 날짜 2026-11-24
- 검증: eslint·tsc·build 통과, 빌드 HTML에서 카드·링크 확인. (정정) 이 문구는 검증 전에 미리 썼고 실제 통과는 커밋 전에 확인함. 배포 전 화면 캡처는 안 함
- IndexNow: 배포(d455939) 확인 후 `/` 제출 → 200 OK (2026-11-24)

### 2026-11-23 계산기 Related guides 보강 (4개)

- `RelatedGuides` 목록 끝에 추가: rebar-calculator ← concrete-strength-grades, fence-calculator ← how-to-mix-concrete-by-hand, mortar-calculator ← how-to-calculate-bricks-for-a-wall, concrete-bags ← concrete-curing-time-guide
- brick-calculator ← single-vs-double-leaf는 2026-10-22 작업 때 이미 들어가 있어 변경 없음
- 라벨은 다른 계산기에서 쓰는 문구 그대로(새 수치·주장 없음)
- sitemap 날짜 4개 계산기 2026-11-23 (계산기 페이지엔 dateModified 없음)
- 검증: eslint·tsc·build 통과, 빌드 HTML에서 4개 페이지 새 가이드 링크 확인
- IndexNow: 배포(3664879) 확인 후 4개 URL 제출 → 200 OK (2026-11-23)

### 2026-11-05 가이드 간 상호 링크 (Related Guides 섹션 10개)

- 서로 링크가 없던 쌍에 `RelatedGuides`(shared.tsx) 섹션을 FAQ 바로 앞에 추가: roof-pitch-to-degrees → how-to-calculate-roof-pitch(반대 방향은 본문에 이미 있음), drywall-sheets ↔ drywall-screw-spacing, how-much-mulch ↔ how-to-calculate-mulch, how-many-tiles ↔ lay-tile, tile-grout → how-many-tiles, what-size-rebar ↔ concrete-strength-grades
- 타일 3개는 나머지 두 가이드를 모두 목록에 둠(lay-tile ↔ grout는 본문 링크가 이미 있지만 목록 일관성 위해 함께)
- 설명 문구는 각 가이드의 articleSchema description·본문 범위 안에서만 작성(새 수치·주장 없음)
- 10개 가이드 `dateModified` + sitemap 날짜 2026-11-05
- 검증: eslint·tsc·build 통과, 빌드 HTML에서 각 페이지 Related Guides h2·링크 확인
- IndexNow: 배포(7b9dc2d) 확인 후 10개 URL 제출 → 200 OK (2026-11-05)

### 2026-11-04 Related guides 공통 컴포넌트 (계산기 15개 + 가이드 3개)

- `app/components/RelatedGuides.tsx` 신설(`guides`: href·label) → 계산기 15개 `page.tsx`의 복붙 마크업(스타일·map·BookOpen) 교체, 각 페이지 `Link`·`BookOpen` import 제거. 링크 목록·순서는 그대로 (brick 5, concrete 4, bags·flooring·tile 3, fence·rebar·unit-converter 1, 나머지 2)
- `app/guides/content/shared.tsx`에 `RelatedGuides`(`links`: href·label·description, `title` 기본 "Related Guides") → 관련 목록이 있던 가이드 3개(wall-area-for-painting, single-vs-double-leaf "Related Guides & Tools", standard-brick-sizes) 교체. h2 유지라 목차 그대로
- 아이콘에 `aria-hidden="true"` 명시 외에는 렌더 결과 동일 (빌드 HTML에서 링크 수·설명 문구 확인)
- `docs/adding-a-calculator.md` §3 템플릿에 `CalcFaq`·`RelatedGuides`, `docs/adding-a-guide.md` 템플릿에 `RelatedGuides` 추가
- 검증: eslint·tsc·build 통과
- 콘텐츠 변경 없음 → dateModified·sitemap 갱신 안 함. IndexNow는 사용자 요청으로 배포(Vercel Production 76a00d6 완료) 확인 후 바뀐 18개 URL 제출 → 200 OK (2026-11-04). 다음 항목(가이드 간 상호 링크, 계산기 관련 가이드 보강)은 이 컴포넌트에 항목만 추가하면 됨

### 2026-11-03 미사용 파일 정리 (public 기본 svg·아이콘, tailwind.config.ts, package-lock.json)

- 삭제: `public/` create-next-app 기본 svg 5개(file·globe·next·vercel·window), `public/favicon.svg`, `public/icon-192.png` — 코드·메타·manifest 어디에서도 참조 없음 (아이콘은 `app/favicon.ico`·`icon.png`·`apple-icon.png` 파일 규칙으로 제공)
- `tailwind.config.ts` 삭제: Tailwind v4는 `globals.css`의 `@import "tailwindcss"`만 쓰고 `@config`가 없어 이 파일을 읽지 않았음
- lockfile은 `pnpm-lock.yaml`만 유지, `package-lock.json` 삭제. 근거: 6/22 `dcb39f5 pnpm 버전 누락`이 npm lock에 먼저 들어간 `@tabler/icons-react`를 pnpm lock에 뒤늦게 추가(배포 빌드가 pnpm lock을 씀), 로컬 `node_modules`도 마지막 설치가 pnpm(06-25). `npm run`/`npx` 스크립트 실행은 그대로 동작
- 유지: `public/ads.txt`(AdSense), `public/fdb6…4061.txt`(IndexNow 키)
- 검증: tsc·eslint(에러·경고 0)·build(51페이지) 통과. 배포 후 빌드 로그에서 pnpm 설치가 정상인지 확인할 것
- 콘텐츠 변경 없음 → dateModified·sitemap·IndexNow 대상 아님

### 2026-11-02 Google Fonts → next/font/google (11-03에 진행)

- `app/layout.tsx`의 fonts.googleapis.com preconnect 2개 + 렌더 차단 스타일시트 삭제 → `next/font/google`의 `DM_Sans`·`DM_Mono`·`Oswald`를 빌드 시 자체 호스팅(브라우저가 Google에 요청하지 않음), `<html>`에 `variable` 클래스 3개
- DM Sans·Oswald는 가변 폰트라 weight 지정 없이 전체 굵기. 기존엔 DM Sans 300–600만 로드해서 `<strong>`·lay-tile 단계 번호(700)가 600으로 대체됐는데, 이제 실제 700으로 보임(약간 더 굵어짐, 의도한 굵기). DM Sans는 기존 URL처럼 `axes: ["opsz"]`(광학 크기) 유지. DM Mono는 정적이라 400·500
- 미사용이던 DM Sans 300·italic 300 제거. italic은 single-vs-double-leaf의 `<em>` 1곳뿐 → 이제 합성 기울임
- `globals.css` `--font-sans/mono/display` → `var(--font-dm-sans)` 등 (next/font의 크기 보정 fallback 포함). 직접 폰트 이름을 쓴 곳은 없음
- 검증: tsc·eslint(에러 0, **경고 0** — Google Fonts 경고 해소)·build 통과, 빌드 HTML에 googleapis 링크 없음, woff2 preload 확인
- 콘텐츠 변경 없음 → dateModified·sitemap·IndexNow 대상 아님

### 2026-10-30 UnitConverter 접근성 + 빠른 참조표 머리글·전체 단위

- From/To label ↔ select 연결(`useId`, 이전엔 label이 아무것에도 연결 안 됨), 값 입력에 `aria-label="Value in {from 단위}"`(보이는 label 없음), ⇄ 버튼 `type="button"`·`aria-label="Swap From and To units"`·`title`, 글자 ⇄와 `=`는 `aria-hidden`
- 결과 상자 `aria-live="polite"` + `aria-atomic` (CalcShell 주 결과와 같은 방식), 결과 단위 글자 흰색 0.7 → 0.85(10-29 CalcShell과 동일, 5.16:1)
- 계획에 없던 추가: 카테고리 탭 버튼 `type="button"`·`aria-pressed` (공통 SegmentedToggle 백로그는 그대로 — 이 컴포넌트만 적용)
- 빠른 참조표: `slice(0, 6)` 제거 → 카테고리의 모든 단위(길이 yd, 면적 yd²·acre·평, 부피 yd³·gallon(US)이 빠져 있었음). `<thead>` 열 머리글(`th scope="col"`), 행 머리글 `th scope="row"`, 시각 숨김 `<caption>`, 표 위에 읽는 법 한 줄("Each row shows what 1 unit of that row equals in each column unit."), 제목 `<p>` → `<h2>`. 대각선 "—"는 스크린리더용 "1"을 함께 둠. 열이 최대 10개라 가로 스크롤 시 행 머리글 열 `position: sticky`
- 수치: 환산 계수(toBase)와 표시 반올림(5자리 유효숫자, 9999 초과·0.001 미만은 지수) 변경 없음. `node`로 새로 보이는 값 확인(acre → m² 4046.9, 평 → ft² 35.583, yd³ → m³ 0.76455, gal → L 3.7854), FAQ와 일치
- 대비: 강조 행(accent-light) 위 text-2 6.13:1, 머리글 행(surface-2) 위 text-2 5.99:1
- 검증: tsc·eslint(에러 0, 기존 Google Fonts 경고 1)·build 통과, 빌드 HTML에서 열 머리글 7개(길이), label for 2개, aria-live·aria-pressed·aria-label 확인. 실제 스크린리더 테스트는 안 함
- 보이는 표 내용이 바뀌었으므로 sitemap `/unit-converter` 2026-10-30, IndexNow 배포 후 제출(2026-10-30, /unit-converter 1 URL, 200 OK)

### 2026-10-29 계산기 공통 접근성 (Field·WasteSlider·CalcShell·입력 대비)

- 적용 범위: 계산기 14개 전부(모두 `CalcShell` + `Field` 사용, WasteSlider는 10개). UnitConverter·QuickCalc는 이 컴포넌트를 안 써서 대상 아님(UnitConverter는 내일 항목)
- `Field.tsx`: 단위 select에 `aria-label="{label} unit"`(예: "Length unit"). 이전에는 이름 없는 콤보박스였음
- `WasteSlider.tsx`: `useId()`로 label `htmlFor` ↔ range `id` 연결(이전엔 label이 아무것에도 연결 안 됨), `aria-valuetext="{value}%"`, 시각용 "Exact / Conservative" 눈금 글자는 `aria-hidden`
- `CalcShell.tsx`: 주 결과 상자에 `aria-live="polite"` + `aria-atomic="true"` → 입력이 바뀌면 라벨·값·단위를 한 번에 읽음. 보조·3차 결과까지 live로 하면 입력마다 너무 많이 읽혀서 주 결과만
- 대비(WCAG 2.x 공식으로 `node` 계산, 배경 #2d6a4f): 주 결과 라벨 흰색 0.7 → 0.85(4.05 → 5.16:1), 단위 0.6 → 0.85(3.42 → 5.16:1). 계획에 없던 추가: 보조 결과 라벨·단위와 notice가 surface-2(#f0efe9) 위 text-3(#706d65)이라 4.48:1(< 4.5) → text-2(5.99:1). 3차 결과는 흰 배경(5.17:1)이라 그대로
- `globals.css`: 입력·select 테두리 `--border`(#e4e2da, 흰 배경 1.30:1) → 새 토큰 `--border-input` #8a867d(흰 3.63:1, bg 3.36:1, WCAG 1.4.11 3:1 충족). range는 `outline: none`에 `input:focus` box-shadow도 range 규칙이 덮어써서 포커스 표시가 전혀 없었음 → `:focus-visible` outline 2px accent
- 검증: tsc·eslint(에러 0, 기존 Google Fonts 경고 1)·build 통과, 빌드 HTML(concrete-calculator)에서 select aria-label 3개, label for = range id, aria-valuetext, aria-live 확인. 실제 스크린리더 테스트는 안 함
- 콘텐츠·메타 변경 없음 → dateModified·sitemap 날짜 갱신 안 함, IndexNow는 마크업이 바뀐 계산기 14개를 배포 후 제출(2026-10-29, 14 URL, 200 OK)
- 백로그로 남김: 타입 탭 버튼 aria-pressed(4주차 SegmentedToggle 항목), range 트랙 대비(#e4e2da — 썸이 값 표시라 우선순위 낮음), Firefox range 썸 스타일(`::-moz-range-thumb` 없음, 기본 모양으로 보임)

### 2026-10-28 Article schema 필드 보완 + 낡은 dateModified·sitemap 날짜

- Article schema: drywall-screw-spacing-guide·how-to-calculate-drywall-sheets·how-to-calculate-roof-pitch·roof-pitch-to-degrees-conversion은 `url`만 있고 `mainEntityOfPage`·`datePublished`·`dateModified`·`author`·`publisher`·`image`가 없었음 → `how-to-mix-concrete-by-hand.tsx` 형식으로 교체(`url` → `mainEntityOfPage`). datePublished = 첫 커밋일(07-15, 07-14, 07-21, 07-22), dateModified = 마지막 내용 수정일(10-19, 10-19, 10-21, 10-21, sitemap과 동일)
- 10/08 `0a8dd5a` 수정 가이드 8개 중 날짜가 그 뒤로 갱신되지 않은 3개: how-much-mulch-do-i-need·how-to-calculate-mulch(06-29)·how-to-calculate-bricks-for-a-wall(06-18) → dateModified·sitemap 2026-10-08. 나머지 5개는 이미 이후 날짜이거나 위 schema 보완 대상
- sitemap: 홈 06-02 → 10-07(`e03a5d9` 홈 개편, 10-27 커밋은 메타만이라 제외). /guides는 10-23 그대로(마지막 카드 변경). 계획에 없던 추가: 10/08 `52918ee` 수치 수정 이후 날짜가 그대로였던 계산기 7개(concrete, concrete-bags, paint, excavation, flooring, mulch, unit-converter) → 2026-10-08
- `docs/adding-a-guide.md`: articleSchema 템플릿을 필수 필드 전체로 바꾸고 체크리스트에 항목 추가
- 검증: tsc·eslint(에러 0, 기존 Google Fonts 경고 1)·build 통과, 빌드 HTML에서 3개 가이드 Article JSON-LD 필드·sitemap lastmod 확인. 본문 내용 변경 없음
- IndexNow 대상(배포 후): 위 4개 + 3개 가이드, 홈, 계산기 7개

### 2026-10-27 og:site_name·og:image 공통화 (openGraph 얕은 병합)

- 원인: Next metadata는 세그먼트 간 **얕은 병합**(node_modules/next/dist/docs generate-metadata §Merging) → 페이지가 `openGraph`를 정의하면 layout의 `siteName`이 통째로 사라짐. og:site_name이 홈·계산기 12개·/guides·가이드 25개 모두 누락돼 있었음
- 추가 발견: 루트 `opengraph-image.tsx`도 하위 페이지에는 같은 병합을 따라감 → `openGraph`를 정의한 페이지(계산기 12개·/guides·가이드 전부)에는 og:image가 없었고, `openGraph`가 없던 drywall/roof-pitch/stair·privacy-policy만 있었음
- 수정: `app/shared-metadata.ts`에 `siteOpenGraph`(siteName + images `/opengraph-image` 1200×630, alt·size는 `opengraph-image.tsx`에서 import) → layout은 그대로 사용, 페이지·가이드 `generateMetadata`는 `...siteOpenGraph` 펼침. drywall/roof-pitch/stair 계산기에 `openGraph`(website, title/description/url = 기존 메타) 신설. privacy-policy는 layout 상속
- 검증: tsc·eslint(에러 0, 기존 Google Fonts 경고 1)·build 통과. 빌드 HTML(홈, stair, brick, unit-converter, /guides, what-size-rebar, privacy-policy)에서 og:site_name·og:image·twitter:image 각 1개 확인. 홈 og:image URL은 해시 쿼리(`?2603…`) 없는 `/opengraph-image`로 바뀜
- 콘텐츠 변경 없음 → dateModified·sitemap 날짜 갱신 안 함. 메타 태그 변경이므로 IndexNow는 배포 후 전체(`--all`) 제출 대상

### 2026-10-26 Tabler 웹폰트 제거 (NoteBox → IconInfoCircle)

- `app/layout.tsx`의 `@tabler/icons-webfont@latest` 스타일시트 삭제 (버전 미고정 + 렌더 차단 CSS + 폰트 다운로드). 웹폰트 클래스(`ti ti-*`) 사용처는 `shared.tsx` NoteBox 1곳뿐이었음
- NoteBox 아이콘 `<i className="ti ti-info-circle">` → `<IconInfoCircle size={16}>` 인라인 SVG, `aria-hidden`, 첫 줄(13px × 1.7) 정렬용 `marginTop` 1px → 3px
- 콘텐츠 변경 없음 → 가이드 `dateModified`·sitemap 날짜·IndexNow 대상 아님. tsc·eslint(에러 0, 기존 Google Fonts 경고 1)·build 통과, 빌드 HTML에 `tabler-icon-info-circle` SVG 확인

### 2026-10-23 what-size-rebar 가이드 + RebarCalc (ASTM A615 / 2024 IRC / ACI 318)

- 출처: 2024 IRC — UpCodes GSA Residential Code 2024(무수정 채택본) R506.1(슬래브 3½″, 철근 요구 없음), R506.3.4(철근은 중앙~상부 1/3에 지지), R403.1.3(SDC D0–D2 기초: 스템월 No. 4 수직 4 ft·상단 12″ 수평, turned-down 기초 No. 4 상하 또는 No. 5/No. 4×2 중간 1/3, 비일체 시 No. 3 갈고리 다월 4 ft), R403.1.3.5.1–.4(A615/A706/A996 Grade 40 이상, 피복 3″/1½″·2″/¾″, 이음은 Table R608.5.4(1)·간격 ≤ lap/5와 6″ 중 작은 값), Figure R403.1(1)(SDC A–C 무근 기초), R301.1.3(공학 설계). ACI 318-19 §24.4.3.2(0.0018)·§24.4.3.3(5h와 18 in 중 작은 값) — 강의 자료·소프트웨어 문서 인용으로 확인, §1.4.8 slab-on-ground 제외는 ACI 공식 FAQ(concrete.org faqid=226)로 확인, ACI 360R 범위도 같은 FAQ. ASTM A615/A615M-26가 현행판(astm.org, No. 20 [64]까지)
- **미확인:** ACI 318-25(현행판) 원문 접근 못 함 → 본문은 "ACI 318-19 §…"로 판 명시. ASTM A615 Table 1(지름·면적·lb/ft)과 무게 허용차는 유료라 원문 미확인 — 바 표는 Table 1 공칭값(널리 재수록된 값, kg/m는 lb/ft × 1.48816로 재계산하고 0.006165 d²와 대조), 무게 허용차(A615 94%, EN 10080 ±4.5%)는 1차 출처 못 찾아 **수치 넣지 않음**. IRC Table R608.5.4(1) 이음 길이 수치도 미확인이라 표 번호만 인용
- 가이드 재작성: "#번호 = 1/8″"는 #3–#8만(#9 = 1.128″, 면적 기준), soft metric #13 = #4 동일 바 vs 유럽 12 mm(면적 약 11% 작음, 113 vs 127 mm²), 바 표 #3–#11(지름·면적·lb/ft·kg/m). 간격 "3h 또는 450 mm" → 0.0018·5h/18 in, 3.6″ 넘으면 18 in 지배, 4/5/6″ 슬래브 #3 15/12/10″·#4 18″ 표. IRC 요구사항 섹션 신설, 무게 공식 d²/162 섹션
- 삭제(출처 없음): 용도별 "typical" 크기·간격 표(주거 슬래브 10–12 mm 200–300 mm, 진입로 300 mm, 펜스 기둥 #3 등), "200–300 mm standard", 진입로 FAQ "significantly reduces cracking", "local codes typically require". 철근이 균열 폭을 제어한다는 문구는 1차 출처를 따로 확인 못 해 넣지 않음
- 계산기: notice "±3%" → 공칭 무게(7,850 kg/m³), 실제 질량은 표준 허용차 내에서 다르므로 공급사 무게 사용. "Weight per bar"를 이음 여유 포함 kg/n → 바 1개 공칭 무게(unitWt × L)로 바꾸고 단위에 "no splice allowance" 명시. FAQ "lap splice 5–10%" → 설계(IRC Table R608.5.4(1))가 정함, 여유율 = 총 겹침 ÷ 총 길이(6 m마다 0.6 m → 10%), IRC "longest lengths practical". 관련 가이드 라벨 갱신
- 메타 title 60자/description 150자, articleSchema 설명 157자, /guides 카드. sitemap: 가이드·rebar-calculator·/guides 2026-10-23
- 백로그로 남김: rebar ↔ strength-grades 상호 링크(4주차 항목), 계산기 관련 가이드에 strength-grades, 영국 BS 4449/BS 8666 내용, IRC R404/R608 벽 철근 표 상세

### 2026-10-22 single vs double leaf 가이드 (정원 담장 높이·공동 벽)

- 출처: GOV.WALES "Building regulations: fences, gates and garden walls"(담장·펜스·대문은 건축규정 승인 불필요, 자립 담장 최대 높이표 zone 1–4, 기울기 30/70/100 mm 기준, party fence wall). ODPM 리플릿 "Your Garden Walls: Better to be Safe than Sorry"(Crown copyright, 2004 재판, BRE Good Building Guides 13 & 14 기반 명시, 같은 표 — Milton Keynes Council 게시 PDF). Approved Document A 2013 원문(gov.uk PDF) 2C8(각 leaf ≥ 90 mm, 공동 ≥ 50 mm, 타이 900×450)·Table 5(공동 50–300 mm 타이 길이). GPDO 2015 Sch 2 Part 2 Class A(도로 인접 1 m, 그 외 2 m, legislation.gov.uk). **BRE GBG 13/14 원문은 유료라 미확인**, 영어 bond 정의는 일반 용어(Nottinghamshire HER 등)로 확인
- 높이: "Approved Doc A가 정원 담장 높이 규정"·"반장 벽 450 mm, 기둥(327×327, 3 m 간격) 있으면 1.8 m"·"1 m 넘으면 구조기술사" 삭제 → 반장 525/450/400/375, 1장 1,450/1,300/1,175/1,075, 1.5장·블록 행 포함 표 + 기둥·대문·옹벽은 전문가(표 적용 안 됨). 비교표·"어느 벽을 쓸까" 표도 같은 기준으로 재작성, FAQ "Can a single leaf be load-bearing"(건축규정 450 mm 귀속) → 높이 FAQ + 건축규정/계획허가 FAQ
- 수치: 벽돌 59.3/118.5(정확히 2배, header는 개수 안 늘림), 줄눈 모르타르 0.018/0.045 m³(기존 0.043), 17%/21%(기존 20%). 1:4 시멘트 포대 열 삭제(건조계수 근거 없음) → 모르타르 계산기 링크
- 공동 벽: 50–100 mm → ADA 2C8 최소 50 mm + Table 5 300 mm까지, 실제 폭은 단열 설계로 결정(현대 100–150 mm는 1차 출처 못 찾아 넣지 않음). 270–330 mm 두께·"1930년대부터 표준"·"1920년 이전" 삭제, 내측 leaf는 블록일 수 있음
- 삭제(출처 없음): "English bond 가장 강함", Flemish "조지·빅토리아 시대", 열질량/내후성/비용 정성 행, 패시브 솔라·문화재 용도 목록. FAQ "every course both directions"(English bond 오류) 정정
- 정합: brick-calculator FAQ(single = one brick thick, double = cavity 오류 정정) + 관련 가이드에 이 가이드 추가, how-many-bricks-per-square-metre "one brick thick"·"cavity도 2배" 정정, Related 목록 "bricks and mortar" → 계산기는 벽돌만 계산. 메타 title 59자/description 151자, /guides 카드
- sitemap: 이 가이드·how-many-bricks-per-square-metre·brick-calculator·/guides 2026-10-22
- 백로그로 남김: 바람 zone 지도 경계는 이미지라 본문에 옮기지 않음(GOV.WALES 링크), 스코틀랜드·북아일랜드 계획 규정 미반영, 계산기 notice "60/120"은 반올림 유지

### 2026-10-21 지붕 OSHA 안전 문구 + 2024 IRC R905 최소 경사

- 출처: OSHA 29 CFR 1926.500(b) 정의(low-slope ≤ 4 in 12, steep > 4 in 12), 1926.501(b)(10)·(11)·(13) 원문(osha.gov). 2024 IRC R905 — UpCodes GSA Residential Code 2024(IRC 2024 무수정 채택본): 아스팔트 슁글 2:12(R905.2.2, 2:12–4:12 미만 이중 언더레이 R905.1.1), 점토/콘크리트 타일 2½:12(R905.3.2, 4:12 미만 이중), 금속 슁글 3:12(R905.4.2), 롤 루핑 1:12(R905.5.2), 슬레이트 4:12(R905.6.2), 목재 슁글·셰이크 3:12(R905.7.2/R905.8.2), built-up ¼:12·콜타르 ⅛:12(R905.9.1), 금속 패널 standing seam ¼·실런트 겹침 ½·무실런트 3:12(R905.10.2), 개질 아스팔트·single-ply·SPF·액상 ¼:12(R905.11.1–R905.14.1). ICC 원문(codes.iccsafe.org)은 403으로 접근 못 함
- 계산기: `pitchCategory`를 OSHA 2분류(≤ 4:12 low-slope / > 4:12 steep)로 교체하고 소수 2자리 반올림 값으로 판정(18.43° → 4.00:12 → low-slope). "Roof coverings allowed" 결과 행 신설(R905 최소 경사 단계별). notice: "most common 6:12" 삭제, "2:12 미만 멤브레인 필요"·"6:12 초과 안전장비" → R905 최소 경사 + OSHA 6 ft 규칙
- 계산기 FAQ: "most common pitch" → "minimum roof pitch for shingles"(R905), "too steep to walk on" → OSHA 정의·6 ft 규칙(경사 무관, 12:12 기준 없음)
- how-to-calculate-roof-pitch: 4단계 분류표(Flat/Conventional/Steep/Very steep, 3:12–4:12 공백) → OSHA 2분류 표 + 주거 공사 6 ft NoteBox + degrees 가이드 링크. FAQ "most common" → 슁글 최소 경사, "special equipment" → fall protection
- roof-pitch-to-degrees-conversion: 표 Category → OSHA 분류, ★ 6:12 "most common" 삭제, 지붕재 표 → 2024 IRC R905 최소 경사 표(조항 번호), "4:12 per most manufacturer warranties"·"structural engineer recommended"·"membrane only" 삭제. FAQ 4:12(ranch-style 삭제 → OSHA/IRC), 6:12(safe to walk 삭제), 30° approximately/exact 모순, 12:12 "steepest common" 삭제
- 메타: 두 가이드 description(153/154자)·articleSchema 설명·/guides 카드 갱신. sitemap: 계산기·두 가이드·/guides 2026-10-21. 두 가이드는 articleSchema에 dateModified 필드 자체가 없음 → 3주차 수요일(Article schema 필드) 항목에서 추가
- 백로그로 남김: how-to-calculate-roof-pitch 다락 측정 방향(FAQ 1번 답의 "measuring straight down" 포함) · Method 2 "level flat on the roof" 모순, 지붕 면적(결정 필요), 슁글 21:12 초과 특수 고정은 미반영

### 2026-10-20 타일 줄눈 가이드 (ANSI A108.02 / TCNA EJ171)

- 출처: ANSI A108.02 §4.3.8(실제 치수 편차의 3배 이상, 최소 1/16″), §4.3.8.1(15″ 초과 running bond 평균 최소 rectified 1/8″·calibrated 3/16″), 이동 줄눈에 접착·줄눈재 금지. TCNA Handbook EJ171(둘레·내부 모서리·평면 변화·하지 줄눈·필드 실내 20–25 ft/실외 8–12 ft, 실링재+백업재). **ANSI A108/A118/A136.1-2024와 TCNA Handbook 2025는 유료라 원문 미확인.** 조항 문구는 CTEF(ceramictilefoundation.org) 인용과 Custom Building Products TB87, EJ171 간격은 제조사 자료 인용으로 확인
- grout 가이드 재작성: 줄눈 폭 표를 ANSI 규칙으로 교체(3× 편차, 1/16″ 최소, running bond 평균), 측정 방법·예시(1 mm 편차 → 3 mm), lippage = 시공 후 인접 타일 높이차(치수 편차·warpage와 구분, 넓은 줄눈으로 해결 안 됨), "줄눈이 움직임 흡수" → 시멘트 줄눈은 강성, EJ171 movement joint 섹션 신설, 타일 수: 줄눈 넓으면 **줄어듦** (3→6 mm: 60 cm 약 1%, 30 cm 약 2%, 10 cm 약 6%; 12 m²·60 cm: 34 → 33장). lay-tile 가이드 링크 추가
- 삭제(출처 없음): 유형별 줄눈 폭 표(모자이크 1.5–2 mm는 최소 미만, 대형 3–6 mm, 실외 6 mm+), "실외는 넓은 줄눈이 열 움직임 흡수", 색상·유지관리 섹션, lippage 최소화 위한 넓은 줄눈. lippage 허용치 수치는 조항 위치(A108.02 vs A137.1) 확인 못 해 넣지 않음
- 정합: how-many-tiles FAQ·본문(줄어듦), lay-tile 3단계(유형별 표 → ANSI 규칙 + 가이드 링크, 1/16″ = 2 mm 오류 함께 해소) 및 7단계 이동 줄눈 5–8 m → EJ171 간격, tile-calculator FAQ 줄눈 답변. 메타 title 49자/description 151자, /guides 카드
- sitemap: grout·how-many-tiles·lay-tile 가이드, tile-calculator 2026-10-20
- 백로그로 남김: lay-tile 3단계 NoteBox sanded/unsanded 1/8″ 기준·대리석 문구(출처 확인 필요), 계산기 기본 줄눈(바닥 3 mm·벽 2 mm)은 유지

### 2026-10-19 drywall 나사 간격 가이드 (2024 IRC 기준)

- 출처: 2024 IRC Table R702.3.5, R702.3.5, R702.3.5.1, Table R702.3.6 각주(⅜″ 가장자리 거리) — UpCodes GSA Residential Code 2024(IRC 2024 무수정 채택본). ASTM C1002-22 범위(Type S/W/G 정의)는 ASTM 스토어 요약. **GA-216-2024는 유료라 원문 미확인** → GA-216 인용 전부 삭제
- 가이드: 나사 최대 간격 벽 16″(16 OC)/12″(24 OC), 천장 12″, 차고 천장(거실 아래, ⅝″ Type X) 6″. 표에 가장자리/필드 구분 없음 → "가장자리 8″"는 못 간격임을 명시. 천장 못 7″ 허용(나사 필수 아님). ½″ 천장 24 OC 직각 허용, 수성 텍스처 시 ⅝″ 또는 sag-resistant ½″(각주 4), ⅜″ 단층 제한
- 나사 길이 = 보드 두께 + ⅝″(R702.3.5.1): ½″ 1⅛→1¼″, ⅝″ 1¼″, 이중 ½+½ 하부 1¼″/상부 1⅝″, 경량철골(<0.033″) Type S ⅜″ 관통 → 1″. "6d equivalent" 삭제. Type G는 보드-보드용(C1002), 길이는 제조사 지침으로
- 장당 나사 수 재계산(직각 시공, 부재 양끝 포함): 벽 16 OC 28/40, 24 OC 25/35, 천장 16 OC 35/50, 24 OC 25/35 (4×8/4×12)
- 삭제(출처 없음): nail pop 원인 서술, "failed inspections", 8 ft 초과 벽 수평 시공 권장, 리프트 대여료, 5 lb 박스 660개, 2″ 재고정, ½″ 가장자리 최소. 천장 먼저 시공은 관행(rule of thumb)으로 표기
- 정합: DrywallCalc 나사 = (벽 순면적×28 + 천장×35)/32 × (1+낭비율) (기존 36/장 근거 없음), notice·단위 문구. how-to-calculate-drywall-sheets 자재표 나사 행(1⅝″ → 1¼″ Type W, 28/35장). 메타 title 50자/description 145자, /guides 카드 설명
- sitemap: 나사 가이드·drywall-sheets 가이드·drywall-calculator 2026-10-19
- 백로그로 남김: drywall-calculator FAQ(차고 Type X, green board, 4×12 9 ft), drywall-sheets 낭비율 모순·무게·테이프, 계산기 notice의 "⅝″ Type X for garages"

### 2026-10-16 이번 주 가이드 재검증 (2026 최신 1차 출처 기준)

- 원칙: 현행판 1차 출처(2024 IRC/IBC — 2027판은 2027-01 출간 예정, ASTM C270-26, TMS 402/602-22, BIA TN 8/8B/28B, MPA DS02 2023, AWC DCA 6, Quikrete 데이터시트·SDS, ACI PRC-211.1-22)만 사용. 출처 없는 최상급·전언은 삭제. 단, 여러 곳에서 널리 쓰는 관행(1:2:3, R+T 17–18)은 "rule of thumb"로 명시하고 유지
- 계단 코드: 2024 IRC 번호로 전환(R311.7→R318.7, 난간 R320, 가드 R321, 조명 R325.6/R325.7). 외부 계단 "스위치 실내"(2012판 규정) 삭제, 실내 조명 예외 정정, 노징·착지·난간 끝 원문대로, 불합격 표 → 조항별 체크리스트
- rise-and-run: 사판 공식을 (전체 높이 − 1단)으로 통일, DCA 6 컷 사판 최대 경간 6′-0″ 추가, Blondel/최상급 삭제, ADK 2R+G 550–700 mm + R+T 17–18(관행) 표기
- 모르타르: 영국 배합표 → MPA 설계 등급 (i)–(iv), Type M 1:¼:3¾, 한중 40°F(4.4°C)/3°C, 재비빔 2½시간(BIA), 맥시/점보 L/m² 재계산, 출처 없는 25–30 L/m² 등 삭제
- 손비빔: ACI 소규모 배합표 + 1:2:3(관행) 유지, Quikrete 물·수율(50 lb 행 추가), SDS 기반 안전, 양생 5/7일
- 펜스: 매립 깊이 = 기둥 전체 길이의 1/3 = 높이 ÷ 2 (Quikrete) — 가이드·계산기 모두 변경(6 ft 펜스 → 3 ft 매립, 9 ft 기둥), 비닐 구멍 15″(3× 규칙), 포대 수 표
- 계산기: 계단(30–37° 판정 삭제, R+T는 관행으로 표기, 공식/조항 번호), 모르타르(Type M 3¾, 용도 BIA 기준, 2½시간), 펜스(위 깊이 규칙)
- 백로그로 남김: 모르타르 계산기 1.3 건조계수·밀도·10.5 L/포대(UK 벽돌 환산) 출처 없음 / 펜스 계산기 속경성 50·60 lb 포대 옵션 / 벽돌 가이드 맥시 34·점보 23장/m²(10 mm 줄눈 시 33.3·22.2) / 계단 코드 가이드는 ICC 원문 대신 UpCodes(무수정 채택본) 인용 — 브라우저로 ICC 원문 대조 권장

### 2026-10-13 IndexNow 설정 (Bing 권장 사항)

- 키 파일 `public/fdb6be067a045eeece1178dd45eb4061.txt`, 스크립트 `scripts/indexnow.mjs`
- **배포 후 실행:** `npm run indexnow -- /guides/<slug> ...` (바뀐 경로만) 또는 `npm run indexnow -- --all` (사이트맵 전체)
- Bing 사이트맵 경고("Missing or undiscovered sitemap")는 오탐: robots.txt에 등록돼 있고 Bing에서도 10/13 처리 중. www 사이트맵은 apex로 308 리다이렉트

### 결정 필요 (평일 작업에서 제외)
- 개인정보처리방침 연락 수단 / EEA 동의 배너
- 지붕 면적 (건물 길이 입력 추가 vs 결과 삭제)
- 계단 flush mount 정의
- 멀치 가이드 2개 병합(301) vs 차별화
