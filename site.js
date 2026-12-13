/* 스크롤하면 네비게이션 바 아래에 얇은 선 표시 */
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 4);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* 작품 목록 그리기 (short.html, long.html 에서 VIDEOS 와 PREFIX 를 정해 둠) */
const grid = document.getElementById("grid");
if (grid && typeof VIDEOS !== "undefined") {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  VIDEOS.forEach((v, i) => {
    const item = document.createElement("article");
    item.className = "item";
    item.id = PREFIX + (i + 1);          // PDF 링크용: long.html#v1, short.html#s1 ...
    item.innerHTML = `
      <button class="player" type="button" aria-label="${esc(v.title)} 재생"
        style="background-image:url('https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg')">
        <span class="play"></span>
      </button>
      <div class="info">
        <h3>${esc(v.title)}</h3>
        <div class="meta">${esc(v.year)} · ${esc(v.role)}</div>
        ${v.desc ? `<p>${esc(v.desc)}</p>` : ""}
      </div>`;
    const btn = item.querySelector(".player");
    btn.addEventListener("click", () => {
      btn.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&playsinline=1"
        title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      btn.style.cursor = "default";
    }, { once: true });
    grid.appendChild(item);
  });
  // #v1 같은 링크로 들어왔을 때, 목록이 그려진 뒤 해당 작품으로 이동
  if (/^#[a-z]\d+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
}
