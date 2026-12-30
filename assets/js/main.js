/* 체크노트 (CheckNote) — Editorial v3 공통 스크립트
   - 스크롤 진행률 바 / 헤더 상태
   - 모바일 메뉴 · 헤더 검색 패널
   - 메인: 카테고리 필터 · 실시간 검색 · 인기 키워드 · URL ?q= / #cat- 진입
   - 글 상세: 목차 스크롤 스파이 · 링크 복사 · 모바일 목차 접기
*/
(function () {
  "use strict";

  var doc = document;
  var win = window;

  /* ---------- 1. 스크롤 진행률 + 헤더 상태 ---------- */
  var header = doc.getElementById("site-header");
  var bar = doc.getElementById("scroll-progress-bar");
  var ticking = false;

  function updateScroll() {
    var sc = win.pageYOffset || doc.documentElement.scrollTop || 0;
    var h = doc.documentElement.scrollHeight - win.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, sc / h)) : 0;
    if (bar) bar.style.transform = "scaleX(" + p + ")";
    if (header) header.classList.toggle("is-scrolled", sc > 8);
    ticking = false;
  }

  win.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        win.requestAnimationFrame(updateScroll);
      }
    },
    { passive: true }
  );
  win.addEventListener("resize", updateScroll);
  updateScroll();

  /* ---------- 2. 모바일 메뉴 ---------- */
  var menuBtn = doc.getElementById("menu-toggle");
  var mobileNav = doc.getElementById("mobile-nav");

  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    menuBtn.classList.toggle("is-open", open);
    mobileNav.hidden = !open;
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      setMenu(mobileNav.hidden);
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setMenu(false);
    });
  }

  /* ---------- 3. 헤더 검색 패널 ---------- */
  var searchBtn = doc.getElementById("search-toggle");
  var searchPanel = doc.getElementById("search-panel");
  var globalInput = doc.getElementById("global-search");

  function setSearch(open) {
    if (!searchBtn || !searchPanel) return;
    searchBtn.setAttribute("aria-expanded", open ? "true" : "false");
    searchPanel.hidden = !open;
    if (open && globalInput) {
      setTimeout(function () {
        globalInput.focus();
      }, 30);
    }
  }

  if (searchBtn && searchPanel) {
    searchBtn.addEventListener("click", function () {
      var willOpen = searchPanel.hidden;
      setSearch(willOpen);
      if (willOpen) setMenu(false);
    });
  }

  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (searchPanel && !searchPanel.hidden) setSearch(false);
      if (mobileNav && !mobileNav.hidden) setMenu(false);
    }
  });

  /* ---------- 4. 메인 페이지: 필터 · 검색 ---------- */
  var grid = doc.getElementById("post-grid");
  var items = grid ? Array.prototype.slice.call(grid.querySelectorAll(".post-item")) : [];
  var chips = Array.prototype.slice.call(doc.querySelectorAll(".chip[data-filter]"));
  var mainSearch = doc.getElementById("site-search");
  var note = doc.getElementById("result-note");
  var empty = doc.getElementById("empty-state");
  var activeFilter = "all";

  function normalize(text) {
    return (text || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function apply() {
    if (!items.length) return;
    var q = normalize(mainSearch ? mainSearch.value : "");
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
        note.textContent = "전체 노트 " + items.length + "편 · 최신순";
      } else {
        note.textContent = "조건에 맞는 노트 " + shown + "편 / 전체 " + items.length + "편";
      }
    }
  }

  function setFilter(cat) {
    activeFilter = cat || "all";
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-filter") === activeFilter ? "true" : "false");
    });
    apply();
  }

  if (items.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        setFilter(chip.getAttribute("data-filter") || "all");
      });
    });

    if (mainSearch) {
      mainSearch.addEventListener("input", apply);
    }

    // 인기 키워드 칩 → 검색창에 채우고 목록으로 이동
    Array.prototype.slice.call(doc.querySelectorAll("[data-q]")).forEach(function (kw) {
      kw.addEventListener("click", function () {
        var q = kw.getAttribute("data-q") || "";
        if (mainSearch) {
          mainSearch.value = q;
          setFilter("all");
          apply();
        }
        var sec = doc.getElementById("posts");
        if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // 헤더 검색 폼: 메인에서는 새로고침 없이 바로 필터
    var globalForm = doc.querySelector(".search-form");
    if (globalForm && mainSearch) {
      globalForm.addEventListener("submit", function (e) {
        if (!globalInput) return;
        e.preventDefault();
        mainSearch.value = globalInput.value;
        setFilter("all");
        apply();
        setSearch(false);
        var sec = doc.getElementById("posts");
        if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // ?q= 파라미터로 진입한 경우
    try {
      var qp = new URLSearchParams(win.location.search).get("q");
      if (qp && mainSearch) {
        mainSearch.value = qp;
        apply();
        var sec = doc.getElementById("posts");
        if (sec && sec.scrollIntoView) {
          setTimeout(function () {
            sec.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        }
      }
    } catch (e) {}

    // #cat-tax 같은 해시로 카테고리 진입
    function handleHash() {
      var h = win.location.hash || "";
      if (h.indexOf("#cat-") === 0) {
        var cat = h.slice(5);
        var target = doc.querySelector('.chip[data-filter="' + cat + '"]');
        if (target) {
          setFilter(cat);
          var sec = doc.getElementById("posts");
          if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
    win.addEventListener("hashchange", handleHash);
    handleHash();
  } else {
    // 다른 페이지: ?q= 로 들어오면 메인 검색으로 이동시키지 않고 그대로 둠 (폼 GET이 / 로 보냄)
  }

  /* ---------- 5. 글 상세: 목차 스크롤 스파이 ---------- */
  var tocLinks = Array.prototype.slice.call(doc.querySelectorAll('.toc a[href^="#"]'));
  var headings = Array.prototype.slice.call(doc.querySelectorAll(".article-body h2[id], .article-body .sources[id]"));

  if (tocLinks.length && headings.length) {
    function setActive(id) {
      tocLinks.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        var li = a.closest ? a.closest("li") : null;
        if (li) li.classList.toggle("is-active", on);
      });
    }

    if ("IntersectionObserver" in win) {
      var visible = {};
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) visible[en.target.id] = true;
            else delete visible[en.target.id];
          });
          // 현재 화면 상단 밴드에 걸린 제목 중 가장 위의 것
          for (var i = 0; i < headings.length; i++) {
            if (visible[headings[i].id]) {
              setActive(headings[i].id);
              break;
            }
          }
        },
        { rootMargin: "-84px 0px -68% 0px", threshold: 0 }
      );
      headings.forEach(function (h) {
        io.observe(h);
      });
      setActive(headings[0].id);
    }

    // 모바일 접이식 목차: 링크를 누르면 닫기
    Array.prototype.slice.call(doc.querySelectorAll(".toc-mobile a")).forEach(function (a) {
      a.addEventListener("click", function () {
        var d = a.closest ? a.closest("details") : null;
        if (d) d.open = false;
      });
    });
  }

  /* ---------- 6. 링크 복사 버튼 ---------- */
  function legacyCopy(text) {
    try {
      var ta = doc.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      doc.body.appendChild(ta);
      ta.select();
      var ok = doc.execCommand("copy");
      doc.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  Array.prototype.slice.call(doc.querySelectorAll("[data-copy-url]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-copy-url") || win.location.href;
      var lbl = btn.querySelector("[data-copy-label]");
      var live = doc.getElementById("copy-status");

      function done() {
        var original = lbl ? lbl.textContent : "";
        btn.classList.add("is-copied");
        if (lbl) lbl.textContent = "복사됨 ✓";
        if (live) live.textContent = "링크가 클립보드에 복사되었습니다.";
        setTimeout(function () {
          btn.classList.remove("is-copied");
          if (lbl) lbl.textContent = original;
          if (live) live.textContent = "";
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () {
          if (legacyCopy(url)) done();
        });
      } else if (legacyCopy(url)) {
        done();
      }
    });
  });
})();
