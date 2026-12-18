/* ============================================================
   영상 재생 페이지(watch.html)용 목록 — 여기만 수정하세요.

   PDF에 넣을 링크: https://shinyoojins23.github.io/watch.html?v=id

   id    : 링크 주소에 들어갈 이름 (영문 소문자 · 숫자 · 하이픈)
   title : 페이지 제목
   file  : videos 폴더에 올린 mp4 파일 이름 (100MB 이하)
   poster   : 재생 전 보여줄 썸네일 (선택)
   vertical : 세로 영상이면 true (선택)
   hideTitle: 영상 아래 제목을 숨기려면 true (선택)
   ============================================================ */
const WATCH = [
  { id: "tufting-cushion", title: "터프팅 쿠션 커스텀 영상", file: "tufting-cushion.mp4" },
  { id: "live-performance", title: "라이브 퍼포먼스 영상", file: "live-performance.mp4",
    poster: "live-performance.jpg", vertical: true, hideTitle: true },
  { id: "tips-gradation", title: "터프팅 TIPS · 그라데이션", file: "tips-gradation.mp4",
    poster: "tips-gradation.jpg", vertical: true, hideTitle: true },
  { id: "tips-mocha-mousse", title: "터프팅 TIPS · 모카무스", file: "tips-mocha-mousse.mp4",
    poster: "tips-mocha-mousse.jpg", vertical: true, hideTitle: true },
  { id: "tips-surgery", title: "터프팅 TIPS · 수술", file: "tips-surgery.mp4",
    poster: "tips-surgery.jpg", vertical: true, hideTitle: true },
  { id: "tips-air-gun", title: "터프팅 TIPS · 에어건", file: "tips-air-gun.mp4",
    poster: "tips-air-gun.jpg", vertical: true, hideTitle: true },
  { id: "tips-fabric-tear", title: "터프팅 TIPS · 원단 터짐", file: "tips-fabric-tear.mp4",
    poster: "tips-fabric-tear.jpg", vertical: true, hideTitle: true },
  { id: "tips-frame", title: "터프팅 TIPS · 틀 걸기", file: "tips-frame.mp4",
    poster: "tips-frame.jpg", vertical: true, hideTitle: true },
];
