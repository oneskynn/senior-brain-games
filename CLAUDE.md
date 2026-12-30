# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

70–80대 어르신을 위한 그림 놀이 웹 게임("같은 그림 찾기", "그림 이름 맞추기"). React 19 + Vite, JavaScript, 서버 없음. 요구사항은 `02-prd.md`를 따른다(`02-prd.txt`는 같은 내용의 RTF 원본).

## 핵심 지침

### 사용자 경험
1. 시간제한, 감점, 부정적인 효과음이나 표현을 넣지 않는다. 틀렸을 때도 "천천히 다시 찾아볼까요?"처럼 격려한다.
2. 한 화면의 주요 행동(`.primary` 버튼)은 하나만 둔다.
3. 글씨와 버튼은 크게, 명도 대비는 뚜렷하게 유지한다. 기존 크기보다 줄이지 않는다.
4. 그림에는 한글 이름을 함께 보여준다(이름 맞추기는 정답을 확인한 뒤). 유치한 디자인과 빠르거나 과한 효과는 피한다.
5. 화면 문구, 주석, 테스트 이름은 한국어로 쓴다.

### 코드
1. 게임 규칙은 `src/lib/game.js`(같은 그림 찾기)와 `src/lib/quiz.js`(그림 이름 맞추기)에 순수 함수로만 둔다. 타이머, 소리, 문구, 기록은 `Game.jsx`, `NameGame.jsx`와 `App.jsx`가 맡는다.
2. 규칙 함수는 허용되지 않는 동작이면 **받은 객체를 그대로** 돌려준다. `Game.jsx`가 `next === game`으로 무시할 입력을 가려낸다.
3. 저장할 상태는 `App.jsx`의 `data`(`sound`, `nextLevel`, `nextNameLevel`, `game`, `quiz`, `days`)에만 둔다. 바뀔 때마다 localStorage에 자동 저장된다.
4. `data`에 필드를 추가하면 `storage.js`의 `EMPTY`와 `load()`도 고친다. `load()`는 명시한 필드만 복원한다. `game`의 구조를 바꾸면 `restoreGame()`, `quiz`의 구조를 바꾸면 `restoreQuiz()`의 검증도 고친다.
5. 화면 이동은 `go()`로 한다. 라우터는 없고, `go()`가 재생 중인 음성도 멈춘다.
6. 날짜는 `dateKey()`(기기 현지 날짜)를 쓴다. `toISOString()`은 UTC라 날짜가 어긋난다.
7. 자산은 상대 경로로 참조한다. 홈페이지의 어느 하위 폴더에 올려도 동작해야 한다(`base: './'`).

## 함께 고칠 곳

| 변경 | 고칠 곳 |
|---|---|
| 그림 추가 | `levels.js`의 `PICTURES`, 종류 목록(`FRUIT` 등 한 곳), 단계별 `pool`, `Picture.jsx`의 `ART`(같은 id, 120×120 SVG). `ART`를 빠뜨리면 오류 없이 빈 그림이 나온다 |
| 카드 수 | `levels.js`의 `LEVELS`(`pool`은 `cards / 2`개 이상), `style.css`의 `.board.n{카드 수}`(세로·가로·낮은 가로 화면), `game.test.js` |
| 3초 뒤집기 | `Game.jsx`의 `CLOSE_AFTER`, `HowTo.jsx`의 안내 문구 |

## 게임 상태

- `phase`: `preview`(미리 보기) → `playing` → `done`
- `matched`는 그림 id 목록, `open`과 `hint`는 카드 위치 목록이다.
- `key`는 판마다 새로 생기며, 카드 DOM과 시작 안내를 초기화하는 기준이다.

그림 이름 맞추기(`quiz`)의 `phase`: `asking` → `answered` → 다음 문제의 `asking` … → `done`

- `tried`는 방금 고른 정답이 아닌 이름, `hint`는 첫 글자를 보여줄지 여부다.

## 명령어

```bash
npm install
npm run dev
npm run build
npm test           # src/lib/ 만 대상, npm install 없이도 실행된다
node --test --test-name-pattern='힌트' src/lib/game.test.js   # 테스트 하나만
```

린터와 타입 검사, 화면 테스트는 없다. 화면을 고쳤다면 브라우저에서 휴대전화 세로·가로와 PC 크기를 직접 확인한다.
