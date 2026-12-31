# InSea

바다 날씨와 금어기를 확인하고, 잡은 물고기를 도감으로 모으는 낚시 기록 앱입니다.

| 폴더 | 내용 |
|---|---|
| `fe/` | 안드로이드 앱 (React Native, Expo) |
| `be/` | 서버 (Spring Boot) |
| `docs/` | ERD, 코드 검토 기준 |

## 앱 실행하기

### 준비

- [Node.js](https://nodejs.org) 24
- Java 17 (JDK)
- [Android Studio](https://developer.android.com/studio). SDK Manager에서 SDK Platform 37.0과 Build-Tools 37.0.0을 설치합니다.
- Android Studio의 Virtual Device Manager에서 만든 에뮬레이터, 또는 USB 디버깅을 켠 안드로이드 휴대폰

#### Java와 환경 변수 설정

| | macOS | Windows |
|---|---|---|
| Java 17 설치 | `brew install --cask zulu@17` | `winget install Microsoft.OpenJDK.17` |
| `JAVA_HOME` | `$(/usr/libexec/java_home -v 17)` | 설치할 때 자동으로 설정됨 |
| `ANDROID_HOME` | `$HOME/Library/Android/sdk` | `%LOCALAPPDATA%\Android\Sdk` |
| 적는 곳 | `~/.zshrc`에 `export 이름=값` | "시스템 환경 변수 편집"의 사용자 변수 |

설정한 뒤 터미널을 새로 엽니다.

출처: [Expo 문서](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=simulated&mode=development-build&buildEnv=local)

#### Windows에서 한 번만 하는 설정

하지 않으면 `Filename longer than 260 characters` 에러로 빌드가 실패합니다. 260자 제한은 Windows에만 있어 macOS는 필요 없습니다.

1. PowerShell을 관리자 권한으로 열고 긴 경로를 켭니다.

   ```powershell
   New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
   ```

2. Android Studio의 SDK Manager > SDK Tools에서 "Show Package Details"를 켜고 CMake 3.31.6을 설치합니다.
3. `C:\Users\사용자이름\.gradle\gradle.properties`에 아래 한 줄을 추가합니다. 파일이 없으면 새로 만듭니다.

   ```properties
   android.cmakeVersion=3.31.6
   ```

저장소는 `C:\Users\사용자이름\InSea`처럼 짧은 경로에 받습니다. 이미 빌드에 실패했다면 `fe/android` 폴더를 지우고 다시 실행합니다. 그래도 같은 에러가 나면 컴퓨터를 다시 시작합니다.

출처: [Expo 문서](https://docs.expo.dev/troubleshooting/windows-long-paths/)

### 실행

```bash
cd fe
npm ci
npm run android
```

하단에 홈, 금어기, 기록, 도감, 내 정보 탭이 보이면 성공입니다. 서버도 함께 켜려면 새 터미널을 엽니다.

처음에는 앱 전체를 빌드하므로 오래 걸립니다. 라이브러리나 `app.json`을 바꿨을 때는 `npx expo prebuild --clean`을 먼저 실행합니다.

예전 InSea가 설치된 휴대폰에서는 서명이 달라 설치되지 않습니다. 예전 앱을 먼저 지웁니다.

### 검사

```bash
npm run check    # lint, 타입, 코드 모양 검사
npm run format   # 코드 모양 정리
```

`develop`에 합친 앱은 GitHub의 **Actions > Build Android app**에서 7일 동안 내려받을 수 있습니다.

## 서버 실행하기

### 준비

- [Docker Desktop](https://www.docker.com/products/docker-desktop/). 개발용 DB를 띄우는 데 씁니다.
- Java 17 이상. 앱을 실행하려고 설치한 Java 17이면 됩니다. 서버가 쓰는 Java 25는 없으면 자동으로 내려받습니다.

### 실행

Docker Desktop을 먼저 켠 뒤 실행합니다. 개발용 DB도 함께 켜집니다.

```bash
cd be
./gradlew bootRun
```

터미널에 `Started InSeaApplication`이 나오면 성공입니다. 켜져 있는 동안 `80% EXECUTING`에서 멈춰 보이는 것은 정상입니다. 끌 때는 `Ctrl + C`를 누릅니다.

API 문서는 http://localhost:8080/swagger-ui.html 에서 봅니다.

`failed to connect to the docker API` 에러가 나면 Docker Desktop이 꺼져 있는 것입니다.

### 검사

Docker Desktop을 켠 뒤 실행합니다.

```bash
./gradlew spotlessApply   # 코드 모양 정리
./gradlew build           # 코드 모양 검사, 빌드, 테스트
```

## PR 올리기 전에

바뀐 코드를 AI로 검토합니다. 버그, 보안, 데이터 문제를 찾아 알려줍니다.

- Claude Code: `/insea-review`
- Codex: `$insea-review`
