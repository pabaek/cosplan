// 코스 플랜 설정 — 설치 안내 3·4단계에서 값을 채워 넣으세요.
// (Firebase 웹 설정값은 공개돼도 괜찮은 값이에요. 실제 접근은 Firestore 규칙이 막아 줘요.)
window.COSPLAN = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // Google Cloud 콘솔 > 사용자 인증 정보 > "Web client (auto created by Google Service)"의 클라이언트 ID
  googleClientId: "",
  // 로그인 허용 계정 — firestore.rules의 목록과 똑같이 맞춰 주세요
  allowed: [
    "paoribs.photo0425@gmail.com",
    "nyanyanayaa@gmail.com"
  ]
};
