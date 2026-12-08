---
'korean-business-day': major
---

ESM 전용 패키지로 바꿉니다. CommonJS 빌드(`lib/cjs`)를 제거했습니다. CommonJS 에서는 Node.js 20.19 이상에서 `require()` 로 불러올 수 있습니다.

- 빌드 결과물 경로가 `lib/esm` 에서 `lib` 로 바뀌었습니다. `exports` 로 노출한 진입점(`korean-business-day`)만 지원합니다.
- `engines.node` 를 `>=20.19` 로 명시했습니다.
- 빌드 대상을 ES2022 로 명시했습니다.
