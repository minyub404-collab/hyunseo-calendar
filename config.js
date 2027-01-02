/* ─────────────────────────────────────────────────────────────
 * 현서중기 달력 장부 v16 — 공개 설정 파일 (config.js)
 * ─────────────────────────────────────────────────────────────
 * ⚠ 이 파일은 GitHub Pages에 그대로 공개됩니다.
 *   동기화 비밀번호(평문), 개인정보(공사 내역·연락처·사업자 정보)를 여기에 적지 마세요.
 *   · 동기화 비밀번호는 앱 ⚙ 설정 → ☁️ 클라우드 동기화에서 넣고, 그 기기의
 *     브라우저 localStorage에는 SHA-256 해시 앞 20자리(동기화 ID)만 저장됩니다.
 *
 * 1) firebaseConfig
 *    - MYS가계부(family-ledger-site/config.js)와 같은 Firebase 프로젝트
 *      (family-ledger-a3fa5)의 공개 웹 설정입니다. Firebase 공개 웹 설정 값은
 *      비밀이 아니며, 실제 접근 보호는 FIRESTORE_RULES.txt의 보안 규칙이 합니다.
 *    - 이 앱은 프로젝트 안에서 별도 경로 hyunseo/{spaceId}/... 만 사용합니다.
 *        hyunseo/{spaceId}/entries/{entryId}  ← 공사(job) 1건 = 문서 1개
 *        hyunseo/{spaceId}/meta/supplier      ← 거래명세서 공급자 정보
 *      기존 가계부의 ledgers/{householdId}/... 경로는 건드리지 않습니다.
 *
 * 2) 이 파일이 없거나 firebaseConfig가 비어 있으면 앱은 기존처럼
 *    '로컬 전용(localStorage)' 모드로 그대로 동작합니다.
 * ───────────────────────────────────────────────────────────── */
window.HYUNSEO_CONFIG = {
  firebaseConfig: {
    apiKey: "AIzaSyAjEvn1ck1v_Q5M5i8Ru7iRiRcQEtQdyLI",
    authDomain: "family-ledger-a3fa5.firebaseapp.com",
    projectId: "family-ledger-a3fa5",
    storageBucket: "family-ledger-a3fa5.firebasestorage.app",
    messagingSenderId: "31188602490",
    appId: "1:31188602490:web:5cc444efc6c933bdc935c3",
    measurementId: "G-X1VH81EKJY"
  },
  appTitle: "현서중기 달력 장부"
};
