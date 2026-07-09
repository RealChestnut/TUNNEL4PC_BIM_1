# 폴더 구조 적정성 분석

이 문서는 현재 `tunnel4pc_bim_1` 구조가 좋은 구조인지, 앞으로 어떤 방향으로 개선하면 좋은지 분석합니다. 구조 자체의 목록은 `docs/FOLDER_STRUCTURE.md`를 기준으로 봅니다.

## 1. 결론

현재 구조는 MVP 단계에서는 충분히 적절합니다.

특히 `domain`, `viewer`, `sample-data`가 분리되어 있어 계산 로직, 시각화 로직, 샘플 데이터가 완전히 뒤섞이지 않았습니다. 작은 React + TypeScript 프로토타입으로는 이해하기 쉽고, 변경할 위치도 비교적 명확합니다.

다만 장기적으로 최선의 구조는 아닙니다. 실제 업로드, 검증 UI, 공정 편집, BIM/CSV export, 여러 프로젝트 관리 기능이 들어오면 `App.tsx`와 `src/domain`이 빠르게 커질 가능성이 큽니다.

요약하면 다음과 같습니다.

- 현재 MVP: 좋은 구조
- 기능 확장 초기: 약간의 분리 필요
- 제품화 단계: feature/data/viewer/domain 계층 재정리 필요

## 2. 현재 구조의 좋은 점

### 도메인 로직 분리

`src/domain/`에 geometry, schedule, validation, type 정의가 모여 있습니다. 이 구조는 UI와 무관하게 핵심 계산을 테스트할 수 있다는 장점이 있습니다.

현재 `schedule.test.ts`도 이 방향과 잘 맞습니다. 터널 시공 task 생성, 시간별 상태, 검증 로직이 화면 렌더링과 분리되어 있으므로 회귀 테스트를 만들기 쉽습니다.

### 뷰어 컴포넌트 분리

`src/viewer/`에 3D 장면, 평면/종단 뷰, 단면 뷰가 모여 있습니다. `App.tsx`가 전체 상태를 넘기고, viewer 컴포넌트가 렌더링을 담당하는 방식이라 현재 규모에서는 읽기 쉽습니다.

### 샘플 데이터 분리

`src/sample-data/sampleProject.ts`가 별도 폴더에 있어 샘플 데이터를 교체하거나 확장하기 쉽습니다. 실제 파일 업로드 기능을 붙이기 전 MVP 개발에는 좋은 방식입니다.

### 문서 폴더 존재

`docs/`에 프로젝트 방향과 UI/UX 문서가 있어 코드만 보고 맥락을 추측하지 않아도 됩니다. 이는 협업이나 인수인계에 꽤 큰 장점입니다.

## 3. 현재 구조의 한계

### `App.tsx`에 책임이 몰릴 가능성

현재 `App.tsx`는 다음 책임을 함께 갖고 있습니다.

- 샘플 프로젝트 선택
- task 생성
- validation 실행
- timeline 상태 관리
- selected segment 상태 관리
- 좌/우 패널 layout
- viewer 컴포넌트 연결
- play/pause 로직

지금은 괜찮지만 upload, filter, export, validation detail, segment editing이 들어오면 이 파일이 가장 먼저 복잡해질 가능성이 높습니다.

### `domain/`이 곧 평평해질 수 있음

현재는 파일 수가 적어 `domain/*.ts` 구조가 편합니다. 하지만 다음 개념들이 추가되면 한 폴더에 모든 도메인 파일을 넣는 방식은 탐색성이 떨어집니다.

- horizontal alignment
- vertical profile
- cross-section generation
- construction schedule
- quantity calculation
- BIM export mapping
- unit conversion
- station formatting

이때는 `domain/geometry`, `domain/schedule`, `domain/validation`, `domain/cross-section`처럼 하위 폴더를 나누는 편이 좋습니다.

### `viewer/` 안에서 3D와 2D가 섞일 수 있음

현재 `viewer/`는 파일 3개라 괜찮습니다. 하지만 3D interaction, camera control, hover tooltip, section overlay, plan/profile scale helper가 늘어나면 3D와 SVG 기반 2D 로직이 섞일 수 있습니다.

장기적으로는 다음처럼 나누는 편이 더 좋습니다.

```text
viewer/
|-- three/
|-- plan-profile/
|-- cross-section/
`-- shared/
```

### 데이터 계층이 아직 없음

현재는 `sample-data`가 바로 앱 데이터 역할을 합니다. 실제 도구가 되려면 다음 계층이 필요합니다.

- CSV/Excel import
- 파일별 schema validation
- 도메인 모델 변환
- export
- sample fixture
- 사용자 업로드 에러 매핑

이 기능들이 생기면 `sample-data`만으로는 부족하고 `data/` 계층을 별도로 두는 것이 좋습니다.

### 생성 파일이 루트에 보임

루트에 다음 파일들이 있습니다.

- `dist/`
- `node_modules/`
- `*.tsbuildinfo`
- `vite.config.js`
- `vite.config.d.ts`
- `dev-server.log`
- `dev-server.err.log`

이들은 구조 설명에는 포함되어야 하지만, 일반적인 소스 구조 관점에서는 생성물 또는 로컬 실행 산출물에 가깝습니다. Git 저장소로 관리한다면 `.gitignore`로 제외하거나 생성 위치를 분리하는 편이 좋습니다.

## 4. 개선 추천 구조

기능이 늘어날 경우 추천하는 구조는 다음과 같습니다.

```text
src/
|-- app/
|   |-- App.tsx
|   |-- appState.ts
|   `-- layout/
|-- domain/
|   |-- geometry/
|   |-- schedule/
|   |-- validation/
|   |-- cross-section/
|   `-- types.ts
|-- data/
|   |-- importers/
|   |-- exporters/
|   |-- samples/
|   `-- fixtures/
|-- features/
|   |-- timeline/
|   |-- segment-selection/
|   |-- validation-panel/
|   `-- member-filters/
|-- viewer/
|   |-- three/
|   |-- plan-profile/
|   |-- cross-section/
|   `-- shared/
|-- styles/
|   |-- base.css
|   |-- layout.css
|   `-- components.css
`-- main.tsx
```

## 5. 왜 이 구조가 더 나은가

### `app/`

앱 조립과 전역 상태를 담당합니다. `App.tsx`는 화면을 직접 다 처리하기보다 주요 feature와 viewer를 연결하는 역할에 가까워집니다.

### `domain/`

순수 계산 로직만 둡니다. React, DOM, Three.js에 의존하지 않는 코드는 이쪽에 두는 것이 좋습니다.

### `data/`

외부 파일과 내부 도메인 모델 사이의 변환 계층입니다. 나중에 CSV, Excel, JSON, IFC, LandXML 같은 입출력이 생기면 이 계층이 필요합니다.

### `features/`

사용자 기능 단위의 UI와 상태를 묶습니다. 예를 들어 timeline, validation panel, member filter는 각각 독립적인 feature로 볼 수 있습니다.

### `viewer/`

렌더링 책임을 담당합니다. 3D와 2D 뷰어는 사용하는 기술과 상태가 달라질 가능성이 높으므로 하위 폴더를 나누는 것이 좋습니다.

### `styles/`

현재는 `styles.css` 하나로 충분합니다. 다만 화면이 늘어나면 base, layout, component 단위로 분리하는 것이 관리에 유리합니다.

## 6. 지금 바로 바꿔야 할까?

전부 바로 바꿀 필요는 없습니다.

현재 구조는 작고 명확합니다. 너무 이른 대규모 리팩터링은 오히려 속도를 늦출 수 있습니다. 가장 좋은 방법은 다음 기능을 추가하는 순간에 관련 부분만 분리하는 것입니다.

추천 우선순위는 다음과 같습니다.

1. `App.tsx`에서 timeline/playback 로직을 custom hook이나 `appState` 모듈로 분리합니다.
2. `sample-data`를 `data/samples`로 옮기고, import/export가 들어올 자리를 만듭니다.
3. `viewer`를 `viewer/three`, `viewer/plan-profile`, `viewer/cross-section`으로 나눕니다.
4. 도메인 파일이 늘어날 때 `domain` 내부를 기능별 하위 폴더로 나눕니다.
5. `.gitignore`를 추가해 빌드 산출물, 캐시, 로그 파일 관리 기준을 세웁니다.

## 7. 최종 평가

현재 구조는 "작은 MVP에는 적절하지만, 실제 제품화에는 점진적 분리가 필요한 구조"입니다.

가장 좋은 판단은 지금 구조를 유지하되, 다음 기능 확장 시점에 `App`, `data`, `viewer`, `domain`을 한 단계씩 분리하는 것입니다. 즉, 지금은 이 구조가 최선에 가깝지만, 제품이 커지는 순간에는 구조 개선을 계획해야 합니다.

