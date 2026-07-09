# 폴더 구조 설명

이 문서는 `tunnel4pc_bim_1` 폴더의 전체 구조와 각 파일/폴더의 역할을 빠르게 파악하기 위한 자료입니다.

## 1. 전체 Tree

아래 tree는 프로젝트 이해에 필요한 전체 윤곽을 보여줍니다. `node_modules`는 외부 의존성 폴더라 실제 내부 파일 수가 매우 많으므로 접어서 표기했습니다.

```text
tunnel4pc_bim_1/
|-- dist/
|   |-- assets/
|   |   |-- index-CA18kHXV.css
|   |   `-- index-CQmcQotX.js
|   `-- index.html
|-- docs/
|   |-- FOLDER_STRUCTURE.md
|   |-- PROJECT_BRIEF.md
|   `-- UI_UX_MVP.md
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

이 폴더는 Vite 기반의 React + TypeScript 웹 애플리케이션입니다. 목적은 터널 중심선, 세그먼트, 공정 단계, 부재 정보를 기반으로 3D/2D 시공 상태를 시각화하는 MVP 뷰어입니다.

주요 기술 스택은 다음과 같습니다.

- React 19
- TypeScript
- Vite
- Three.js
- React Three Fiber
- React Three Drei
- Vitest

## 3. 실행 흐름

앱 진입 흐름은 다음 순서입니다.

```text
index.html
  -> src/main.tsx
    -> src/App.tsx
      -> src/sample-data/sampleProject.ts
      -> src/domain/*
      -> src/viewer/*
```

- `index.html`: 브라우저가 처음 읽는 HTML 진입점입니다.
- `src/main.tsx`: React 루트를 만들고 `App`을 렌더링합니다.
- `src/App.tsx`: 샘플 프로젝트 데이터를 불러오고, 일정 계산/검증/선택 상태/타임라인 상태를 연결하는 메인 화면입니다.
- `src/domain/*`: 뷰와 분리된 순수 도메인 로직입니다.
- `src/viewer/*`: 3D 장면, 평면/종단 뷰, 단면 뷰를 그리는 UI 컴포넌트입니다.

## 4. 폴더별 역할

### `src/`

실제 애플리케이션 소스 코드가 들어 있는 핵심 폴더입니다.

### `src/domain/`

터널 데이터와 공정 계산을 담당하는 순수 로직 영역입니다.

- `types.ts`: Station, Segment, Member, ProcessStep, CrossSection, ViewerProject 등 프로젝트 데이터 타입을 정의합니다.
- `geometry.ts`: station 범위, 세그먼트 길이, station 보간 좌표 계산을 담당합니다.
- `schedule.ts`: 세그먼트와 공정 단계, 부재 생산성을 바탕으로 시공 task를 생성하고 특정 시간의 상태를 계산합니다.
- `validation.ts`: station 정렬, 세그먼트 범위, member code 참조 같은 데이터 검증을 수행합니다.
- `schedule.test.ts`: 일정 생성, 시간별 상태, 검증 로직을 Vitest로 확인합니다.

### `src/sample-data/`

앱이 현재 자동으로 불러오는 샘플 데이터가 있습니다.

- `sampleProject.ts`: 중심선 station point, 세그먼트, 부재, 공정 단계, 단면 좌표를 포함한 샘플 `ViewerProject` 객체입니다.

### `src/viewer/`

시각화 컴포넌트가 들어 있습니다.

- `TunnelScene.tsx`: React Three Fiber/Three.js 기반 3D 터널 장면입니다. 중심선과 세그먼트 band를 그리고, 클릭으로 세그먼트를 선택합니다.
- `PlanProfileViews.tsx`: SVG 기반 평면도와 종단도를 그립니다.
- `CrossSectionView.tsx`: 선택된 세그먼트의 section type에 맞는 터널 단면을 SVG로 표시합니다.

### `docs/`

기획과 설명 문서가 들어 있습니다.

- `PROJECT_BRIEF.md`: tunnel4pc + BIM 방향성, 중심선 생성 흐름, 초기 도메인 모델을 설명합니다.
- `UI_UX_MVP.md`: MVP 화면 구성, 사용자 흐름, UI/UX 요구사항과 acceptance criteria를 설명합니다.
- `FOLDER_STRUCTURE.md`: 현재 문서입니다.

### `dist/`

Vite 빌드 결과물입니다. 배포용 정적 파일이 생성됩니다.

- `dist/index.html`: 빌드된 HTML 파일입니다.
- `dist/assets/*.css`: 빌드된 CSS 번들입니다.
- `dist/assets/*.js`: 빌드된 JavaScript 번들입니다.

### `node_modules/`

`npm install`로 설치된 외부 패키지입니다. 소스 관리나 구조 이해의 핵심 대상은 아니며, 필요하면 `package.json`과 `package-lock.json`을 기준으로 재설치할 수 있습니다.

## 5. 루트 파일 설명

- `package.json`: 프로젝트 이름, npm scripts, dependencies/devDependencies를 정의합니다.
- `package-lock.json`: 설치된 npm 패키지 버전을 고정합니다.
- `vite.config.ts`: Vite 설정 원본입니다. React 플러그인을 사용합니다.
- `vite.config.js`, `vite.config.d.ts`: TypeScript 설정/빌드 과정에서 생성된 Vite 설정 산출물입니다.
- `tsconfig.json`: 앱 소스 TypeScript 컴파일 설정입니다.
- `tsconfig.node.json`: Vite 설정 파일 등 Node 쪽 TypeScript 컴파일 설정입니다.
- `tsconfig.tsbuildinfo`, `tsconfig.node.tsbuildinfo`: TypeScript incremental build 캐시입니다.
- `dev-server.log`, `dev-server.err.log`: 개발 서버 실행 로그입니다.

## 6. 주요 명령어

```bash
npm run dev
npm run build
npm run test
```

- `npm run dev`: Vite 개발 서버를 실행합니다.
- `npm run build`: TypeScript 빌드 후 Vite 배포 번들을 생성합니다.
- `npm run test`: Vitest 테스트를 실행합니다.

## 7. 데이터와 화면의 관계

```text
sampleProject
  |-- stationPoints -> 3D 중심선, 평면도, 종단도 좌표
  |-- segments      -> 터널 구간 band, 선택 가능한 단위
  |-- members       -> 공정 부재 색상, 생산성, 필터 목록
  |-- processSteps  -> 시공 순서와 task 생성 기준
  `-- crossSections -> 선택 세그먼트의 단면 SVG
```

`App.tsx`는 이 데이터를 조합해 다음 상태를 만듭니다.

- 전체 task 목록
- 전체 공정 종료 시간
- 현재 timeline 시간
- 선택된 segment
- 현재 시간의 active/completed/not-started 상태
- validation issue 목록

## 8. 현재 확인 사항

- `npm run test` 결과: 1개 테스트 파일, 3개 테스트 모두 통과했습니다.
- 현재 폴더는 `git status` 기준 Git 저장소로 인식되지 않았습니다.
- PowerShell 출력에서는 일부 한글 문자열이 깨져 보일 수 있습니다. 테스트는 통과했으므로 파일 자체의 TypeScript 해석은 정상으로 확인됩니다.

