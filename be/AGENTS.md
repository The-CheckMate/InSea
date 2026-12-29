# 백엔드 (Spring Boot)

## 구조

`src/main/java/com/insea/` 아래를 기능별로 나눈다.

- `region/`: 지역, 관측소
- `weather/`: 예보, 관측, 물때
- `species/`: 어종, 금어기, AI 인식
- `auth/`: 소셜 로그인, 토큰
- `member/`: 회원, 내 통계
- `record/`: 낚시 기록, 사진
- `global/`: 공통 응답, 오류 처리, 설정

기능 폴더 안은 `controller`, `service`, `repository`, `entity`, `dto`로 나눈다.

## API

- 주소는 `/api/v1`로 시작한다.
- 응답은 `CommonResponse.ok(값)`, `CommonResponse.created(값)`으로 돌려준다. 돌려줄 값이 없으면 `CommonResponse.ok()`를 쓴다.
- 오류는 `throw new BusinessException(오류 코드)`로 알린다.
- 오류 코드는 기능마다 `ErrorCode`를 구현한 enum으로 만든다. 예: `SpeciesErrorCode.SPECIES_NOT_FOUND`
- 요청 값은 `@Min(value = 1, message = "마릿수는 1 이상이어야 합니다.")`처럼 검사한다. `message`는 사용자에게 그대로 보이므로 꼭 적는다.

## DB

- 테이블은 `src/main/resources/db/migration/`의 Flyway 파일로만 만들고 바꾼다. 이미 합친 파일은 고치지 않고 새 파일을 추가한다.
- 파일 이름에는 번호 대신 만든 날짜와 시각을 쓴다. 예: `V20261230143000__create_species.sql`
- DB가 필요한 테스트에는 `@Import(TestDatabase.class)`를 붙인다. 테스트용 DB가 따로 뜨므로 개발용 DB는 바뀌지 않는다.

## 작업

- 서버를 켜거나 테스트하기 전에 Docker Desktop을 켠다.
- 작업을 마치면 `./gradlew spotlessApply build`를 실행한다. 코드 모양을 정리하고 빌드와 테스트를 한다.
- 서버는 `./gradlew bootRun`으로 켠다. 개발용 DB도 함께 켜진다. API 문서는 http://localhost:8080/swagger-ui.html 에서 본다.
