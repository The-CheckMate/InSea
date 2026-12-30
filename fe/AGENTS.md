# 앱 (React Native, Expo)

## 구조

- `src/app/`: 화면 주소. 파일 이름이 곧 주소이며, 화면을 연결만 하고 내용은 쓰지 않는다.
- `src/features/기능/`: 화면 내용. 화면은 `screens/`, 그 기능에서만 쓰는 컴포넌트는 `components/`, 그 기능의 서버 요청은 `api.ts`에 둔다.
- `src/components/`: 여러 기능이 함께 쓰는 컴포넌트
- `src/theme/`: 색, 크기, 글자 크기, 여백, 둥글기, 테두리 굵기
- `src/api/`: 서버 요청 공통 코드 (주소, 로그인 토큰, 오류 처리)
- 다른 기능 폴더의 컴포넌트를 직접 가져오지 않는다. 함께 쓰게 되면 `src/components/`로 옮긴다.

## 디자인

- 색, 크기, 글자 크기, 여백, 둥글기, 테두리 굵기는 직접 쓰지 않고 `src/theme`의 값을 쓴다.
- 필요한 값이 없으면 마음대로 추가하지 말고 먼저 물어본다. 값을 바꿀 때는 피그마를 먼저 고친다.
- 화면을 만들기 전에 `src/components`에 쓸 수 있는 공통 컴포넌트가 있는지 확인한다.
- 글자는 `Text` 대신 `AppText`로 쓴다. 그래야 앱 글꼴이 적용된다.
- 아이콘은 Phosphor(`phosphor-react-native`)만 쓴다.
- 불러오는 중, 값이 없음, 오류 화면을 함께 만든다.

## 작업

- 라이브러리는 `npx expo install 이름`으로 추가한다. Expo 버전에 맞는 버전이 설치된다.
- `package-lock.json`은 함께 커밋한다. 충돌이 나면 `package.json`을 먼저 정리하고, `git checkout origin/develop -- package-lock.json` 후 `npm install`을 실행한다. 지우고 새로 만들지 않는다.
- `android/`는 `app.json`으로 자동 생성되므로 직접 고치지 않는다. 설정은 `app.json`에서 바꾼다.
- 작업을 마치면 `npm run check`를 실행한다. 코드 모양은 `npm run format`으로 정리한다.
