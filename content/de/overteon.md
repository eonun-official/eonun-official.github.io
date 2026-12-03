---
title: "Overteon — 谐波注入 EQ | Eonun"
description: "Overteon 0.9.34：免费、闭源的 Windows VST3 谐波注入 EQ。"
body_class: "ma0 avenir bg-near-white development is-section is-section page-overteon"
extra_css:
  - css/overteon-page.css
---
<header>
  <nav class="ov-nav">
    <a class="ov-nav-brand" href="../index.html">EONUN</a>
    <div class="ov-nav-links">
      <a href="../shop/index.html">Shop</a>
      <a href="../music-services/index.html">Services</a>
      <a href="../instructions/index.html">Instructions</a>
      <a href="../about/index.html">About</a>
      <a href="../contact/index.html">Contact</a>
    </div>
  </nav>
</header>
<main>
  <article class="ov-doc">
    <section class="ov-intro">
      <div class="ov-intro-label">EONUN / SOFTWARE — 0.9.34</div>
      <h1>Overteon</h1>
      <div class="ov-intro-side">FREE / CLOSED SOURCE<br />WINDOWS 64-BIT<br />VST3</div>
      <p class="ov-intro-desc">干声不动，只叠加新生成的谐波。<br />侧链 EQ、饱和与谐波提取，在同一条信号链上。</p>
      <div class="ov-actions">
        <button type="button" class="ov-btn primary" data-overteon-download="overteon-0.9.34-win-x64" title="下载接口预留，正式包发布后开放">免费下载</button>
        <a class="ov-btn ghost" href="../shop/index.html">返回商店</a>
      </div>
      <p class="ov-note">下载即将开放。</p>
    </section>
    <figure class="ov-hero">
      <img src="/images/overteon/overteon-hero.jpg" alt="Overteon 0.9.34 界面" />
      <figcaption>Overteon 0.9.34 — 侧链 EQ / 后置 EQ / HARM 环</figcaption>
    </figure>
    <section class="ov-block">
      <div class="ov-block-num">01 / 工作方式</div>
      <div class="ov-block-body">
        <h2>只加不减</h2>
        <p>SC EQ 决定饱和器听到的频率分布；系统只在过采样域内提取新生成的谐波，再用反向 EQ 抵消线性分量，最后与干声相加。</p>
        <p>输出 = 干声 + 谐波层。谐波支路不含原始信号。</p>
      </div>
    </section>
    <section class="ov-block">
      <div class="ov-block-num">02 / 特性</div>
      <div class="ov-block-body">
        <div class="ov-grid">
          <div class="ov-tile"><h3><span>01</span>双 EQ</h3><p>侧链与后置各五个可编辑节点。</p></div>
          <div class="ov-tile"><h3><span>02</span>饱和</h3><p>TANH · TUBE · TAPE。</p></div>
          <div class="ov-tile"><h3><span>03</span>模式</h3><p>CLASSIC · HARMONIC · SCHRANZ。</p></div>
          <div class="ov-tile"><h3><span>04</span>输出限制</h3><p>OFF · CLIP · MODERN · TRUE PEAK。</p></div>
          <div class="ov-tile"><h3><span>05</span>立体声</h3><p>ST · MID · SIDE · M/S。</p></div>
          <div class="ov-tile"><h3><span>06</span>皮肤</h3><p>离线生成与验签。</p></div>
        </div>
      </div>
    </section>
    <section class="ov-block">
      <div class="ov-block-num">03 / 界面</div>
      <div class="ov-block-body">
        <div class="ov-shots">
          <figure class="ov-shot"><img src="/images/overteon/overteon-knobs.png" alt="旋钮区" /><figcaption><strong>旋钮区</strong>INPUT — OUTPUT</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-harm-ring.png" alt="HARM 环" /><figcaption><strong>HARM 环</strong>谐波强度与电平表</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-air-output.png" alt="AIR PROTECT 与 OUTPUT" /><figcaption><strong>AIR PROTECT / OUTPUT</strong>高频保护与输出增益</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-mode.png" alt="MODE 下拉" /><figcaption><strong>MODE</strong>三种工作模式</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-stereo.png" alt="STEREO 下拉" /><figcaption><strong>STEREO</strong>声场处理范围</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-saturation.png" alt="SATURATION 下拉" /><figcaption><strong>SATURATION</strong>非线性曲线</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-bypass.png" alt="旁通与 A/B" /><figcaption><strong>BYP / A/B / INIT</strong>快捷操作</figcaption></figure>
          <figure class="ov-shot"><img src="/images/overteon/overteon-display-settings.png" alt="显示设置" /><figcaption><strong>显示设置</strong>监视与量程</figcaption></figure>
        </div>
      </div>
    </section>
    <section class="ov-block">
      <div class="ov-block-num">04 / 运行要求</div>
      <div class="ov-block-body">
        <table class="ov-spec">
          <tr><th>系统</th><td>Windows 64-bit</td></tr>
          <tr><th>宿主</th><td>支持 VST3</td></tr>
          <tr><th>运行时</th><td>Microsoft Edge WebView2</td></tr>
          <tr><th>安装</th><td>将 Overteon.vst3 复制到 VST3 目录并重新扫描</td></tr>
        </table>
      </div>
    </section>
  </article>
</main>
<footer class="ov-foot">
  <span>EONUN © 2026</span>
  <span>OVERTEON 0.9.34</span>
</footer>
