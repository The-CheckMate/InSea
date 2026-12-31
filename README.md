# InSea

바다 날씨와 금어기를 확인하고, 잡은 물고기를 도감으로 모으는 낚시 기록 앱입니다.

| 폴더 | 내용 |
|---|---|
| `fe/` | 안드로이드 앱 (React Native, Expo) |
| `be/` | 서버 (Spring Boot) |
| `docs/` | ERD, 코드 검토 기준 |

## 개발 시작하기

처음 한 번은 순서대로 따라 합니다. Windows에서는 PowerShell을 씁니다.

| 순서 | 할 일 | 이렇게 되면 성공 |
|---|---|---|
| 1 | [저장소 받기](#저장소-받기) | `InSea` 폴더가 생김 |
| 2 | [앱 실행하기](#앱-실행하기) | 에뮬레이터나 휴대폰에 하단 탭 5개가 있는 앱이 열림 |
| 3 | [서버 실행하기](#서버-실행하기) | 브라우저에서 API 문서 화면이 열림 |
| 4 | [작업하고 PR 올리기](#작업하고-pr-올리기) | 맡은 이슈의 PR을 `develop`에 합침 |

### 저장소 받기

```bash
git clone https://github.com/The-CheckMate/InSea.git
cd InSea
```

Windows에서는 `C:\Users\사용자이름`처럼 짧은 경로에서 받습니다. 경로가 길면 앱 빌드가 실패할 수 있습니다.

### 비밀 값

지금은 앱과 서버를 실행하는 데 필요한 비밀 값이 없습니다. 개발용 DB의 비밀번호는 내 컴퓨터에서만 쓰는 값이라 저장소에 들어 있습니다.

API 키처럼 비밀 값이 필요해지면 그 값을 관리하는 팀원에게 직접 받습니다. 이 저장소는 누구나 볼 수 있으므로 코드, 이슈, PR에 적지 않습니다.

## 앱 실행하기

### 준비

- [Node.js](https://nodejs.org) 24
- Java 17 (JDK)
- [Android Studio](https://developer.android.com/studio). SDK Manager에서 SDK Platform 37.0과 Build-Tools 37.0.0을 설치합니다.
- 에뮬레이터, 또는 USB 디버깅을 켠 안드로이드 휴대폰

#### Java 17 설치와 환경 변수

`JAVA_HOME`은 Java 17 폴더를, `ANDROID_HOME`은 Android SDK 폴더를 가리켜야 합니다. 이미 Java 17이 있으면 설치는 건너뜁니다. 설정한 뒤에는 터미널을 새로 엽니다.

**macOS:** [Homebrew](https://brew.sh/ko/)로 Java 17을 설치합니다.

```bash
brew install --cask zulu@17
```

`~/.zshrc`에 아래 내용을 추가합니다.

```bash
export JAVA_HOME=/Library/Java/JavaVirtualMachines/zulu-17.jdk/Contents/Home
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
```

**Windows:** 아래 명령으로 Java 17을 설치합니다. `JAVA_HOME`은 자동으로 설정되며, 새 PowerShell에서 `echo $env:JAVA_HOME`으로 확인합니다.

```powershell
winget install Microsoft.OpenJDK.17
```

"시스템 환경 변수 편집"을 열어 사용자 변수를 바꿉니다.

- `ANDROID_HOME`을 새로 만들고 `%LOCALAPPDATA%\Android\Sdk`를 적습니다.
- 원래 있는 `Path`를 편집해 `%LOCALAPPDATA%\Android\Sdk\platform-tools`를 한 줄 추가합니다. 기존 값은 지우지 않습니다.

SDK 폴더가 다르면 Android Studio의 SDK Manager에 나오는 경로를 적습니다.

#### Windows에서 한 번만 하는 설정

하지 않으면 `Filename longer than 260 characters` 에러로 빌드가 실패합니다. macOS는 필요 없습니다.

1. PowerShell을 관리자 권한으로 열고 긴 경로를 켭니다.

   ```powershell
   New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
   ```

2. Android Studio의 SDK Manager > SDK Tools에서 "Show Package Details"를 켜고 CMake 3.31.6을 설치합니다.
3. `C:\Users\사용자이름\.gradle\gradle.properties`에 아래 한 줄을 추가합니다. 파일이 없으면 새로 만듭니다.

   ```properties
   android.cmakeVersion=3.31.6
   ```

이미 빌드에 실패했다면 `fe/android` 폴더를 지우고 다시 실행합니다. 그래도 같은 에러가 나면 컴퓨터를 다시 시작합니다.

자세한 설명: [Expo 문서](https://docs.expo.dev/troubleshooting/windows-long-paths/)

### 실행

```bash
cd fe
npm ci
npm run android
```

처음에는 앱 전체를 빌드하므로 오래 걸립니다. 다음부터도 같은 명령을 쓰며, 바뀐 부분만 빌드해 더 빨리 끝납니다.
라이브러리나 `app.json`을 바꿨을 때는 `npx expo prebuild --clean`을 먼저 실행합니다.

예전 InSea가 설치된 휴대폰에서는 서명이 달라 설치되지 않습니다. 예전 앱을 먼저 지웁니다.

### 앱 검사

```bash
npm run check    # lint, 타입, 코드 모양 검사
npm run format   # 코드 모양 정리
```

PR을 올리면 GitHub에서 같은 검사를 하고, 화면 코드가 앱으로 묶이는지도 확인합니다.

안드로이드 앱 빌드는 시간이 오래 걸려 아래 경우에만 실행합니다. 만들어진 테스트용 앱은 **Actions > Build Android app**의 실행 기록에서 7일 동안 받을 수 있습니다.

- 라이브러리, `app.json`, `assets/`, 빌드 설정을 바꾼 PR
- `fe/`를 바꾼 PR을 `develop`에 합친 뒤

## 서버 실행하기

### 준비

- [Docker Desktop](https://www.docker.com/products/docker-desktop/). 개발용 DB를 띄우는 데 씁니다.
- Java 17 이상. 앱을 실행하려고 설치한 Java 17이면 됩니다. 서버가 쓰는 Java 25는 없으면 자동으로 내려받습니다.

### 실행

Docker Desktop을 먼저 켠 뒤, 새 터미널의 `InSea` 폴더에서 실행합니다. 개발용 DB도 함께 켜집니다.

```bash
cd be
./gradlew bootRun
```

터미널에 `Started InSeaApplication`이 나오면 성공입니다. 켜져 있는 동안 `80% EXECUTING`에서 멈춰 보이는 것은 정상입니다. 끌 때는 `Ctrl + C`를 누릅니다.

API 문서는 http://localhost:8080/swagger-ui.html 에서 봅니다.

`failed to connect to the docker API` 에러가 나면 Docker Desktop이 꺼져 있는 것입니다.

### 서버 검사

Docker Desktop을 켠 뒤 실행합니다.

```bash
./gradlew spotlessApply   # 코드 모양 정리
./gradlew build           # 코드 모양 검사, 빌드, 테스트
```

PR을 올리면 GitHub에서 같은 검사를 합니다.

## 작업하고 PR 올리기

1. **이슈 만들기:** GitHub의 **Issues > New issue > 작업**에서 만듭니다. 이미 있는 이슈를 맡았다면 넘어갑니다. 코드를 바꾸는 작업이면 "기능명"을 꼭 적습니다. 예: `species-search`
2. **브랜치로 이동하기:** 기능명을 적으면 브랜치가 자동으로 생깁니다. 이름은 이슈 오른쪽의 **Development**에서 확인합니다.

   ```bash
   git fetch
   git switch feat/12-species-search
   ```

3. **작업하고 커밋하기:** 커밋 메시지는 영어로 쓰고 `feat`, `fix`, `refactor`, `docs`, `chore` 중 하나로 시작합니다. 예: `feat: add species search API`
4. **검사하기:** 바꾼 쪽의 검사를 실행합니다. ([앱](#앱-검사), [서버](#서버-검사))
5. **AI로 검토하기:** Claude Code에서는 `/insea-review`, Codex에서는 `$insea-review`를 실행합니다.
6. **PR 올리기:** `git push`를 한 뒤 `develop`으로 PR을 올립니다. 제목은 커밋 메시지와 같은 형식으로 씁니다. 이슈 번호는 자동으로 채워집니다.
7. **합치기:** 자동 검사가 통과했는지, 코드래빗이 남긴 의견이 있는지 확인하고 **Squash and merge**로 합칩니다. 합치면 이슈가 자동으로 닫힙니다.

DB, API 형식, 로그인, 공통 컴포넌트, 배포 설정을 바꿨다면 합치기 전에 팀원 1명에게 확인받습니다.
