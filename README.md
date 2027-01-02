# 현서중기 달력 장부

현서중기 공사 일정·금액 달력 장부의 단일 HTML 앱입니다. GitHub Pages로 배포되어 아이폰 Safari에서 **공유 → 홈 화면에 추가**로 앱처럼 열 수 있습니다.

- 주소: https://minyub404-collab.github.io/hyunseo-calendar/
- 데이터는 기본적으로 **그 기기의 브라우저 `localStorage`**에 저장됩니다. 이 저장소에는 실제 공사 데이터가 전혀 들어 있지 않습니다.
- v16부터 앱의 **⚙ 설정 → ☁️ 클라우드 동기화**에서 비밀번호를 정해 연결하면, 같은 Firebase 프로젝트(`family-ledger-a3fa5`)의 `hyunseo/{spaceId}/...` 경로로 실시간 동기화됩니다(비밀번호 평문은 저장하지 않고 SHA-256 앞 20자리 동기화 ID만 기기에 저장). 보안 규칙은 `FIRESTORE_RULES.txt` 참고.
- 데이터 이동·보관은 앱의 **⚙ 설정 → 백업 저장 (JSON) / 백업 복원 (JSON)** 을 함께 사용하세요.
- `FIRESTORE_RULES.txt`: 가계부(`ledgers/`) 규칙을 그대로 포함한 통합 규칙 안내문. `firestore.rules`: 같은 통합 규칙의 규칙 본문만 담은 파일(Firebase 콘솔에 붙여넣거나 `firebase deploy --only firestore:rules`에 사용).
