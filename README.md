# 마이 베스트 2026

올해의 영화, 시리즈, 음악, 책, 공연·전시, 유튜브, 아이템, 장소를 적어 이미지 한 장으로 저장하고, 익명으로 전당에 붙이는 사이트.

## 1. Firebase 준비

1. https://console.firebase.google.com 에서 프로젝트를 만든다.
2. **Authentication > 로그인 방법**에서 **익명**을 켠다.
3. **Firestore Database**를 만든다. 위치는 서울(asia-northeast3), 모드는 **프로덕션 모드**.
4. Firestore의 **규칙** 탭에 `firestore.rules` 내용을 통째로 붙여넣고 **게시**한다.
5. **프로젝트 설정 > 내 앱**에서 웹 앱(`</>`)을 추가하고, 나온 값을 `firebase-config.js`에 옮겨 적는다.

## 2. GitHub Pages로 열기

1. GitHub에서 공개(Public) 저장소를 만든다.
2. 이 폴더의 파일을 모두 올린다.
3. **Settings > Pages**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)**로 정하고 저장한다.
4. 잠시 뒤 `https://아이디.github.io/저장소이름/` 에서 열린다.

파일을 더블클릭해서 열면 전당이 연결되지 않는다. 반드시 웹 주소로 연다.

## 3. 공개 전 확인

- 브라우저 두 개로 각각 붙여 보고, 서로의 쪽지가 전당에 보이는지 확인한다.
- Firestore의 규칙 플레이그라운드에서 로그인 없이 `picks/test` 만들기가 거부되는지 확인한다.

## 운영

- **부적절한 쪽지 지우기**: Firestore 콘솔의 `picks`에서 해당 문서를 삭제한다.
- **읽기 사용량**: 전당을 한 번 열 때마다 쪽지 수만큼(최대 500) 읽는다. 쪽지가 500개를 넘으면 일부만 보이므로 집계 방식으로 바꿔야 한다.
- **부문을 바꿀 때**: `index.html`의 `CATS`와 `firestore.rules`의 `cats()`를 함께 고친다.
