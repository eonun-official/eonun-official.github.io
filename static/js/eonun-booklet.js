/* ==========================================================================
   Eonun 首屏「专辑册」交互
   依赖：window.EONUN_WORKS（/data/works.js，构建时由 fetch_works.py 生成）
   ========================================================================== */
(function () {
  "use strict";

  var hero = document.getElementById("bk-hero");
  if (!hero) return;

  var deck = document.getElementById("bk-deck");
  var info = document.getElementById("bk-info");
  var elTitle = document.getElementById("bk-title");
  var elLabel = document.getElementById("bk-label");
  var elDate = document.getElementById("bk-date");
  var elArtist = document.getElementById("bk-artist");
  var elRowLabel = document.getElementById("bk-row-label");
  var elRowDate = document.getElementById("bk-row-date");
  var elRowArtist = document.getElementById("bk-row-artist");
  var elIdx = document.getElementById("bk-idx");
  var elTotal = document.getElementById("bk-total");
  var elListen = document.getElementById("bk-listen");
  var btnPrev = document.getElementById("bk-prev");
  var btnNext = document.getElementById("bk-next");

  var i18n = {
    listen: hero.getAttribute("data-listen") || "LISTEN",
    label: hero.getAttribute("data-label") || "LABEL",
    date: hero.getAttribute("data-date") || "RELEASED",
    artist: hero.getAttribute("data-artist") || "ARTIST",
    prev: hero.getAttribute("data-prev") || "Previous",
    next: hero.getAttribute("data-next") || "Next",
    cat: hero.getAttribute("data-cat") || "CATALOG"
  };

  var data = window.EONUN_WORKS || {};
  var albums = (data.albums || []).filter(function (a) {
    return a && a.title && a.cover;
  });

  var pages = [];
  var idx = 0;
  var busy = false;
  var timer = null;
  var AUTO_MS = 6400;

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function fmtArtists(list) {
    list = list || [];
    if (list.length > 3) return list.slice(0, 3).join(" / ") + " / …";
    return list.join(" / ");
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildPages() {
    albums.forEach(function (a, i) {
      var page = document.createElement("div");
      page.className = "bk-page";
      page.style.zIndex = String(albums.length - i);

      var cat = "EON-" + String(albums.length - i).padStart(3, "0");
      var artists = fmtArtists(a.artists);

      page.innerHTML =
        '<div class="bk-face">' +
          '<img src="' + esc(a.cover) + '" alt="' + esc(a.title) + ' — cover" loading="' +
          (i === 0 ? "eager" : "lazy") + '" decoding="async" fetchpriority="' + (i === 0 ? "high" : "low") + '">' +
        "</div>" +
        '<div class="bk-verso" aria-hidden="true">' +
          '<div class="bk-verso-top"><span>Eonun</span><span>' + esc(a.year || "") + "</span></div>" +
          '<div class="bk-verso-mid">' +
            '<div class="bk-verso-cat">' + i18n.cat + " " + cat + "</div>" +
            '<div class="bk-verso-mark">EONUN</div>' +
            '<div class="bk-verso-note">' + esc(a.label || "") + (artists ? "<br>" + esc(artists) : "") + "</div>" +
          "</div>" +
          '<div class="bk-verso-bot"><span>' + esc(a.date || "") + "</span><span>Trance</span></div>" +
        "</div>";

      deck.appendChild(page);
      pages.push(page);
    });
  }

  function buildFallback() {
    var page = document.createElement("div");
    page.className = "bk-page";
    page.style.zIndex = "10";
    page.innerHTML =
      '<div class="bk-face" style="background:radial-gradient(120% 120% at 30% 20%, #232323 0%, #0d0d0d 60%, #000 100%);display:flex;align-items:center;justify-content:center;">' +
        '<span style="color:#fff;letter-spacing:.5em;font-size:12px;">EONUN</span>' +
      "</div>";
    deck.appendChild(page);
    pages.push(page);
  }

  function setText(node, value) {
    if (!node) return;
    node.textContent = value || "";
  }

  function fillInfo(a) {
    setText(elTitle, a.title);
    setText(elLabel, a.label);
    setText(elDate, a.date || a.year);
    setText(elArtist, fmtArtists(a.artists));

    if (elRowLabel) elRowLabel.style.display = a.label ? "" : "none";
    if (elRowDate) elRowDate.style.display = a.date || a.year ? "" : "none";
    if (elRowArtist) elRowArtist.style.display = (a.artists || []).length ? "" : "none";

    if (elIdx) elIdx.textContent = pad(idx + 1);
    if (elTotal) elTotal.textContent = pad(albums.length);

    if (elListen) {
      elListen.href = a.url || data.artist && data.artist.netease || "#";
      elListen.setAttribute("aria-label", i18n.listen + " — " + a.title);
    }
  }

  function swapInfo(a) {
    if (!info) { fillInfo(a); return; }
    info.classList.add("is-swap");
    window.setTimeout(function () {
      fillInfo(a);
      info.classList.remove("is-swap");
    }, 170);
  }

  function goTo(n, opts) {
    opts = opts || {};
    var len = albums.length;
    if (!len || busy) return;
    n = ((n % len) + len) % len;
    if (n === idx && !opts.force) return;

    busy = true;
    var from = idx;
    var src = pages[from];
    var dst = pages[n];
    var forward = n === (from + 1) % len;

    if (forward) {
      // 目标页必须是平的、可见的（从最后一页循环回第一页时，它可能还翻着）
      if (dst.classList.contains("is-out")) {
        dst.style.transition = "none";
        dst.style.visibility = "visible";
        dst.style.opacity = "1";
        dst.classList.remove("is-out");
        void dst.offsetWidth;
        dst.style.transition = "";
      } else {
        dst.style.visibility = "visible";
        dst.style.opacity = "1";
      }
      // 翻出去的页面保持在上层，转完后再淡掉，避免画面重心被拉到左边
      src.classList.add("is-out");
      window.setTimeout(function () {
        src.style.transition = "opacity .32s ease";
        src.style.opacity = "0";
      }, 800);
      window.setTimeout(function () {
        src.style.visibility = "hidden";
      }, 1120);
    } else {
      // 往回翻：把上一页从左侧翻回来，盖住当前页
      dst.style.transition = "none";
      dst.style.visibility = "visible";
      dst.style.opacity = "0";
      dst.classList.add("is-out");
      void dst.offsetWidth;
      dst.style.transition = "";
      dst.style.opacity = "1";
      dst.classList.remove("is-out");
    }

    idx = n;
    swapInfo(albums[idx]);

    window.setTimeout(function () { busy = false; }, 960);
    restartAuto();
  }

  function restartAuto() {
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(function () {
      if (!document.hidden) goTo(idx + 1);
    }, AUTO_MS);
  }

  /* ---------------- 初始化 ---------------- */
  if (!albums.length) {
    buildFallback();
    if (elTotal) elTotal.textContent = "01";
    if (elIdx) elIdx.textContent = "01";
    if (info) info.style.display = "none";
    return;
  }

  buildPages();
  fillInfo(albums[0]);
  restartAuto();

  if (btnNext) btnNext.addEventListener("click", function () { goTo(idx + 1); });
  if (btnPrev) btnPrev.addEventListener("click", function () { goTo(idx - 1); });

  /* 鼠标悬停时暂停自动翻页 */
  var stage = hero.querySelector(".bk-stage");
  if (stage) {
    stage.addEventListener("pointerenter", function () {
      if (timer) { window.clearInterval(timer); timer = null; }
    });
    stage.addEventListener("pointerleave", function () { restartAuto(); });
  }

  /* 键盘：焦点在首屏内时可用左右键 */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    var tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    var rect = hero.getBoundingClientRect();
    if (rect.bottom < 120 || rect.top > window.innerHeight - 120) return;
    e.preventDefault();
    goTo(idx + (e.key === "ArrowRight" ? 1 : -1));
  });

  /* 触屏滑动 */
  var startX = null;
  deck.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    if (startX == null) return;
    var dx = (e.changedTouches[0] || {}).clientX - startX;
    startX = null;
    if (Math.abs(dx) < 36) return;
    goTo(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
