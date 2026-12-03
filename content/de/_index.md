---
title: "Eonun Musik | Eonun"
description: "Willkommen in der Welt von Eonun: Trance-Produktion, Sounddesign, Mastering, Ästhetik und Konzept"
extra_css: ["css/eonun-booklet.css", "css/eonun-home-body.css"]
body_class: "ma0 avenir bg-near-white development is-home"
---
<style>
  /* 覆盖 main.min.css 对 h2 的全局下边框 */
  main h2 { border: 0 !important; padding-bottom: 0 !important; }
</style>
<header class="cover-top " style="position:relative; overflow:visible; background-color: rgba(255, 255, 255, 0.2); padding-bottom: 0;">
  <video autoplay muted loop playsinline preload="none" poster="/videos/THEME-poster.jpg" data-src="/videos/THEME.mp4" style="position:absolute; top:0; left:0; width:100%; height:113%; object-fit: cover; z-index:0;" id="header-video"></video>
  <div id="video-fallback" style="position:absolute; top:0; left:0; width:100%; height:113%; background: linear-gradient(135deg, #121212 0%, #181818 25%, #1e1e1e 50%, #222222 75%, rgba(255, 255, 255, 0.1) 100%); z-index:-1; display:none;"></div>
  <div class="nav-container" id="scroll-nav" style="position: fixed; top: -20px; left: 0; width: 100%; z-index: 10000; padding: 10px 20px; box-sizing: border-box;
          transition: top 0.3s ease;">
        <nav class="pv3 ph3 ph4-ns" role="navigation">
  <div class="flex-l center items-center justify-between">
    <a href="index.html" class="f3 fw2 hover-white white-90 dib no-underline" style="position: relative; top: -2px;">
        <span style="
          font-family: 'EDIX' !important;
          color: #ffffff !important;
          font-size: 1.2em !important;
          font-weight: 800 !important;
          letter-spacing: 0.5ch !important; /* 关键：缩窄为0.5ch（原1ch的一半） */
          text-shadow: 0 0 3px rgba(255,255,255,0.6) !important;
          position: relative;
          top: -1px;
          display: inline-block;
        ">Eonun</span>
    </a>
    <div class="flex-l items-center">
        <ul class="pl0 mr3" 
            style="display: flex !important; list-style: none !important; margin: 0 !important; padding: 0 !important; gap: 20px !important;">
          <li class="list f5 f4-ns fw4 dib pr3">
            <a class="hover-white white-90 no-underline" href="/shop/index.html" title="Shop page">Shop</a>
          </li>
          <li class="list f5 f4-ns fw4 dib pr3">
            <a class="hover-white white-90 no-underline" href="/music-services/index.html" title="Music Services page">Music Services</a>
          </li>
          <li class="list f5 f4-ns fw4 dib pr3">
            <a class="hover-white white-90 no-underline" href="/instructions/index.html" title="Instructions page">Instructions</a>
          </li>
          <li class="list f5 f4-ns fw4 dib pr3">
            <a class="hover-white white-90 no-underline" href="/about/index.html" title="About page">About</a>
          </li>
          <li class="list f5 f4-ns fw4 dib pr3">
            <a class="hover-white white-90 no-underline" href="/contact/index.html" title="Contact page">Contact</a>
          </li>
        </ul>
      <div class="ananke-socials"></div>
    </div>
  </div>
  <style>
    .site-nav ul li {
      display: inline-flex !important;
      align-items: center !important;
    }
    .site-nav ul li a:hover {
      color: #f2f2f2 !important;
      text-shadow: 0 0 5px rgba(255, 255, 255, 0.8) !important;
    }
  </style>
</nav>
      </div>

  <div class="bg-black-60" style="
    background: linear-gradient(to bottom, 
        rgba(18,18,18,0.7), 
        rgba(18,18,18,0.8), 
        rgba(18,18,18,0.9)) !important;
    background-size: 100% 100%;
    position: relative;
    z-index: 1;
    min-height: 100vh;">
    <style>
      .bg-black-60::after {
        content: '';
        position: absolute;
        bottom: -13%;
        left: 0;
        width: 100%;
        height: 13%;
        background: linear-gradient(to bottom, 
            rgba(18,18,18,0.9), 
            rgba(18,18,18,0.95));
        z-index: 1;
      }
      /* 动态柔和流光效果 */
      @keyframes softGlow {
        0%, 100% {
          filter: brightness(1) drop-shadow(0 1px 5px rgba(255, 255, 255, 0.2));
          opacity: 1;
        }
        25% {
          filter: brightness(1.03) drop-shadow(0 2px 10px rgba(255, 255, 255, 0.3)) drop-shadow(0 1px 5px rgba(255, 255, 255, 0.2));
          opacity: 1;
        }
        50% {
          filter: brightness(1.06) drop-shadow(0 3px 15px rgba(255, 255, 255, 0.4)) drop-shadow(0 1px 5px rgba(255, 255, 255, 0.2));
          opacity: 1;
        }
        75% {
          filter: brightness(1.03) drop-shadow(0 2px 10px rgba(255, 255, 255, 0.3)) drop-shadow(0 1px 5px rgba(255, 255, 255, 0.2));
          opacity: 1;
        }
      }
      @keyframes lightFlow {
        0% {
          background-position: -100% 0;
        }
        100% {
          background-position: 200% 0;
        }
      }
      #header-logo {
        position: relative;
      }
      #header-logo::before {
        content: '';
        position: absolute;
        top: -15px;
        left: -15px;
        right: -15px;
        bottom: -15px;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255,255,255,0.15),
          rgba(255, 255, 255, 0.2),
          rgba(255,255,255,0.15),
          transparent
        );
        background-size: 200% 200%;
        animation: lightFlow 12s ease-in-out infinite;
        opacity: 0.4;
        border-radius: 8px;
        z-index: -1;
        pointer-events: none;
      }
      /* 初始状态添加柔和发光效果 */
      #header-logo.initial {
        animation: softGlow 7.2s ease-in-out infinite;
      }
    </style>
<div class="bk-hero" id="bk-hero" data-listen="Anhören" data-label="Label" data-date="Release" data-artist="Künstler" data-prev="Zurück" data-next="Weiter" data-play="Abspielen" data-pause="Pause" data-open="NetEase Cloud" data-cat="Nr.">
<h1 class="bk-sr">Eonun — Trance-Produzent · Mastering Engineer</h1>
<div class="cf-stage" id="bk-stage">
<div class="cf-track" id="bk-track" role="group" aria-roledescription="carousel"></div>
</div>
<div class="cf-info" id="bk-info">
<div class="cf-title" id="bk-title">&mdash;</div>
<div class="cf-meta" id="bk-meta"></div>
<div class="cf-ctl">
<button class="cf-nav" id="bk-prev" type="button">&#8592;</button>
<span class="cf-count"><b id="bk-idx">01</b> / <span id="bk-total">01</span></span>
<button class="cf-nav" id="bk-next" type="button">&#8594;</button>
<span class="cf-gap"></span>
<button class="cf-play" id="bk-play" type="button"><i class="cf-play-ico">&#9654;</i><span class="cf-play-txt">Abspielen</span></button>
<a class="cf-open" id="bk-open" href="#" target="_blank" rel="noopener">NetEase Cloud &#8599;</a>
</div>
<div class="cf-progress"><span class="cf-bar" id="bk-bar"></span></div>
<audio id="bk-audio" preload="none"></audio>
</div>
<div class="bk-brands">
<a class="bk-brand" href="https://open.spotify.com/artist/7ok2w55yMiwbUvrlVn9mBW" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.78.78 0 0 1-1.07.26c-2.93-1.79-6.62-2.2-10.97-1.2a.78.78 0 1 1-.35-1.52c4.76-1.09 8.85-.62 12.13 1.39.37.22.49.71.26 1.07zm1.23-2.73a.97.97 0 0 1-1.34.32c-3.35-2.06-8.46-2.66-12.42-1.46a.97.97 0 1 1-.57-1.86c4.53-1.37 10.16-.7 14 1.66.46.28.6.88.33 1.34zm.11-2.85c-4.02-2.39-10.65-2.61-14.49-1.44a1.17 1.17 0 1 1-.68-2.24c4.4-1.34 11.72-1.08 16.35 1.67a1.17 1.17 0 0 1-1.18 2.01z"/></svg> Spotify</a>
<a class="bk-brand" href="https://music.163.com/#/artist?id=32607946" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3v10.55A4 4 0 1 1 17 10V6.5L9 8v9.55A4 4 0 1 1 7 14V5l12-2z"/></svg> NetEase Cloud Music</a>
</div>
<div class="bk-mark">
<img id="header-logo" src="/images/eonun2www.png" alt="Eonun" decoding="async">
</div>
</div>
<script src="/data/works.js"></script>
<script src="/js/eonun-booklet.js" defer></script>
</div>
</header>
<script>
const scrollNav = document.getElementById('scroll-nav');
const headerVideo = document.getElementById('header-video');
const videoFallback = document.getElementById('video-fallback');
let lastScrollTop = 0;
let isScrollDown = false;
// 视频错误处理
if (headerVideo) {
  headerVideo.addEventListener('error', function () {
    if (videoFallback) { videoFallback.style.display = 'block'; }
  });
  // 页面其它内容全部加载完后，再后台加载视频：加载到哪儿播到哪儿，互不拖累
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (headerVideo && !headerVideo.getAttribute('src')) {
        headerVideo.src = headerVideo.getAttribute('data-src');
        headerVideo.load();
        var pr = headerVideo.play();
        if (pr && pr.catch) { pr.catch(function () {}); }
        setTimeout(function () {
          if (headerVideo.readyState < 2 && videoFallback) {
            videoFallback.style.display = 'block';
          }
        }, 8000);
      }
    }, 50);
  });
}
// 导航随滚动收起 / 悬停顶部展开
window.addEventListener('mousemove', function (e) {
  if (window.scrollY > 0 && isScrollDown) {
    if (scrollNav) { scrollNav.style.top = e.clientY < 50 ? '-20px' : '-100px'; }
  }
});
window.addEventListener('scroll', function () {
  const scrollDistance = window.scrollY;
  if (!scrollNav) return;
  if (scrollDistance === 0) {
    scrollNav.style.top = '-20px';
    isScrollDown = false;
  } else if (scrollDistance > lastScrollTop) {
    scrollNav.style.top = '-100px';
    isScrollDown = true;
  } else {
    scrollNav.style.top = '-20px';
    isScrollDown = false;
  }
  lastScrollTop = scrollDistance;
});
document.addEventListener('DOMContentLoaded', function () {
  const aboutHeader = document.querySelector('header.about-header');
  if (aboutHeader) {
    requestAnimationFrame(function () { aboutHeader.classList.add('show-frost'); });
  }
});
</script>
<style>
.site-nav ul {
  display: flex !important;
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  gap: 30px !important;
  justify-content: flex-end;
  max-width: 1200px !important;
  margin: 0 auto !important;
}
.site-nav a {
  color: #fff !important;
  text-decoration: none !important;
  font-size: 16px !important;
  padding: 8px 12px !important;
  transition: color 0.2s ease !important;
}
.site-nav a:hover {
  color: #f2f2f2 !important;
}
.bk-sr {
  position: absolute !important;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
</style>
      <main class="pb7" role="main" style="position: relative; z-index: 2;">
<article class="hm">
<section class="hm-sec hm-sec--press">
<p class="hm-lead">Langjährige Zusammenarbeit mit internationalen Trance-Labels und Medien: Meine Releases und Künstler-Interviews wurden von RIIR Music vorgestellt, und ich wurde zu einem internationalen Radio-Takeover von AFTERHOURS eingeladen.</p>
<div class="hm-press">
<figure>
<div class="hm-frame hm-frame--tall"><div class="hm-slider" id="slider">
<a class="slide" style="opacity:1" href="https://www.r2rmusic.com/post/artist-feature-eonun" target="_blank" rel="noopener"><img src="/images/1.webp" alt="RIIR Music Künstler-Interview 1" loading="lazy" decoding="async"></a>
<a class="slide" href="https://www.r2rmusic.com/post/artist-feature-eonun" target="_blank" rel="noopener"><img src="/images/2.webp" alt="RIIR Music Künstler-Interview 2" loading="lazy" decoding="async"></a>
<a class="slide" href="https://www.r2rmusic.com/post/artist-feature-eonun" target="_blank" rel="noopener"><img src="/images/3.webp" alt="RIIR Music Künstler-Interview 3" loading="lazy" decoding="async"></a>
<a class="slide" href="https://www.r2rmusic.com/post/artist-feature-eonun" target="_blank" rel="noopener"><img src="/images/4.webp" alt="RIIR Music Künstler-Interview 4" loading="lazy" decoding="async"></a>
</div></div>
<figcaption class="hm-cap"><span>Exklusives Feature</span><em>RIIR Music · UK</em></figcaption>
<a class="hm-link" href="https://www.r2rmusic.com/post/artist-feature-eonun" target="_blank" rel="noopener">Interview vollständig lesen &#8599;</a>
</figure>
<figure>
<div class="hm-frame hm-frame--quad"><div class="hm-quad">
<img src="/images/Takeover1.webp" alt="AFTERHOURS Radio-Takeover 1" loading="lazy" decoding="async">
<img src="/images/Takeover2.webp" alt="AFTERHOURS Radio-Takeover 2" loading="lazy" decoding="async">
<img src="/images/Takeover3.webp" alt="AFTERHOURS Radio-Takeover 3" loading="lazy" decoding="async">
<img src="/images/Takeover4.webp" alt="AFTERHOURS Radio-Takeover 4" loading="lazy" decoding="async">
</div></div>
<figcaption class="hm-cap"><span>AFTERHOURS internationaler Radio-Gastauftritt</span><em>Guest Takeover</em></figcaption>
</figure>
</div>
</section>
<section class="hm-sec hm-sec--statement">
<p class="hm-statement">Fokussiert auf moderne Uplifting-/Tech-Trance-Produktion und Mastering – vom Bedroom-Mix bis zur internationalen Veröffentlichung. <strong>Weitergedachte musikalische Ästhetik</strong> und <strong>ein vollständiges, eigenes System</strong> verleihen jedem Track internationale Qualität.</p>
</section>
<section class="hm-sec hm-sec--roles">
<div class="hm-roles">
<div class="hm-role"><span class="hm-num">01</span><h3>Trance-Produzent</h3><p>Fokus auf Uplifting / Tech Trance</p></div>
<div class="hm-role"><span class="hm-num">02</span><h3>Mastering Engineer</h3><p>Professionelles Mastering für über hundert Chart-Trance-Releases</p></div>
<div class="hm-role"><span class="hm-num">03</span><h3>Mitgründer</h3><p>Zudem erster A&amp;R von Cooperation Trance</p></div>
<div class="hm-role"><span class="hm-num">04</span><h3>Label-A&amp;R</h3><p>Kuratiert mit dem Polar-Impact-Team</p></div>
</div>
</section>
<section class="hm-sec hm-sec--services">
<div class="hm-services">
<div class="hm-service"><span class="hm-num">01</span><h3>Trance-Musikengineering</h3><p>Funktion, Epik und Atmosphäre – Frequenzkonflikte, Dynamikungleichgewichte und eine flache Bühne lösen, um Mixes auf Industrieniveau mit der zentralen Spannung von Trance zu schaffen.</p></div>
<div class="hm-service"><span class="hm-num">02</span><h3>Professionelles Mastering</h3><p>Mehr Lautstärke, optimierte Spektralbalance und ein kompakter Bus – abgestimmt auf die großen Streaming-Plattformen (Spotify / Beatport).</p></div>
<div class="hm-service"><span class="hm-num">03</span><h3>Unterricht &amp; Release-Beratung</h3><p>Vier-on-eins- oder Eins-on-eins-Coaching bringt starke Trance-Releases auf den globalen Markt. Ein Prinzip ohne interne Kreise schützt die Privatsphäre der Künstler – durchgehend Single-Contact-Service und strikte Vertraulichkeit.</p></div>
</div>
</section>
<section class="hm-sec hm-sec--listen">
<div class="hm-listen">
<div class="hm-player hm-player--spotify">
<iframe data-testid="embed-iframe" src="https://open.spotify.com/embed/artist/7ok2w55yMiwbUvrlVn9mBW?utm_source=generator" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify"></iframe>
<a class="hm-cap" href="https://open.spotify.com/artist/7ok2w55yMiwbUvrlVn9mBW" target="_blank" rel="noopener"><span>Spotify</span><em>Mehr Releases &#8599;</em></a>
</div>
<div class="hm-player">
<div class="hm-crop"><iframe id="netease-player" src="https://music.163.com/outchain/player?type=0&id=17739007625&auto=0&height=430" loading="lazy" frameborder="no" marginwidth="0" marginheight="0" title="NetEase Cloud Music"></iframe></div>
<a class="hm-cap" href="https://music.163.com/playlist?id=17739007625" target="_blank" rel="noopener"><span>NetEase Cloud Music</span><em>Mehr Releases &#8599;</em></a>
</div>
</div>
</section>
<section class="hm-sec hm-sec--contact">
<p class="hm-contact-line">Mix-Anfragen · Kooperationen · DJ-Booking</p>
<p class="hm-contact-sub">Trance-Fans, Produzenten und Veranstalter sind herzlich eingeladen, sich zu melden – lasst uns gemeinsam kraftvolle Klangwellen erzeugen.</p>
<a class="hm-btn" href="/contact/index.html">Kontakt aufnehmen</a>
</section>
</article>
<script>
(function () {
  var slides = document.querySelectorAll('#slider .slide');
  if (!slides.length) return;
  var i = 0;
  function show(n) { Array.prototype.forEach.call(slides, function (s, k) { s.style.opacity = k === n ? '1' : '0'; }); }
  show(0);
  setInterval(function () { i = (i + 1) % slides.length; show(i); }, 5000);
})();
</script>
<script>
/* 网易云外链播放器：移动端会被 302 到 http 造成混合内容拦截，按 UA 直取 https 移动版 */
(function () {
  var f = document.getElementById('netease-player');
  if (f && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
    f.src = 'https://music.163.com/m/outchain/player?type=0&id=17739007625&auto=0&height=430';
  }
})();
</script>
      </main>
      <footer class="bg-black bottom-0 w-100 pa3" role="contentinfo">
  <div class="flex justify-between">
  <a class="f4 fw4 hover-white white-70 dn dib-ns pv2 ph3 no-underline" href="https://eonun-official.github.io/" >
    &copy;  Eonun 2026 
  </a>
    <div><div class="ananke-socials"></div>
</div>
  </div>
</footer>
<style>
  /* ===== en/de 移动端长文适配（≤768px，桌面零影响）===== */
  @media (max-width: 1100px) {
    article { overflow-wrap: break-word; }
    article h2:not(.fw1) { font-size: 1.1em !important; letter-spacing: 0.5px !important; }
    article h3 { font-size: 1.15em !important; overflow-wrap: break-word; }
    article p, article li { hyphens: auto; }
    .identity-item h3 { font-size: clamp(12px, 3.2vw, 14px) !important; letter-spacing: 0 !important; overflow-wrap: break-word; }
    .identity-item p { font-size: 11px !important; line-height: 1.55; overflow-wrap: break-word; }
    .cred-title { font-size: 13px !important; letter-spacing: 1px !important; }
    .block-subtitle { font-size: clamp(14px, 3.6vw, 18px); }
  }
</style>
