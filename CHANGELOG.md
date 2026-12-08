# korean-business-day

## 5.0.0

### Major Changes

- f192d95: ESM 전용 패키지로 바꿉니다. CommonJS 빌드(`lib/cjs`)를 제거했습니다. CommonJS 에서는 Node.js 20.19 이상에서 `require()` 로 불러올 수 있습니다.
  
  - 빌드 결과물 경로가 `lib/esm` 에서 `lib` 로 바뀌었습니다. `exports` 로 노출한 진입점(`korean-business-day`)만 지원합니다.
  - `engines.node` 를 `>=20.19` 로 명시했습니다.
  - 빌드 대상을 ES2022 로 명시했습니다.

## 4.1.0

### Minor Changes

- b4c3701: 2027년 공휴일 정보 추가

### Patch Changes

- cb0b065: 실행 환경(브라우저 등)의 시간대와 무관하게 KST 기준으로 휴일/영업일을 계산하도록 수정

## 4.0.0

### Major Changes

- b238d94: 기간 내 공휴일 목록을 반환하는 getKoreanHolidaysInRange API 추가

### Minor Changes

- b238d94: 제헌절 공휴일 추가

## 3.8.0

### Minor Changes

- 35b37bb: 2026년 공휴일 정보 추가

## 3.7.0

### Minor Changes

- d351b07: 21대 대통령 선거 추가

## 3.6.0

### Minor Changes

- 14e7a81: 2025년 설 임시공휴일 반영

## 3.5.0

### Minor Changes

- 47d68d0: Adopt changesets

## 3.4.0

### Minor Changes

- 84a3def: 2025년 공휴일 정보 추가

## 3.3.0

### Minor Changes

- f2812f2: 2024년 국군의 날 임시공휴일 추가

## 3.2.0

### Minor Changes

- d94ea39: 2024년 공휴일 정보 추가

## 3.1.0

### Minor Changes

- f2c105a: 2023년 추석 임시공휴일 반영

## 3.0.0

### Major Changes

- 2e5268d: ESM 모듈 지원

## 2.2.0

### Minor Changes

- 5bb5c80: 2023년 부처님 오신날 대체공휴일 정보 추가

## 2.1.0

### Minor Changes

- a986381: 2023년 공휴일 정보 추가

## 2.0.0

### Major Changes

- 8172392: 공휴일 정보가 없는 해에도 기본적인 공휴일 체크는 가능하도록 함

## 1.3.0

### Minor Changes

- 00baf8b: 2022년 공휴일 정보 추가

## 1.2.0

### Minor Changes

- 772def3: 2021년 성탄절 대체공휴일 제거

## 1.1.0

### Minor Changes

- 9f12230: 2021년 대체공휴일 추가

## 1.0.0

### Major Changes

- 주 버전 올림
