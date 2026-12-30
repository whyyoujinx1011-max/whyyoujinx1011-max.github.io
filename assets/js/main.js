/* 체크노트 — 최소 JS: 메인 목록 카테고리 필터 + 검색 */
(function () {
  "use strict";

  var chips = document.querySelectorAll(".chip[data-filter]");
  var items = document.querySelectorAll("#post-grid .post-item");
  var search = document.getElementById("site-search");
  var note = document.getElementById("result-note");
  var empty = document.getElementById("empty-state");
  var activeFilter = "all";

  if (!items.length) return;

  function normalize(text) {
    return (text || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function apply() {
    var q = normalize(search ? search.value : "");
    var shown = 0;
    items.forEach(function (item) {
      var cat = item.getAttribute("data-category") || "";
      var hay = normalize(
        (item.getAttribute("data-title") || "") +
          " " +
          (item.getAttribute("data-keywords") || "") +
          " " +
          (item.textContent || "")
      );
      var catOk = activeFilter === "all" || cat === activeFilter;
      var qOk = !q || hay.indexOf(q) !== -1;
      var visible = catOk && qOk;
      item.style.display = visible ? "" : "none";
      if (visible) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
    if (note) {
      if (!q && activeFilter === "all") {
        note.textContent = "전체 글 " + items.length + "편 · 최신순";
      } else {
        note.textContent = "조건에 맞는 글 " + shown + "편 / 전체 " + items.length + "편";
      }
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      apply();
    });
  });

  if (search) {
    search.addEventListener("input", apply);
  }

  // URL 해시(#cat-tax 등)로 카테고리 진입 지원
  var hash = (location.hash || "").replace("#cat-", "");
  if (hash && hash !== "all") {
    var target = document.querySelector('.chip[data-filter="' + hash + '"]');
    if (target) {
      activeFilter = hash;
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === target ? "true" : "false");
      });
    }
  }

  apply();
})();
