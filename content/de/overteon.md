---
title: "Overteon 免费谐波注入 EQ 效果器 | Eonun"
description: "Overteon 0.9.34：侧链 EQ、饱和、谐波提取与后置 EQ 合为一体。免费、闭源发布、Windows x64 VST3。"
body_class: "ma0 avenir bg-near-white development is-section is-section page-overteon"
extra_css:
  - css/overteon-page.css
---
<header class="ov-top">
  <div class="nav-container" id="scroll-nav" style="position: fixed; top: -20px; left: 0; width: 100%; z-index: 9999; padding: 10px 20px; box-sizing: border-box; transition: top 0.3s ease;">
    <nav class="pv3 ph3 ph4-ns" role="navigation">
  <div class="flex-l center items-center justify-between">
    <a href="../index.html" class="f3 fw2 hover-white white-90 dib no-underline" style="position: relative; top: -2px;">
        <span style="font-family: 'EDIX' !important; color: #ffffff !important; font-size: 1.2em !important; font-weight: 800 !important; letter-spacing: 0.5ch !important; text-shadow: 0 0 3px rgba(255,255,255,0.6) !important; position: relative; top: -1px; display: inline-block;">Eonun</span>
    </a>
    <div class="flex-l items-center">
        <ul class="pl0 mr3" style="display: flex !important; list-style: none !important; margin: 0 !important; padding: 0 !important; gap: 20px !important;">
          <li class="list f5 f4-ns fw4 dib pr3"><a class="hover-white white-90 no-underline" href="../shop/index.html" title="Shop page" style="color: #ffffff !important;">Shop</a></li>
          <li class="list f5 f4-ns fw4 dib pr3"><a class="hover-white white-90 no-underline" href="../music-services/index.html" title="Music Services page">Music Services</a></li>
          <li class="list f5 f4-ns fw4 dib pr3"><a class="hover-white white-90 no-underline" href="../instructions/index.html" title="Instructions page">Instructions</a></li>
          <li class="list f5 f4-ns fw4 dib pr3"><a class="hover-white white-90 no-underline" href="../about/index.html" title="About page">About</a></li>
          <li class="list f5 f4-ns fw4 dib pr3"><a class="hover-white white-90 no-underline" href="../contact/index.html" title="Contact page">Contact</a></li>
        </ul>
      <div class="ananke-socials"></div>
    </div>
  </div>
    </nav>
  </div>
</header>
<main class="pb7" role="main">
  <article class="ov-doc">
    <div class="ov-titlebar">
      <h1>OVERTEON</h1>
      <div class="ov-meta">0.9.34<br />FREE / CLOSED SOURCE<br />WINDOWS · VST3</div>
    </div>
    <figure class="ov-hero">
      <img src="/images/overteon/overteon-hero.jpg" alt="Overteon 0.9.34 完整界面" />
      <figcaption>01 — 完整界面：上方侧链 EQ，下方后置 EQ，中央为 HARM 环与四路电平表。</figcaption>
    </figure>
    <section class="ov-row">
      <div class="ov-row-label">02 / 产品</div>
      <div class="ov-row-body">
        <p>Overteon 把侧链 EQ、非线性饱和、谐波提取与后置 EQ 组织在同一信号拓扑里。它不是简单的“失真后混干声”：SC EQ 先决定饱和器“听到”的频率分布，系统只在过采样域内提取新产生的谐波，再用精确的反向 EQ 抵消线性分量，最后把纯谐波层与经过延迟对齐的干声相加。</p>
        <p>因此 Harmonic 模式的输出可以写成：<strong>干声 + 谐波层</strong>。谐波支路本身不含原始信号，干声也从不经过 SC EQ 及其反向均衡；两者相加后才进入 Post EQ、输出增益与限制器。</p>
        <div class="ov-actions">
          <button type="button" class="ov-btn primary" data-overteon-download="overteon-0.9.34-win-x64" title="下载接口预留，正式包发布后开放">免费下载 · 即将开放</button>
          <a class="ov-btn ghost" href="../shop/index.html">返回商店</a>
        </div>
        <p class="ov-note">下载接口已预留；正式发布包上线后即可在此处开放下载。</p>
      </div>
    </section>
    <section class="ov-row">
      <div class="ov-row-label">03 / 核心特性</div>
      <div class="ov-row-body">
        <div class="ov-grid">
          <div class="ov-tile"><h3><span>01</span>两级独立 EQ</h3><p>SC EQ 与 Post EQ 各五个可编辑节点：前者塑造谐波的颜色与密度，后者整理最终输出。</p></div>
          <div class="ov-tile"><h3><span>02</span>三种饱和形态</h3><p>TANH / TUBE / TAPE，运行在独立的饱和过采样域内。</p></div>
          <div class="ov-tile"><h3><span>03</span>三种工作模式</h3><p>CLASSIC 常规饱和、HARMONIC 只叠加新谐波、SCHRANZ 监听失真前信号。</p></div>
          <div class="ov-tile"><h3><span>04</span>输出限制器</h3><p>OFF / CLIP / MODERN / TRUE PEAK，位于输出增益之后兜底。</p></div>
          <div class="ov-tile"><h3><span>05</span>立体声与旁通</h3><p>ST / MID / SIDE / M/S 处理，旁通、A/B 快照与 INIT 一键初始化。</p></div>
          <div class="ov-tile"><h3><span>06</span>皮肤系统</h3><p>Community 短码离线生成配色与展示 ID，Author v3 长码支持 Ed25519 离线验签。</p></div>
        </div>
      </div>
    </section>
    <section class="ov-row">
      <div class="ov-row-label">04 / 模式</div>
      <div class="ov-row-body">
        <div class="ov-grid">
          <div class="ov-tile"><h3><span>01</span>CLASSIC</h3><p>常规饱和、干湿混合，最后用 Post EQ 收尾。</p></div>
          <div class="ov-tile"><h3><span>02</span>HARMONIC · 默认</h3><p>保留干声，只叠加经过塑形的新谐波，适合增加密度而不改变原信号。</p></div>
          <div class="ov-tile"><h3><span>03</span>SCHRANZ</h3><p>直接监听并使用 SC EQ 塑形后的失真前信号，适合做声音设计。</p></div>
        </div>
      </div>
    </section>
    <section class="ov-row">
      <div class="ov-row-label">05 / 界面细节</div>
      <div class="ov-row-body">
        <div class="ov-shot"><img src="/images/overteon/overteon-knobs.png" alt="Overteon 旋钮区" /><div><h3><span>01</span>旋钮区</h3><p>INPUT / DRIVE / EVEN-ODD / HARMONICS / HARM GAIN / AIR PROTECT / OUTPUT，主参数一目了然。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-harm-ring.png" alt="Overteon HARM 环与电平表" /><div><h3><span>02</span>HARM 环与电平表</h3><p>中央的 HARM 环显示谐波强度，四路电平表给出输入与输出的实时电平和 Peak Hold。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-air-output.png" alt="Overteon AIR PROTECT 与 OUTPUT 旋钮" /><div><h3><span>03</span>AIR PROTECT 与 OUTPUT</h3><p>高频保护与输出增益旋钮，收尾时控制整体响度与空气感。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-mode.png" alt="Overteon MODE 下拉菜单" /><div><h3><span>04</span>MODE 下拉</h3><p>CLASSIC / HARMONIC / SCHRANZ 三种模式即时切换。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-stereo.png" alt="Overteon STEREO 下拉菜单" /><div><h3><span>05</span>STEREO 下拉</h3><p>ST / MID / SIDE / M/S，可选择只处理中央、两侧或中侧矩阵。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-saturation.png" alt="Overteon SATURATION 下拉菜单" /><div><h3><span>06</span>SATURATION 下拉</h3><p>TANH / TUBE / TAPE 三种非线性曲线，决定谐波的取向。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-bypass.png" alt="Overteon 旁通与 A/B 操作" /><div><h3><span>07</span>旁通、A/B 与 INIT</h3><p>BYP 旁通、A/B 快照对比、A&gt;B 复制与 INIT 初始化，都在中央区域一键完成。</p></div></div>
        <div class="ov-shot"><img src="/images/overteon/overteon-display-settings.png" alt="Overteon 显示设置" /><div><h3><span>08</span>显示设置</h3><p>谐波监视、频谱模式、电平表释放、限制器环量程与窗口尺寸都可以在此调整。</p></div></div>
      </div>
    </section>
    <section class="ov-row">
      <div class="ov-row-label">06 / 运行要求</div>
      <div class="ov-row-body">
        <table class="ov-spec">
          <tr><th>系统</th><td>64 位 Windows</td></tr>
          <tr><th>宿主</th><td>支持 VST3 的 DAW 或插件宿主</td></tr>
          <tr><th>界面运行时</th><td>Microsoft Edge WebView2 Runtime（Windows 11 通常已自带）</td></tr>
          <tr><th>安装</th><td>解压后将完整的 Overteon.vst3 文件夹复制到 C:\Program Files\Common Files\VST3\，重启宿主并重新扫描插件</td></tr>
        </table>
        <p class="ov-note">免费、闭源发布。Overteon 名称与标识归项目所有。</p>
      </div>
    </section>
  </article>
</main>
<footer class="bg-black bottom-0 w-100 pa3" role="contentinfo">
  <div class="flex justify-between">
  <a class="f4 fw4 hover-white white-70 dn dib-ns pv2 ph3 no-underline" href="../index.html">&copy;  Eonun 2026 </a>
    <div><div class="ananke-socials"></div></div>
  </div>
</footer>
<script>
(function () {
  var scrollNav = document.getElementById('scroll-nav');
  if (!scrollNav) return;
  var last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y === 0 || y < last) scrollNav.style.top = '-20px';
    else scrollNav.style.top = '-100px';
    last = y;
  });
})();
</script>
