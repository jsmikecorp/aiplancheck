# Google Sheets 운영 가이드 (3탭 구조)

`aiplancheck`는 **Google Sheets의 1줄만 수정**하면 매일 새벽 04:00(KST) GitHub Actions가 자동으로 CSV를 내려받아 **Zod 엄격 검증 → 환율 갱신 → 테스트/빌드 → 자동 배포**합니다.

---

## 1. 탭 구성 (초기 템플릿 그대로 가져오기)

Google Sheets 문서를 하나 만들고, 아래 3개 시트(탭)를 생성한 뒤 `scripts/templates/*.csv` 파일을 각각 **파일 → 가져오기(Import) → 현재 시트 바꾸기**로 불러오세요.

| 탭 이름 | 가져올 초기 템플릿 | 행 단위 | 연결할 GitHub Secret |
|---|---|---|---|
| `tools` | `scripts/templates/tools.csv` | AI 도구별 1행 | `SHEETS_TOOLS_CSV_URL` |
| `plans` | `scripts/templates/plans.csv` | 요금제(월간/연간)별 1행 | `SHEETS_PLANS_CSV_URL` |
| `discounts` | `scripts/templates/discounts.csv` | 할인/프로모션별 1행 | `SHEETS_DISCOUNTS_CSV_URL` |

> **중요:** 1행 헤더 이름은 **절대 바꾸거나 삭제하지 마세요.** 데이터는 2행부터 입력합니다.

---

## 2. 공통 입력 규칙

- **날짜 형식:** 반드시 `YYYY-MM-DD` (예: `2026-12-31`). 존재하지 않는 날짜(`2026-02-30` 등)는 자동 차단됩니다.
- **참/거짓(Boolean):** `true` 또는 `false` 소문자 입력. 미확인 값은 **빈칸**(`null`)으로 둡니다.
- **숫자(가격·토큰):** 통화 기호(`$`, `₩`)나 쉼표(`,`) 없이 **순수 숫자**만 입력합니다 (예: `29000`, `19.99`). 음수 가격은 차단됩니다.
- **부가세(VAT) 이중 계산 방지:** `usd_base_price` 또는 각 지역 가격(`*_amount`)에 숫자를 입력했다면, 바로 옆 `*_vat_included` 셀에 반드시 `true` 또는 `false`를 입력해야 합니다.
- **미확인 데이터 원칙:** 공식 출처로 확인되지 않은 수치·설명은 추측하지 말고 **빈칸**으로 두고 `*_verification_status`를 `pending`으로 지정합니다.

---

## 3. 탭별 주요 컬럼 안내

### A. `tools` 탭 (도구별 1행)
- 기본: `id`, `slug`(소문자·숫자·하이픈), `name`, `category`(`general_assistant` | `ai_search` | `coding` | `multimodal` | `other`), `monetization_type`(`traffic_only` | `affiliate`), `last_verified`(`YYYY-MM-DD`), `verification_status`(`verified` | `pending`), `source_url`(전체 URL), `affiliate_url`(`traffic_only`일 때는 반드시 빈칸)
- 비교 축: `free_limits_*`, `paid_limits_*`, `api_breakeven_*`, `context_*`, `privacy_*`, `loc_*`, `cancel_*` (`cancel_rating`: `easy` | `moderate` | `hard` | 빈칸)
- **`change_log` 입력 규칙:** 한 줄에 1개 이력을 `YYYY-MM-DD || 영문 요약 || 한글 요약` 형식으로 입력합니다. 여러 건이면 같은 셀 안에서 줄바꿈(`Alt+Enter` / Mac `Option+Enter`)하세요. 이력이 없으면 빈칸으로 둡니다.

### B. `plans` 탭 (요금제별 1행)
- 기본: `tool_slug`(`tools` 탭의 `slug`와 정확히 일치), `plan_id`(고유 ID, 예: `chatgpt-plus-monthly`), `plan_name`(예: `Plus`), `billing_cycle`(`monthly` | `annual`), `usd_base_price`, `usd_vat_included`
- 공식 현지 가격: `us_web_*`, `us_ios_*`, `us_android_*`, `kr_web_*`, `kr_ios_*`, `kr_android_*`, `eu_web_*`, `eu_ios_*`, `eu_android_*`, `jp_web_*`, `jp_ios_*`, `jp_android_*`
- 통화 코드(`USD`, `KRW`, `EUR`, `JPY`)는 지역에 따라 스크립트가 자동 매핑하므로 시트에 별도 입력하지 않습니다.

### C. `discounts` 탭 (할인별 1행)
- `id`: 고유 ID (중복 금지)
- `tool_slug`: `tools` 탭의 `slug`와 정확히 일치해야 함
- `type`: `student` | `educator` | `nonprofit` | `startup` | `telecom_kr` | `card_kr` | `regional`
- `discount_kind`: `percent` | `fixed_amount` | `free_months` | `credit`
- `discount_value`: 양수 숫자 (`percent`는 `100` 이하). `verification_status`가 `verified`면 필수
- `currency`: `USD` | `KRW` | `EUR` | `JPY` (`fixed_amount`, `credit`이고 값이 있을 때 필수)
- **`applicable_plan_ids` (Stage 5-2 플랜 제한 필드 — 빈칸 금지!):**
  - `ALL` → 해당 도구의 **모든 개인 플랜**에 적용 (`null`)
  - `NONE` → **개인 플랜 미적용** (B2B/기업/비영리/API 전용, `[]`)
  - `plan-a|plan-b` → 지정된 `plan_id`에만 적용 (`|` 파이프로 구분, `plans` 탭에 실제 존재해야 함)
  - *실수 방지를 위해 빈칸으로 두면 동기화가 즉시 중단됩니다.*
- `stackable`: `true` | `false` (중복 적용 가능 여부, 필수)
- `expires_at`: `YYYY-MM-DD` (상시 할인은 **빈칸**)
- `regions`: `|`로 구분 (예: `KR|EU|JP`, 전 세계는 `GLOBAL`)
- `eligibility`, `source_url`, `last_verified`(`YYYY-MM-DD`), `verification_status`(`verified` | `pending`)

---

## 4. Google Sheets 탭별 CSV URL 발급 방법

1. Google Sheets 상단 메뉴에서 **파일 → 공유 → 웹에 게시**를 클릭합니다.
2. **링크** 탭에서:
   - 드롭다운 1: **전체 문서** 대신 **`tools`** 탭 선택
   - 드롭다운 2: **웹 페이지** 대신 **`쉼표로 구분된 값(.csv)`** 선택
3. **게시** 버튼을 누르고 생성된 URL(`https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv`)을 복사합니다.
4. 같은 방식으로 **`plans`**, **`discounts`** 탭의 CSV URL도 각각 복사합니다.
5. GitHub 저장소 **Settings → Secrets and variables → Actions → New repository secret**에 등록합니다:
   - `SHEETS_TOOLS_CSV_URL`
   - `SHEETS_PLANS_CSV_URL`
   - `SHEETS_DISCOUNTS_CSV_URL`

> 시트를 수정할 때마다 다시 게시할 필요는 없습니다. (자동 반영됩니다. 다만 Google 캐시 때문에 반영까지 1~5분 걸릴 수 있습니다.)

---

## 5. 오류 발생 시 확인 방법 (Zod Fail-Fast)

실수로 잘못된 값을 입력해도 기존 사이트 데이터(`src/data/*.json`)는 **절대 덮어쓰이지 않으며**, GitHub Actions 로그에 아래 형식으로 정확한 위치가 표시됩니다.

```text
[Sync Fail-Fast] Discounts Zod schema validation failed
  - [sheet=discounts | row=3 | column=expires_at] Expected valid ISO calendar date (YYYY-MM-DD)
```

로그에 적힌 **시트명(`sheet`), 행 번호(`row`, 헤더=1행 기준), 컬럼명(`column`)**만 수정하면 다음 실행에서 정상 반영됩니다.
