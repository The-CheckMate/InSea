# ERD

> 이름은 API 명세서 기준 · DB는 Supabase(PostgreSQL)

## 정할 것

- [ ] **같은 어종을 한 마리씩 따로 기록할지** (제안: 어종당 한 줄, 길이는 가장 큰 것)
- [ ] **지난 날씨의 맑음·흐림 기준** (제안: 아래 "지난 날씨 집계 기준")
- [ ] **사진 업로드가 끝났는지 확인하는 방법** (제안: 기록을 저장할 때 서버가 R2에서 확인)
- [ ] **카카오와 구글로 각각 로그인한 같은 사람을 한 회원으로 연결할지** (제안: 처음에는 별개 회원)
- [ ] **도감 첫 화면:** 등록된 어종 전부 / 낚시로 자주 잡는 어종만 (나머지는 검색)

나중에 정할 것: AI 인식 기능을 만들 때, AI가 제시한 후보를 기록으로 남길지

## 한눈에 보기

```mermaid
erDiagram
    member ||--o{ fishing_record : "기록한다"
    region ||--o{ fishing_record : "잡은 장소"
    fishing_record ||--|{ record_catch : "잡은 어종"
    species ||--o{ record_catch : "어종"
    species ||--o{ fishing_restriction : "금어기"
    species ||--o{ species_alias : "다른 이름"
    region }o--o| station : "가까운 관측소"
    station ||--o{ observation : "관측값"
    station ||--o{ tide_event : "물때"
    region ||--o{ hourly_forecast : "시간별 예보"
    region ||--o{ daily_forecast : "일별 예보"
```

| 구분 | 테이블 | 저장하는 것 |
|---|---|---|
| 회원 | `member` | 닉네임, 프로필 사진, 기본 지역 |
| 회원 | `social_account` | 연결된 소셜 계정 (카카오, 구글) |
| 회원 | `refresh_token` | 앱을 다시 열어도 로그인이 유지되게 하는 토큰 |
| 기록 | `fishing_record` | 낚시 1건: 날짜, 장소, 사진, 메모 |
| 기록 | `record_catch` | 그날 잡은 어종별 마릿수, 길이 |
| 기록 | `photo` | R2에 올린 사진 |
| 기록 | `file_deletion` | R2에서 지워야 할 파일 목록 |
| 어종 | `species` | 어종 정보. 국내 어종을 미리 최대한 많이 등록 |
| 어종 | `species_alias` | 어종의 다른 이름 (조피볼락 = 우럭) |
| 어종 | `fishing_restriction` | 금어기, 크기 제한 |
| 지역 | `region` | 화면에서 고르는 지역 |
| 지역 | `station` | 부이, 조위, 기상 관측소 |
| 날씨 | `observation` | 관측값: 지금 바다, 최근 3일, 지난 날씨 |
| 날씨 | `hourly_forecast` | 시간별 예보 |
| 날씨 | `daily_forecast` | 일별 예보 |
| 날씨 | `tide_event` | 물때: 만조와 간조 시각 |

## 공통 규칙

- 날짜와 시간은 모두 `TIMESTAMPTZ`. 날짜로 묶을 때는 한국 시간(`Asia/Seoul`)으로 바꿔 계산
- 아래 그림의 `nullable`은 비워 둘 수 있다는 뜻

## 회원과 기록

```mermaid
erDiagram
    member ||--|{ social_account : ""
    member ||--o{ refresh_token : ""
    member ||--o{ photo : ""
    member ||--o{ fishing_record : ""
    photo |o--o| fishing_record : ""
    fishing_record ||--|{ record_catch : ""

    member {
        bigint id PK
        varchar nickname
        varchar profile_image_key "nullable"
        bigint default_region_id FK "nullable"
        timestamptz created_at
        timestamptz updated_at
    }
    social_account {
        bigint id PK
        bigint member_id FK
        varchar provider "KAKAO, GOOGLE"
        varchar provider_user_id
        timestamptz created_at
    }
    refresh_token {
        bigint id PK
        bigint member_id FK
        varchar token_hash UK
        timestamptz expires_at
    }
    photo {
        bigint id PK
        bigint member_id FK
        varchar file_key UK "R2 경로"
        varchar upload_status "PENDING, UPLOADED"
        bigint file_size "바이트, nullable"
        timestamptz created_at
    }
    fishing_record {
        bigint id PK
        bigint member_id FK
        bigint region_id FK
        bigint photo_id FK "UK, nullable"
        timestamptz fished_at
        varchar memo "nullable"
        timestamptz created_at
        timestamptz updated_at
    }
    record_catch {
        bigint id PK
        bigint record_id FK
        bigint species_id FK
        int quantity "모르면 null"
        decimal length_cm "가장 큰 것, nullable"
    }
    file_deletion {
        bigint id PK
        varchar file_key UK "지울 파일"
        int attempt_count "시도한 횟수"
        timestamptz next_attempt_at "다음 시도 시각"
        timestamptz created_at
    }
```

**예시:** 우럭 2마리와 광어 1마리를 잡은 날은 `fishing_record` 1줄, `record_catch` 2줄로 저장

| 지킬 것 | DB에 거는 조건 |
|---|---|
| **다른 회원의 사진을 연결하지 못함** | `photo`에 UK(`id`, `member_id`), `fishing_record`의 (`photo_id`, `member_id`)가 이를 참조하는 FK |
| 마릿수와 길이는 0보다 큼 | CHECK(`quantity > 0`), CHECK(`length_cm > 0`) |
| 한 기록에 같은 어종은 한 줄 (제안) | UK(`record_id`, `species_id`) |
| 같은 소셜 계정으로 두 번 가입하지 못함 | UK(`provider`, `provider_user_id`) |

**사진 올리기**
1. 앱이 사진 등록을 요청하면 `photo`를 `PENDING`으로 만들고 업로드 주소를 줌
2. 앱이 R2에 사진을 올림
3. 기록을 저장할 때 서버가 R2에 파일이 있는지 확인하고 `UPLOADED`와 용량을 저장
4. 하루가 지나도 기록에 연결되지 않은 사진은 삭제 (기간은 제안)

**탈퇴와 사진 삭제**
1. 지울 파일 경로를 `file_deletion`에 넣고 회원과 기록을 삭제 (한 트랜잭션)
2. 서버가 주기적으로 R2 파일을 삭제하고, 성공하면 그 줄을 지움
3. 실패하면 줄이 남아 있으므로 나중에 다시 시도

회원이 지워져도 목록이 남아야 하므로 `file_deletion`은 `member`와 연결하지 않음

**통계는 테이블 없이 계산**

| 화면에 보이는 숫자 | 계산 방법 |
|---|---|
| 잡은 수 | `quantity` 합계 (null 제외) |
| 모은 어종 | 서로 다른 `species_id` 수 |
| 출조 일수 | 한국 날짜로 바꾼 `fished_at`의 서로 다른 날짜 수 |
| 최대 길이 | `length_cm` 최댓값 |

## 어종과 금어기

국내 어종을 **미리 최대한 많이 등록**해 두고, 회원은 기록할 때 그중에서 선택

```mermaid
erDiagram
    species ||--o{ species_alias : ""
    species ||--o{ fishing_restriction : ""

    species {
        bigint id PK
        varchar korean_name UK "조피볼락"
        varchar scientific_name UK "학명, nullable"
        text identification "구별하는 법, nullable"
        text habitat "서식지, nullable"
        varchar image_key "nullable"
        varchar image_source "사진 출처, nullable"
    }
    species_alias {
        bigint id PK
        bigint species_id FK
        varchar name "우럭"
    }
    fishing_restriction {
        bigint id PK
        bigint species_id FK
        varchar restriction_type "CLOSED_SEASON, MIN_SIZE"
        varchar sea_area "서해 등, nullable"
        varchar sido "nullable"
        char(4) start_md "MMDD, nullable"
        char(4) end_md "MMDD, nullable"
        decimal min_size "nullable"
        varchar size_unit "CM, G, nullable"
        varchar size_basis "전장, 체장 등, nullable"
        date effective_from "규정 시작일"
        date effective_to "규정 종료일, nullable"
        varchar source "근거 고시"
    }
```

- 필수는 이름뿐. 설명과 사진이 없는 어종도 먼저 등록하고 나중에 채움
- `우럭`으로 검색해도 `조피볼락`이 나옴
- 중복 방지(UK): `species`는 이름과 학명, `species_alias`는 `species_id` + `name`
- 해를 넘기는 금어기는 시작이 끝보다 큼 (예: `1201` ~ `0131`)
- `sea_area`와 `sido`가 모두 null이면 전국 적용

| 컬럼 | 뜻 | 예 |
|---|---|---|
| `start_md`, `end_md` | 매년 못 잡는 기간 | 매년 5월 1일 ~ 5월 31일 |
| `effective_from`, `effective_to` | 이 규정이 유효한 기간 | 2026년 1월 1일부터, 종료일은 아직 없음 |

규정이 바뀌면 기존 줄의 `effective_to`를 채우고 새 줄을 추가

## 지역과 날씨

```mermaid
erDiagram
    station |o--o{ region : ""
    station ||--o{ observation : ""
    station ||--o{ tide_event : ""
    region ||--o{ hourly_forecast : ""
    region ||--o{ daily_forecast : ""

    region {
        bigint id PK
        varchar name "덕적도"
        varchar sido "인천"
        varchar sigungu "옹진군"
        varchar sea_area "서해, 남해, 동해, 제주"
        decimal latitude
        decimal longitude
        int grid_x "단기예보 격자"
        int grid_y "단기예보 격자"
        varchar mid_land_code "중기예보, nullable"
        varchar mid_temp_code "중기예보, nullable"
        varchar mid_sea_code "중기예보, nullable"
        bigint buoy_station_id FK "nullable"
        bigint tide_station_id FK "nullable"
        bigint weather_station_id FK "nullable"
    }
    station {
        bigint id PK
        varchar provider "제공 기관"
        varchar code "관측소 번호"
        varchar name "덕적도 부이"
        varchar station_type "BUOY, TIDE, WEATHER"
        decimal latitude
        decimal longitude
    }
    observation {
        bigint id PK
        bigint station_id FK
        timestamptz observed_at
        decimal wave_height "nullable"
        decimal water_temperature "nullable"
        varchar wind_direction "nullable"
        decimal wind_speed "nullable"
        decimal air_temperature "nullable"
        decimal precipitation "1시간 강수량 mm, nullable"
        int cloud_amount "전운량 0~10, nullable"
    }
    hourly_forecast {
        bigint id PK
        bigint region_id FK
        timestamptz forecast_at "예보 시각"
        varchar sky "맑음, 구름많음, 흐림, 비 등"
        decimal temperature "nullable"
        int precipitation_probability "강수 확률 %, nullable"
        decimal wave_height "nullable"
        varchar wind_direction "nullable"
        decimal wind_speed "nullable"
        timestamptz issued_at "발표 시각"
    }
    daily_forecast {
        bigint id PK
        bigint region_id FK
        date forecast_date
        varchar period "ALL, AM, PM"
        varchar sky
        decimal temp_min "nullable"
        decimal temp_max "nullable"
        decimal wave_min "nullable"
        decimal wave_max "nullable"
        timestamptz issued_at "발표 시각"
    }
    tide_event {
        bigint id PK
        bigint station_id FK
        timestamptz occurred_at
        varchar tide_type "HIGH, LOW"
        int height_cm "nullable"
    }
```

- 한 지역은 부이, 조위, 기상 관측소를 하나씩 연결하고, 여러 지역이 같은 관측소를 함께 쓸 수 있음

| 테이블 | 중복 방지(UK) |
|---|---|
| `region` | 시도 + 시군구 + 이름 |
| `station` | `provider` + `code` |
| `observation` | `station_id` + `observed_at` |
| `hourly_forecast` | `region_id` + `forecast_at` |
| `daily_forecast` | `region_id` + `forecast_date` + `period` |
| `tide_event` | `station_id` + `occurred_at` |

### 날씨 저장 방식: 관측, 예보, 물때를 모두 DB에 저장

1. 서버가 주기적으로 외부 API에서 값을 받아 DB에 저장
2. 같은 시각의 값이 이미 있으면 새 값으로 덮어씀
3. 앱은 외부 API가 아니라 **DB에 저장된 값**을 봄

| 데이터 | 저장 단위 | 지우는 때 (제안) |
|---|---|---|
| 관측값 | 관측소별 1시간 | 화면에 필요한 3일이 지나면 |
| 시간별 예보 | 지역별 1시간 또는 3시간 | 그날이 지나면 |
| 일별 예보 | 지역별 하루 또는 오전, 오후 | 그날이 지나면 |
| 물때 | 관측소별 만조, 간조 | 그날이 지나면 |

- **외부 API가 멈추면** 마지막으로 저장한 값을 그대로 보여 주고, 예보는 `issued_at`(발표 시각)을 함께 표시. 지우는 때가 지나 값이 없으면 "정보 없음"으로 표시
- **지난 데이터는 꼭 지워야 함.** 지우면 전체 약 8MB, 관측값을 계속 쌓으면 1년에 약 350MB (지역과 관측소 200개씩, 한 줄 200바이트로 어림). Supabase 무료 한도는 500MB
- 배포 중에는 서버 두 개가 함께 켜지므로, 수집은 한 서버만 실행. ShedLock을 쓰면 잠금용 테이블 1개가 추가됨
- 일출과 일몰은 저장하지 않고 좌표와 날짜로 계산

### 지난 날씨 집계 기준 (제안)

하루는 한국 시간 00시부터 24시까지이고, 오늘은 지금까지 받은 값으로 계산

| 화면 | 계산 방법 | 관측소 |
|---|---|---|
| 최저, 최고 기온 | `air_temperature` 최솟값, 최댓값 | 기상 |
| 평균 수온 | `water_temperature` 평균 | 부이 |
| 최고 파고 | `wave_height` 최댓값 | 부이 |
| 강수량 | `precipitation` 합계 | 기상 |
| 날씨 상태 | 강수량이 0보다 크면 비. 아니면 평균 전운량을 반올림해 0~5 맑음, 6~8 구름많음, 9~10 흐림 | 기상 |

- 값이 하나도 없으면 0이 아니라 "정보 없음"으로 표시
- 확인 필요: 전운량을 주는 관측소가 충분한지, 비와 눈을 어떻게 구분할지
