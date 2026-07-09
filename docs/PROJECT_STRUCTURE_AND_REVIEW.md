# 프로젝트 폴더 구조 및 적정성 분석

Last updated: 2026-07-09

이 문서는 `tunnel4pc_bim_1` 폴더의 현재 구조와 구조 적정성 분석을 함께 정리한 통합본입니다.

`docs/FOLDER_STRUCTURE.md`와 `docs/STRUCTURE_REVIEW.md`는 실제로 존재하는 보조 문서입니다. 현재 기준의 통합 구조 문서는 이 파일(`PROJECT_STRUCTURE_AND_REVIEW.md`)을 우선 참조합니다.

## 1. 전체 Tree

`node_modules`는 외부 npm 의존성 폴더라 내부 파일이 매우 많으므로 접어서 표기했습니다.

```text
tunnel4pc_bim_1/
|-- AGENTS.md
|-- dist/
|   |-- assets/
|   |   |-- index-CA18kHXV.css
|   |   `-- index-CQmcQotX.js
|   `-- index.html
|-- docs/
|   |-- AI_WORKING_CONTEXT.md
|   |-- DECISION_LOG.md
|   |-- FOLDER_STRUCTURE.md
|   |-- GUARDRAILS.md
|   |-- PROJECT_BRIEF.md
|   |-- PROJECT_STRUCTURE_AND_REVIEW.md
|   |-- RULE_MAINTENANCE.md
|   |-- STRUCTURE_REVIEW.md
|   |-- UI_UX_MVP.md
|   `-- WORK_LOG.md
|-- node_modules/
|   `-- ... external npm dependencies
|-- src/
|   |-- domain/
|   |   |-- geometry.ts
|   |   |-- schedule.test.ts
|   |   |-- schedule.ts
|   |   |-- types.ts
|   |   `-- validation.ts
|   |-- sample-data/
|   |   `-- sampleProject.ts
|   |-- viewer/
|   |   |-- CrossSectionView.tsx
|   |   |-- PlanProfileViews.tsx
|   |   `-- TunnelScene.tsx
|   |-- App.tsx
|   |-- main.tsx
|   `-- styles.css
|-- dev-server.err.log
|-- dev-server.log
|-- index.html
|-- package-lock.json
|-- package.json
|-- tsconfig.json
|-- tsconfig.node.json
|-- tsconfig.node.tsbuildinfo
|-- tsconfig.tsbuildinfo
|-- vite.config.d.ts
|-- vite.config.js
`-- vite.config.ts
```

## 2. 프로젝트 성격

이 프로젝트는 Vite 기반 React + TypeScript 웹 애플리케이션입니다. 터널 중심선, 세그먼트, 부재, 공정 단계, 단면 데이터를 기반으로 3D/2D 시공 상태를 보여주는 MVP 뷰어입니다.

주요 기술 스택은 다음과 같습니다.

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- React Three Drei
- Vitest

## 3. 실행 흐름

```text
index.html
  -> src/main.tsx
    -> src/App.tsx
      -> src/sample-data/sampleProject.ts
      -> src/domain/*
      -> src/viewer/*
```

- `index.html`: 브라우저 진입 HTML입니다.
- `src/main.tsx`: React 루트를 생성하고 `App`을 렌더링합니다.
- `src/App.tsx`: 샘플 데이터, 일정 계산, 검증, 선택 상태, 타임라인, 화면 배치를 연결합니다.
- `src/domain/*`: geometry, schedule, validation 등 UI와 분리된 계산 로직입니다.
- `src/viewer/*`: 3D 장면, 평면/종단 뷰, 단면 뷰를 렌더링합니다.

## 4. 문서 체계

작업 기억/운영 문서:

- `AGENTS.md`: 새 작업자가 먼저 보는 루트 진입점입니다.
- `docs/AI_WORKING_CONTEXT.md`: 현재 상태 요약과 시작 체크리스트입니다.
- `docs/GUARDRAILS.md`: 현재 규칙의 단일 진실 공급원(SSOT)입니다.
- `docs/DECISION_LOG.md`: 결정의 이유와 변경 조건을 기록합니다.
- `docs/WORK_LOG.md`: 최근 작업 인수인계 로그입니다.
- `docs/RULE_MAINTENANCE.md`: 룰/로그/문서 유지보수 기준입니다.

제품/구조 문서:

- `docs/PROJECT_BRIEF.md`: tunnel4pc + BIM 방향성, 중심선 생성 흐름, 초기 도메인 모델을 설명합니다.
- `docs/UI_UX_MVP.md`: MVP 화면 구성, 사용자 흐름, UI/UX 요구사항을 설명합니다.
- `docs/PROJECT_STRUCTURE_AND_REVIEW.md`: 현재 통합 구조 설명과 적정성 분석 문서입니다.

보조 문서:

- `docs/FOLDER_STRUCTURE.md`: 초기에 작성한 폴더 구조 설명입니다.
- `docs/STRUCTURE_REVIEW.md`: 초기에 작성한 구조 적정성 분석입니다.

## 5. 폴더별 역할

### `src/domain/`

터널 데이터와 시공 공정 계산을 담당하는 순수 로직 영역입니다.

- `types.ts`: Station, Segment, Member, ProcessStep, CrossSection, ViewerProject 등 타입 정의
- `geometry.ts`: station range, segment length, station interpolation 계산
- `schedule.ts`: 세그먼트와 공정 단계 기반 task 생성 및 시간별 상태 계산
- `validation.ts`: station 정렬, 세그먼트 범위, member code 참조 검증
- `schedule.test.ts`: schedule/validation 로직 테스트

### `src/sample-data/`

현재 앱이 자동으로 불러오는 샘플 프로젝트 데이터가 있습니다.

### `src/viewer/`

화면 시각화 컴포넌트가 들어 있습니다.

- `TunnelScene.tsx`: Three.js 기반 3D 터널 장면
- `PlanProfileViews.tsx`: SVG 기반 평면도/종단도
- `CrossSectionView.tsx`: 선택 세그먼트의 단면도

### `dist/`

Vite 빌드 산출물입니다. 배포용 정적 파일이며 소스 코드의 원본은 아닙니다.

### `node_modules/`

`npm install`로 설치된 외부 패키지입니다. `package.json`과 `package-lock.json`으로 재설치할 수 있습니다.

## 6. 현재 구조가 좋은가?

현재 구조는 MVP 단계에서는 적절합니다. `domain`, `viewer`, `sample-data`가 분리되어 있어 계산 로직, 시각화 로직, 샘플 데이터가 완전히 뒤섞이지 않았습니다.

다만 장기적으로 최선의 구조는 아닙니다. 실제 업로드, 검증 결과 UI, 공정 편집, BIM/CSV export, 여러 프로젝트 관리 기능이 들어오면 구조를 한 단계 더 나누는 것이 좋습니다.

## 7. 좋은 점

- `domain/`이 분리되어 있어 UI 없이 핵심 계산을 테스트할 수 있습니다.
- `viewer/`가 렌더링 컴포넌트를 모아 두어 화면 책임이 비교적 명확합니다.
- `sample-data/`가 따로 있어 샘플 데이터를 교체하며 개발하기 쉽습니다.
- `docs/`와 `AGENTS.md`가 있어 작업 기억과 진입 규칙을 코드 밖에서 확인할 수 있습니다.
- `schedule.test.ts`가 있어 일정 생성과 시간별 상태 계산을 검증할 수 있습니다.

## 8. 한계

- `App.tsx`가 데이터 선택, 검증, timeline, selected segment, layout, viewer 연결까지 많이 담당합니다.
- `domain/`이 현재는 평평한 구조라, alignment/cross-section/export/quantity 로직이 추가되면 복잡해질 수 있습니다.
- `viewer/`에 3D와 2D 렌더링이 함께 있어, interaction이 늘어나면 하위 분리가 필요합니다.
- 실제 CSV/Excel import, export, schema validation을 담당할 `data/` 계층이 아직 없습니다.
- `dist`, `*.tsbuildinfo`, 로그 파일, 생성된 Vite 설정 산출물이 루트에 있어 소스와 생성물의 경계가 흐려질 수 있습니다.

## 9. 추천 개선 구조

기능이 늘어날 경우 다음 구조를 추천합니다.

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

## 10. 개선 우선순위

1. `App.tsx`에서 timeline/playback 로직을 custom hook 또는 `appState` 모듈로 분리합니다.
2. `sample-data`를 `data/samples`로 옮기고 import/export 계층이 들어올 자리를 만듭니다.
3. `viewer`를 `viewer/three`, `viewer/plan-profile`, `viewer/cross-section`으로 나눕니다.
4. `domain` 파일이 늘어날 때 기능별 하위 폴더로 나눕니다.
5. `.gitignore`를 추가해 빌드 산출물, 캐시, 로그 파일 관리 기준을 정합니다.

## 11. 최종 평가

현재 구조는 작은 MVP에는 적절하지만, 실제 제품화에는 점진적 분리가 필요한 구조입니다.

지금 당장 대규모 리팩터링을 할 필요는 없습니다. 다음 기능을 추가하는 순간에 관련 영역만 한 단계씩 분리하는 방식이 가장 현실적입니다.
