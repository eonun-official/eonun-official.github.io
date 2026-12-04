/* ==========================================================================
   Eonun 首屏「封面架」— Cover Flow 交互
   中间正面，左右各 N 张向内倾斜、越远越暗
   依赖：window.EONUN_WORKS（/data/works.js，构建时由 fetch_works.py 生成）
   ========================================================================== */
(function () {
  "use strict";

  var hero = document.getElementById("bk-hero");
  if (!hero) return;

  var track = document.getElementById("bk-track");
  var info = document.getElementById("bk-info");
  var elTitle = document.getElementById("bk-title");
  var elMeta = document.getElementById("bk-meta");
  var elIdx = document.getElementById("bk-idx");
  var elTotal = document.getElementById("bk-total");
  var elOpen = document.getElementById("bk-open");
  var btnPlay = document.getElementById("bk-play");
  var elBar = document.getElementById("bk-bar");
  var audio = document.getElementById("bk-audio");
  var btnPrev = document.getElementById("bk-prev");
  var btnNext = document.getElementById("bk-next");

  var i18n = {
    play: hero.getAttribute("data-play") || "Play",
    pause: hero.getAttribute("data-pause") || "Pause",
    open: hero.getAttribute("data-open") || "Open",
    prev: hero.getAttribute("data-prev") || "Previous",
    next: hero.getAttribute("data-next") || "Next"
  };

  var data = window.EONUN_WORKS || {};
  var albums = (data.albums || []).filter(function (a) {
    return a && a.title && a.cover;
  });

  /* 实时作品 API 域名：URL 参数 ?api=... > data-api-host > 默认值 */
  var API_HOST = "https://eonun-api.eonun-official.workers.dev";
  try {
    var m = location.search.match(/[?&]api=([^&]+)/);
    if (m) API_HOST = decodeURIComponent(m[1]).replace(/\/+$/, "");
  } catch (e) {}
  if (hero.getAttribute("data-api-host")) {
    API_HOST = hero.getAttribute("data-api-host").replace(/\/+$/, "");
  }

  var items = [];
  var idx = 0;          // 当前主显示的封面
  var playingId = null; // 当前正在播放的专辑 id（与 idx 解耦）
  var timer = null;
  var AUTO_MS = 7000;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtArtists(list) {
    list = list || [];
    if (list.length > 3) return list.slice(0, 3).join(" / ") + " / …";
    return list.join(" / ");
  }

  /* 屏宽决定两侧各露几张：桌面 3，平板 2，手机 1 */
  function visibleSide() {
    var w = window.innerWidth;
    if (w >= 1180) return 3;
    if (w >= 760) return 2;
    return 1;
  }

  /* 每一层的形变：越往外，越往里收、越小、越暗 */
  var LAYERS = [
    { x: 0.00, y: 0, r: 0, s: 1.00, z: 0, bright: 1.00, op: 1.00 },
    { x: 0.70, y: -6, r: 27, s: 0.82, z: -70, bright: 0.60, op: 0.96 },
    { x: 1.24, y: -13, r: 42, s: 0.66, z: -150, bright: 0.38, op: 0.80 },
    { x: 1.68, y: -20, r: 55, s: 0.52, z: -230, bright: 0.24, op: 0.55 }
  ];

  function signedOffset(i) {
    var len = albums.length;
    var d = i - idx;
    if (d > len / 2) d -= len;
    if (d < -len / 2) d += len;
    return d;
  }

  function layout() {
    if (!items.length) return;
    var W = track.clientWidth || 300;
    var side = visibleSide();

    items.forEach(function (el, i) {
      var d = signedOffset(i);
      var abs = Math.abs(d);
      var sign = d < 0 ? -1 : 1;

      el.classList.toggle("is-center", abs === 0);
      el.classList.toggle("is-left", d < 0 && abs <= side);
      el.classList.toggle("is-right", d > 0 && abs <= side);

      if (abs > side) {
        // 退到舞台外待命，保持方向感，进出都顺
        el.style.transform =
          "translateX(" + sign * (W * 2.05) + "px) translateZ(-420px) scale(0.42)";
        el.style.opacity = "0";
        el.style.filter = "brightness(0.2)";
        el.style.zIndex = "1";
        el.style.pointerEvents = "none";
        el.setAttribute("aria-hidden", "true");
        return;
      }

      var L = LAYERS[abs];
      el.style.transform =
        "translateX(" + sign * L.x * W + "px) " +
        "translateZ(" + L.z + "px) " +
        "rotateY(" + sign * L.r + "deg) " +
        "scale(" + L.s + ")";
      el.style.opacity = String(L.op);
      el.style.filter = "brightness(" + L.bright + ")";
      el.style.zIndex = String(200 - abs * 10);
      el.style.pointerEvents = abs === 0 ? "default" : "auto";
      el.removeAttribute("aria-hidden");
    });
  }

  function fillInfo(a) {
    if (elTitle) elTitle.textContent = a.title;

    if (elMeta) {
      var bits = [];
      var artists = fmtArtists(a.artists);
      if (artists) bits.push(esc(artists));
      if (a.label) bits.push(esc(a.label));
      if (a.date || a.year) bits.push(esc(a.date || a.year));
      elMeta.innerHTML = bits.join('<span class="cf-sep">·</span>');
    }

    if (elIdx) elIdx.textContent = pad(idx + 1);
    if (elTotal) elTotal.textContent = pad(albums.length);

    if (elOpen) {
      elOpen.href = a.url || (data.artist && data.artist.netease) || "#";
      elOpen.setAttribute("aria-label", i18n.open + " — " + a.title);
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

  function goTo(n) {
    var len = albums.length;
    if (!len) return;
    n = ((n % len) + len) % len;
    if (n === idx) return;
    idx = n;
    layout();
    swapInfo(albums[idx]);
    syncCoverBadges();
    // 封面轮播与音频播放解耦：自动滚动只换视觉，不打断正在播放的曲目。
    restartAuto();
  }

  function restartAuto() {
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(function () {
      if (!document.hidden) goTo(idx + 1);
    }, AUTO_MS);
  }

  function build() {
    albums.forEach(function (a, i) {
      var el = document.createElement("div");
      el.className = "cf-item";
      el.innerHTML =
        '<img src="' + esc(a.cover) + '" alt="' + esc(a.title) + ' — cover" ' +
        'loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async" ' +
        'fetchpriority="' + (i === 0 ? "high" : "low") + '">';
      el.addEventListener("click", function () {
        // 封面的角标只做一件事：播放这张。不暂停、不切换。
        // 非中心封面的点击仍是切到那张，方便浏览。
        if (i === idx) { playAlbum(i); } else { goTo(i); }
      });
      track.appendChild(el);
      items.push(el);
    });
  }

  /* 音源是否就绪：preview（爬虫本地片段）或 songId（外链） */
  function hasAudio(a) {
    return !!(a && (a.preview || a.songId));
  }

  /* API 只补爬虫缺的封面/音源，不覆盖爬虫已有的数据；爬虫为主，API 兜底 */
  function rebuild(next) {
    if (!next || !next.length) return;
    var byId = {};
    albums.forEach(function (a) { byId[a.id] = a; });
    next.forEach(function (n) {
      if (!n) return;
      var a = byId[n.id];
      if (a) {
        if (!a.cover && n.cover) a.cover = n.cover;
        if (!a.songId && n.songId) { a.songId = n.songId; a.songName = n.songName; }
        if (!a.preview && n.preview) a.preview = n.preview;
      } else if (n.title && n.cover) {
        albums.push(n);
        byId[n.id] = n;
      }
    });
    if (!albums.length) return;
    items.forEach(function (el) { el.remove(); });
    items = [];
    build();
    var cur = Math.min(idx, albums.length - 1);
    fillInfo(albums[cur]);
    layout();
    syncCoverBadges();
    syncPlayButton();
    if (info) info.style.display = "";
  }

  /* 先渲染构建时快照（若有），再异步用 API 覆盖；两者都没有才隐藏 */
  if (albums.length) {
    build();
    fillInfo(albums[0]);
    layout();
    syncCoverBadges();
    syncPlayButton();
    restartAuto();
  } else if (info) {
    info.style.display = "none";
  }

  if (API_HOST && location.protocol !== "file:") {
    fetch(API_HOST + "/api/works", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.albums && j.albums.length) rebuild(j.albums); })
      .catch(function () {});
  }

  if (btnPrev) btnPrev.setAttribute("aria-label", i18n.prev);
  if (btnNext) btnNext.setAttribute("aria-label", i18n.next);

  if (btnNext) btnNext.addEventListener("click", function () { goTo(idx + 1); });
  if (btnPrev) btnPrev.addEventListener("click", function () { goTo(idx - 1); });

  /* 悬停暂停自动播放 */
  var stage = hero.querySelector(".cf-stage");
  if (stage) {
    stage.addEventListener("pointerenter", function () {
      if (timer) { window.clearInterval(timer); timer = null; }
    });
    stage.addEventListener("pointerleave", function () { restartAuto(); });
  }


  /* ---------------- 站内播放 ----------------
     音源优先级：本站试听片段（static/audio/<专辑ID>.mp3） > 网易云外链
     都没有时，按钮退化成打开平台页 */
  function pageBase() {
    return /\/(zh-hant|en|de)\//.test(location.pathname) ? "../" : "";
  }

  function sourceFor(a) {
    if (!a) return "";
    if (a.preview) return pageBase() + a.preview;
    if (a.songId) {
      return "https://music.163.com/song/media/outer/url?id=" + a.songId + ".mp3";
    }
    return "";
  }

  /* 外部播放键：只反映「正在播放的专辑 playingId」，跟主显示 idx 无关 */
  function findAlbum(id) {
    for (var i = 0; i < albums.length; i++) {
      if (albums[i].id === id) return albums[i];
    }
    return null;
  }

  function setState(state) {
    if (btnPlay) {
      btnPlay.classList.toggle("is-loading", state === "loading");
      var txt = btnPlay.querySelector(".cf-play-txt");
      var ico = btnPlay.querySelector(".cf-play-ico");
      if (txt) txt.textContent = state === "playing" ? i18n.pause : i18n.play;
      if (ico) ico.textContent = state === "playing" ? "\u275A\u275A" : "\u25B6";
      btnPlay.setAttribute("aria-label", state === "playing" ? i18n.pause : i18n.play);
    }
    hero.classList.toggle("is-playing", state === "playing");
  }

  /* 封面右下角角标：主显示专辑无音源 → 转圈；有音源 → 播放三角 */
  function syncCoverBadges() {
    items.forEach(function (el, i) {
      el.classList.toggle("is-pending", i === idx && !hasAudio(albums[i]));
    });
  }

  /* 外部按钮状态跟随 playingId 那首，不跟随主显示 */
  function syncPlayButton() {
    if (!btnPlay) return;
    var pa = findAlbum(playingId);
    if (!pa) {
      // 没有正在播放的曲目 → 待命，不显示 loading
      btnPlay.classList.remove("is-pending");
      btnPlay.removeAttribute("aria-disabled");
      setState("idle");
      return;
    }
    if (!hasAudio(pa)) {
      btnPlay.classList.add("is-pending");
      btnPlay.classList.remove("is-loading");
      var t = btnPlay.querySelector(".cf-play-txt");
      var i = btnPlay.querySelector(".cf-play-ico");
      if (t) t.textContent = "loading";
      if (i) i.textContent = "";
      btnPlay.setAttribute("aria-label", "loading");
      btnPlay.setAttribute("aria-disabled", "true");
    } else {
      btnPlay.classList.remove("is-pending");
      btnPlay.removeAttribute("aria-disabled");
      setState(audio && !audio.paused ? "playing" : "idle");
    }
  }

  function stopAudio() {
    if (audio && !audio.paused) audio.pause();
    if (elBar) elBar.style.width = "0";
    playingId = null;
  }

  /* 播放指定专辑：永远启动播放，不切换、不暂停 */
  function playAlbum(i) {
    var a = albums[i];
    if (!a || !audio) return;
    if (!hasAudio(a)) { syncCoverBadges(); return; }
    var src = sourceFor(a);
    if (!src) { syncCoverBadges(); return; }

    audio.setAttribute("data-album", String(a.id));
    audio.src = src;
    audio.load();
    playingId = a.id;
    idx = i;
    layout();
    swapInfo(a);
    hero.classList.add("has-audio");
    setState("loading");
    syncCoverBadges();
    var pr = audio.play();
    if (pr && pr.catch) {
      pr.catch(function () {
        // 播放失败退回待命，不跳平台
        playingId = null;
        syncPlayButton();
        syncCoverBadges();
      });
    }
  }

  /* 外部按钮：只切 playingId 那首的播放/暂停 */
  function togglePlay() {
    if (!audio) return;
    var pa = findAlbum(playingId);
    if (!pa) {
      // 没在播任何曲目 → 播当前主显示的
      playAlbum(idx);
      return;
    }
    if (!hasAudio(pa)) { syncPlayButton(); return; } // 音源未就绪，不触发
    if (audio.paused) {
      var pr = audio.play();
      if (pr && pr.catch) pr.catch(function () { syncPlayButton(); });
    } else {
      audio.pause();
    }
  }

  if (audio) {
    audio.addEventListener("playing", function () { setState("playing"); });
    audio.addEventListener("pause", function () {
      if (!audio.ended) setState("paused");
    });
    audio.addEventListener("timeupdate", function () {
      if (!elBar || !audio.duration) return;
      elBar.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    });
    audio.addEventListener("ended", function () {
      // 曲目自然结束后才切下一张并播放；封面自动轮播本身不干预。
      var nextIdx = (idx + 1) % albums.length;
      stopAudio();
      goTo(nextIdx);
      window.setTimeout(function () { playAlbum(nextIdx); }, 260);
    });
    audio.addEventListener("error", function () {
      playingId = null;
      syncPlayButton();
      syncCoverBadges();
    });
  }

  /* 进度条拖动 seek */
  var prog = elBar ? elBar.parentNode : null;
  if (prog && audio) {
    function seekTo(clientX) {
      if (!isFinite(audio.duration) || !audio.duration) return;
      var r = prog.getBoundingClientRect();
      var p = (clientX - r.left) / r.width;
      p = Math.max(0, Math.min(1, p));
      audio.currentTime = p * audio.duration;
      elBar.style.width = (p * 100) + "%";
    }
    prog.addEventListener("pointerdown", function (e) {
      if (!hero.classList.contains("has-audio")) return;
      e.preventDefault();
      seekTo(e.clientX);
      var move = function (ev) { seekTo(ev.clientX); };
      var up = function () {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
    });
  }

  if (btnPlay) btnPlay.addEventListener("click", togglePlay);

  /* 键盘 */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    var tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    var r = hero.getBoundingClientRect();
    if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
    e.preventDefault();
    goTo(idx + (e.key === "ArrowRight" ? 1 : -1));
  });

  /* 触屏滑动 */
  var startX = null;
  track.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener("touchend", function (e) {
    if (startX == null) return;
    var dx = (e.changedTouches[0] || {}).clientX - startX;
    startX = null;
    if (Math.abs(dx) < 36) return;
    goTo(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* 尺寸变化重新排布 */
  var rt = null;
  window.addEventListener("resize", function () {
    if (rt) window.clearTimeout(rt);
    rt = window.setTimeout(layout, 120);
  });
})();
