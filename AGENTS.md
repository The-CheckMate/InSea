# InSea

바다 날씨와 금어기를 확인하고, 잡은 물고기를 도감으로 모으는 낚시 기록 앱이다.

## 구조

- `be/`: 백엔드 (Spring Boot). 작업 전에 `be/AGENTS.md`가 있으면 읽는다.
- `fe/`: 모바일 앱 (React Native). 작업 전에 `fe/AGENTS.md`가 있으면 읽는다.
- `docs/erd.md`: 테이블 구조. 엔티티, 쿼리, DB 변경 파일을 다루기 전에 읽는다.

## 작업 순서

1. 이슈를 먼저 만든다. 브랜치가 필요하면 기능명을 꼭 적는다. 비우면 브랜치가 생기지 않는다.
2. 이슈에 적은 기능명으로 브랜치가 자동으로 생긴다. 새로 만들지 말고 그 브랜치에서 작업한다. 예: `feat/12-species-search`
3. 커밋 메시지와 PR 제목은 영어로 쓰고 feat, fix, refactor, docs, chore 중 하나로 시작한다. 예: `feat: add species search API`
4. PR을 올리기 전에 `insea-review` skill로 바뀐 코드를 검토한다.
5. PR은 `develop`으로 올리고, 본문에 `Closes #이슈번호`를 적는다.

## 반복되는 실수

같은 실수를 막을 때는 코드 구조, lint, 테스트로 막을 수 있는지 먼저 보고, 안 될 때만 `docs/review.md`에 추가한다.
