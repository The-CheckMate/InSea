// InSea 디자인 기준값
// 피그마 "InSea / 디자인 기준" 페이지와 이름, 값을 똑같이 맞춘다. 값을 바꿀 때는 피그마를 먼저 고친다.

export const colors = {
  // 기본
  primary: '#195DE5', // 주요 버튼, 링크, 재시도 버튼
  primarySoft: '#E8F1FF', // 안내 배경, 보조 버튼
  selectedDate: '#DEEBFF', // 선택한 날짜 배경
  background: '#F3F7FD', // 화면 바탕, 입력 영역
  surface: '#FFFFFF', // 카드, 입력창
  border: '#DFE7F2', // 테두리, 구분선

  // 글자와 상태
  text: '#112744', // 제목, 본문
  textSecondary: '#546B86', // 보조 설명, 단위, 제공되지 않는 값
  textOnPrimary: '#FFFFFF', // 버튼 글자
  icon: '#74869C', // 비활성 메뉴, 아이콘
  skeleton: '#DDE7F4', // 로딩 중인 자리
  warning: '#915509', // 갱신 지연 안내
  danger: '#C93A2E', // 오류, 삭제 확인

  // 해양 날씨
  waveLine: '#3482F6', // 파고 그래프 선
  wavePoint: '#4594FD', // 일반 파고 지점
  waveFill: '#EAF4FF', // 파고 선 아래 채움
  waterTemperature: '#007B80', // 수온 강조
  rain: '#536FB9', // 강수량 수치 (mm)
  rainBar: '#88BDFB', // 강수 확률 막대 (%)
} as const;

// app.json의 expo-font 설정에 적은 이름과 같아야 한다.
export const fontFamily = 'NotoSansKR';

export const fontSize = {
  xs: 12, // 시각, 출처, 하단 메뉴
  sm: 14, // 보조 설명, 예보 수치
  md: 16, // 본문, 입력값, 버튼
  lg: 18, // 카드 제목, 섹션 제목
  xl: 20, // 주요 수치, 예보 상단 제목
  xxl: 24, // 화면 제목, 어종 이름
} as const;

export const lineHeight = {
  xs: 18,
  sm: 21,
  md: 24,
  lg: 27,
  xl: 30,
  xxl: 34,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  bold: '700',
} as const;

export const spacing = {
  xxs: 4, // 아이콘과 글자
  xs: 8, // 관련 요소
  sm: 12, // 카드 사이
  md: 16, // 화면 좌우 여백, 카드 안쪽 여백
  lg: 20, // 주요 요소
  xl: 24, // 섹션 간격
  xxl: 32, // 큰 영역 구분
} as const;

export const radius = {
  sm: 10, // 입력창, 작은 버튼
  md: 16, // 주요 버튼, 선택 영역
  lg: 20, // 카드, 모달
  full: 999, // 선택 시간, 원형
} as const;

export const borderWidth = {
  sm: 1, // 입력창 테두리, 구분선
  md: 2, // 선택하거나 펼친 카드, 점선, 체크박스
} as const;

export const size = {
  button: 56, // 주요 버튼 높이
  input: 52, // 입력창, 검색창 높이
  compactInputHeight: 36, // 작은 입력창 높이
  compactInputWidth: 120, // 작은 입력창 너비
  icon: 24,
  topBar: 70, // 상단 바 높이
  tabBar: 73, // 하단 메뉴 높이
  touch: 44, // 누를 수 있는 영역의 최소 크기
} as const;

// 파고 그래프
export const chart = {
  stepHourly: 48, // 1시간 예보의 시각 간격
  stepThreeHourly: 60, // 3시간 예보의 시각 간격
  edgePadding: 24, // 양끝 여백
  selectedHeight: 28, // 선택한 시간의 배경 높이
  pointSize: 8,
  selectedPointSize: 12,
} as const;
