/* ==========================================================================
   夏璐瑶 · AI 产品经理个人作品集多页面交互引擎
   支持：home / projects / case / demos / extensions 及多图左右滑动灯箱
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const PAGE = document.body.dataset.page || 'home';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. 顶部导航滚动状态 & 移动端菜单
     ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileDrawer = $('#mobileDrawer');

  if (header && PAGE === 'home') {
    const updateHeaderScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileDrawer).forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 首页导航激活态 Scroll Spy */
  if (PAGE === 'home') {
    const navLinks = $$('.site-nav a[href^="#"]');
    const spySections = ['about', 'overview']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && spySections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle('active', a.getAttribute('href') === '#' + id);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      spySections.forEach((s) => navObserver.observe(s));
    }
  }

  /* ------------------------------------------------------------------------
     2. 首屏 18 张环形视觉画廊（首页）
     ------------------------------------------------------------------------ */
  const heroRing = $('#heroRing');
  const heroStage = $('#heroStage');

  function renderHeroRing() {
    if (!heroRing) return;
    heroRing.innerHTML = '';
    DATA.heroRing.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ring-card';
      card.setAttribute('aria-label', '查看 ' + item.label);
      card.innerHTML = `
        <img src="${item.img}" alt="${item.label}" loading="${idx < 8 ? 'eager' : 'lazy'}">
        <span class="ring-card-label">${item.label}</span>
      `;
      card.addEventListener('click', () => handleHeroAction(item.action));
      heroRing.appendChild(card);
    });
    positionHeroRing();
  }

  function positionHeroRing() {
    if (!heroRing || !heroStage) return;
    const cards = $$('.ring-card', heroRing);
    if (!cards.length || window.innerWidth <= 860) return;

    const rect = heroStage.getBoundingClientRect();
    const rx = Math.min(rect.width * 0.435, 505);
    const ry = Math.min(rect.height * 0.425, 278);
    const cardW = Math.max(82, Math.min(108, rect.width * 0.092));
    const cardH = Math.round(cardW * 0.67);
    const n = cards.length;

    cards.forEach((card, i) => {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * ry;
      const subtleRot = Math.sin(angle * 2) * 5;
      card.style.setProperty('--card-w', cardW + 'px');
      card.style.setProperty('--card-h', cardH + 'px');
      card.style.setProperty('--tx', x.toFixed(1) + 'px');
      card.style.setProperty('--ty', y.toFixed(1) + 'px');
      card.style.setProperty('--rot', subtleRot.toFixed(1) + 'deg');
    });
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (heroRing) heroRing.classList.add('is-resizing');
    positionHeroRing();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (heroRing) heroRing.classList.remove('is-resizing');
    }, 120);
  });

  function handleHeroAction(action) {
    if (!action) return;
    if (action.type === 'case') {
      window.open('./case.html?id=' + encodeURIComponent(action.id), '_blank', 'noopener');
    } else if (action.type === 'demo') {
      openDemoModal(action.id);
    } else if (action.type === 'ext') {
      openLightbox(action.index);
    }
  }

  function buildPromoVideoHtml(pv, compact) {
    if (!pv) return '';
    const chaptersHtml = pv.chapters
      ? `<ul class="promo-chapters">${pv.chapters
          .map(([t, txt]) => `<li><span class="promo-time">${t}</span><span>${txt}</span></li>`)
          .join('')}</ul>`
      : '';
    return `
      <div class="promo-video-card ${compact ? 'is-compact' : ''}">
        <div class="promo-video-frame">
          <video controls playsinline preload="metadata" poster="${pv.poster}">
            <source src="${pv.src}" type="video/mp4">
            您的浏览器暂不支持 HTML5 视频播放。
          </video>
          <span class="promo-duration-pill">${pv.duration || '00:33'} · 含 BGM</span>
        </div>
        <div class="promo-video-info">
          <span class="badge-brown">${pv.badge || 'PROMO VIDEO'}</span>
          <h4>${pv.title}</h4>
          <p>${pv.desc}</p>
          ${chaptersHtml}
        </div>
      </div>`;
  }

  let videoModalEl = null;
  function ensureVideoModal() {
    if (videoModalEl) return videoModalEl;
    const div = document.createElement('div');
    div.className = 'modal-backdrop';
    div.id = 'promoVideoModal';
    div.hidden = true;
    div.setAttribute('aria-hidden', 'true');
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.innerHTML = `
      <div class="video-modal-sheet">
        <div class="demo-sheet-header">
          <div>
            <span class="badge-brown" id="vModalBadge">PROMO VIDEO</span>
            <h3 id="vModalTitle">宣传视频</h3>
          </div>
          <button type="button" class="close-btn" id="closeVideoModal" aria-label="关闭视频">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div class="video-modal-body" id="vModalBody"></div>
      </div>`;
    document.body.appendChild(div);
    $('#closeVideoModal', div).addEventListener('click', () => hideModal(div));
    div.addEventListener('click', (e) => {
      if (e.target === div) hideModal(div);
    });
    videoModalEl = div;
    return div;
  }

  function openVideoModal(project) {
    if (!project || !project.promoVideo) return;
    const modal = ensureVideoModal();
    const pv = project.promoVideo;
    $('#vModalBadge', modal).textContent = pv.badge || 'PROMO VIDEO';
    $('#vModalTitle', modal).textContent = pv.title;
    $('#vModalBody', modal).innerHTML = `
      ${buildPromoVideoHtml(pv, true)}
      <div class="demo-modal-foot" style="margin-top:16px">
        ${project.secondaryDemoUrl ? `<a href="${project.secondaryDemoUrl}" target="_blank" rel="noopener" class="btn btn-outline-brown">${project.secondaryDemoLabel || '试玩 18 种动作 ↗'}</a>` : ''}
        ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary">${project.demoLabel || '在线体验 Demo ↗'}</a>` : ''}
      </div>`;
    showModal(modal);
    const v = $('video', modal);
    if (v) v.play().catch(() => {});
  }

  /* ------------------------------------------------------------------------
     3. 渲染深度项目复盘列表（首页点击另开独立页，projects.html 内部直跳）
     ------------------------------------------------------------------------ */
  function renderFeaturedProjects(openInNewTab) {
    const container = $('#featuredList');
    if (!container) return;

    const targetAttrs = openInNewTab ? 'target="_blank" rel="noopener"' : '';
    const arrow = openInNewTab ? '↗' : '→';

    container.innerHTML = DATA.featuredProjects
      .map((p, idx) => {
        const caseUrl = './case.html?id=' + encodeURIComponent(p.id);
        const mediaHtml = p.coverSvg
          ? `<div class="featured-media-svg">${p.coverSvg}</div>`
          : `<img src="${p.cover}" alt="${p.coverAlt || p.title}" loading="lazy">`;

        const highlightsHtml = p.highlights
          .map(
            (h) => `
            <div class="highlight-chip">
              <span>${h.k}</span>
              <strong>${h.v}</strong>
            </div>`
          )
          .join('');

        const demoBtn = p.demoUrl
          ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-outline-brown">${p.demoLabel || '在线体验 Demo ↗'}</a>`
          : '';

        const coverBlock = `
          <a class="featured-media" href="${caseUrl}" ${targetAttrs} aria-label="打开 ${p.title} 深度复盘页面">
            ${mediaHtml}
          </a>`;

        const leftMediaHtml = p.promoVideo
          ? `
            <div class="featured-media-stack">
              ${coverBlock}
              <div class="featured-promo-inline">
                <div class="featured-promo-player">
                  <video controls playsinline preload="metadata" poster="${p.promoVideo.poster}">
                    <source src="${p.promoVideo.src}" type="video/mp4">
                    您的浏览器暂不支持 HTML5 视频播放。
                  </video>
                  <span class="promo-duration-pill">${p.promoVideo.duration || '00:33'} · 含 BGM</span>
                  <button type="button" class="promo-play-overlay" aria-label="直接播放 ${p.title} 宣传片">
                    <span class="promo-play-circle">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>
                    </span>
                  </button>
                </div>
                <div class="featured-promo-meta">
                  <span class="badge-soft">33s 实机宣传片</span>
                  <h4>Mac 桌面实机演示（含 BGM）</h4>
                  ${
                    p.promoVideo.chapters
                      ? `<ul class="featured-promo-list">${p.promoVideo.chapters
                          .map(([t, txt]) => {
                            const parts = String(t).split(':').map(Number);
                            const sec = parts.length === 2 ? parts[0] * 60 + parts[1] : 0;
                            return `<li data-seek-sec="${sec}" role="button" tabindex="0" title="跳转到 ${t} 播放"><span class="promo-time">${t}</span><span>${txt.split('：')[0]}</span></li>`;
                          })
                          .join('')}</ul>`
                      : `<p>${p.promoVideo.desc}</p>`
                  }
                  <p class="featured-promo-hint">点击视频或章节时间直接播放 · 右下角支持全屏</p>
                </div>
              </div>
            </div>`
          : coverBlock;

        return `
          <article class="featured-card ${p.promoVideo ? 'has-promo-stack' : ''} ${PAGE === 'home' ? 'reveal' : ''}">
            ${leftMediaHtml}
            <div class="featured-body">
              <div class="featured-meta-row">
                <span class="badge-brown">0${idx + 1} · ${p.badge}</span>
                <span class="featured-period">${p.period}</span>
              </div>
              <h3 class="featured-title">${p.title}</h3>
              <p class="featured-summary">${p.summary}</p>
              <div class="featured-highlights">${highlightsHtml}</div>
              <div class="featured-actions">
                <a href="${caseUrl}" ${targetAttrs} class="btn btn-primary">阅读完整复盘 ${arrow}</a>
                ${demoBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    $$('.featured-promo-inline', container).forEach((wrap) => {
      const box = $('.featured-promo-player', wrap);
      const video = $('video', wrap);
      const overlay = $('.promo-play-overlay', wrap);
      if (!video || !box) return;
      if (overlay) {
        overlay.addEventListener('click', () => {
          video.play().catch(() => {});
        });
      }
      video.addEventListener('play', () => box.classList.add('is-playing'));
      video.addEventListener('ended', () => box.classList.remove('is-playing'));
      $$('[data-seek-sec]', wrap).forEach((li) => {
        const jump = () => {
          const sec = Number(li.dataset.seekSec || 0);
          video.currentTime = sec;
          video.play().catch(() => {});
        };
        li.addEventListener('click', jump);
        li.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            jump();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. 独立深度复盘文章页（case.html?id=...）
     ------------------------------------------------------------------------ */
  function renderCaseArticlePage() {
    const bodyEl = $('#caseArticleBody');
    const switcherEl = $('#caseSwitcher');
    const headerDemoBtn = $('#caseHeaderDemoBtn');
    if (!bodyEl) return;

    const params = new URLSearchParams(location.search);
    const reqId = params.get('id');
    const project = DATA.featuredProjects.find((p) => p.id === reqId) || DATA.featuredProjects[0];
    if (!project) return;

    document.title = project.title.split('｜')[0] + '｜深度项目复盘 · 夏璐瑶';

    if (headerDemoBtn) {
      if (project.demoUrl) {
        headerDemoBtn.href = project.demoUrl;
        headerDemoBtn.textContent = project.demoLabel || '在线体验 Demo ↗';
        headerDemoBtn.hidden = false;
      } else {
        headerDemoBtn.hidden = true;
      }
    }

    if (switcherEl) {
      switcherEl.innerHTML = DATA.featuredProjects
        .map(
          (p) =>
            `<a href="./case.html?id=${encodeURIComponent(p.id)}" class="case-switch-pill ${p.id === project.id ? 'active' : ''}">${p.title.split('｜')[0]}</a>`
        )
        .join('');
    }

    const kpisHtml = project.kpis
      .map((k) => `<div class="case-kpi"><span>${k.k}</span><strong>${k.v}</strong></div>`)
      .join('');

    const scopesHtml = project.scopes
      .map(
        (s) => `
        <div class="scope-card">
          <div class="scope-num">${s.num}</div>
          <h4>${s.title}</h4>
          <ul>${s.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>
        </div>`
      )
      .join('');

    const realExpHtml = project.realExperience
      ? `
      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-soft">REAL EXPERIENCE</span>
          <h3>${project.realExperience.title}</h3>
        </div>
        <p class="case-text">${project.realExperience.desc}</p>
        <div class="real-exp-grid">
          ${project.realExperience.items
            .map(
              (item, idx) => `
            <article class="real-exp-card" data-open-exp="${idx}" role="button" tabindex="0" aria-label="放大查看 ${item.title}">
              <div class="real-exp-thumb">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <span class="ext-count-pill">点击放大 ↗</span>
              </div>
              <div class="real-exp-body">
                <span class="real-exp-badge">${item.badge}</span>
                <h4>${item.title}</h4>
                <p>${item.caption}</p>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>`
      : '';

    const outputShowcaseHtml = project.outputShowcase
      ? `
      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-soft">BATCH OUTPUT</span>
          <h3>${project.outputShowcase.title}</h3>
        </div>
        <p class="case-text">${project.outputShowcase.desc}</p>
        ${
          project.outputShowcase.fields
            ? `<div class="field-pill-strip">${project.outputShowcase.fields.map((f) => `<span class="field-pill">${f}</span>`).join('')}</div>`
            : ''
        }
        <div class="output-showcase-box">
          <div class="output-showcase-scroll">
            <img src="${project.outputShowcase.img}" alt="${project.outputShowcase.caption}" loading="lazy">
          </div>
          <p class="diagram-caption">${project.outputShowcase.caption}</p>
        </div>
      </div>`
      : '';

    const timelineHtml = project.timeline
      ? `
      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-soft">ITERATION</span>
          <h3>${project.timelineTitle}</h3>
        </div>
        <div class="timeline-grid">
          ${project.timeline
            .map(
              (t) => `
            <div class="timeline-step">
              <span class="step-ver">${t.ver}</span>
              <h5>${t.title}</h5>
              <p>${t.desc}</p>
            </div>`
            )
            .join('')}
        </div>
        ${
          project.gallery
            ? `<div class="case-gallery-row">
                ${project.gallery
                  .map(
                    (g) => `
                  <figure class="case-gallery-fig">
                    <img src="${g.img}" alt="${g.caption}" loading="lazy">
                    <figcaption>${g.caption}</figcaption>
                  </figure>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>`
      : '';

    const evalTableHtml = project.evalSection
      ? `
      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-soft">EVALUATION &amp; GOVERNANCE</span>
          <h3>${project.evalSection.title}</h3>
        </div>
        <p class="case-text">${project.evalSection.desc}</p>
        <div class="case-table-wrap">
          <table class="case-table">
            <thead>
              <tr>${project.evalSection.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${project.evalSection.rows
                .map(
                  (row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`
      : '';

    const takeawaysHtml = project.takeaways
      .map(
        (t) => `
        <div class="takeaway-card">
          <h4>${t.title}</h4>
          <p>${t.desc}</p>
        </div>`
      )
      .join('');

    const demoCta = project.demoUrl
      ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
           <a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary">${project.demoLabel || '在线体验 Demo ↗'}</a>
           ${project.secondaryDemoUrl ? `<a href="${project.secondaryDemoUrl}" target="_blank" rel="noopener" class="btn btn-outline-brown">${project.secondaryDemoLabel || '动作体验 ↗'}</a>` : ''}
         </div>`
      : '';

    bodyEl.innerHTML = `
      <div>
        <div class="case-article-header-meta">
          <div class="featured-meta-row" style="margin-bottom:0">
            <span class="badge-brown">${project.badge}</span>
            <span class="featured-period">${project.period}</span>
          </div>
          ${demoCta}
        </div>
        <h1 class="case-hero-title">${project.title}</h1>
        <p class="case-hero-lead">${project.summary}</p>
        <div class="case-kpi-grid">${kpisHtml}</div>
      </div>

      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-brown">WHY</span>
          <h3>为什么做：痛点与方案对比</h3>
        </div>
        <p class="case-text">${project.why.lead}</p>
        <div class="compare-grid">
          <div class="compare-box">
            <h4>${project.why.beforeTitle}</h4>
            <ul>${project.why.beforePoints.map((pt) => `<li>${pt}</li>`).join('')}</ul>
          </div>
          <div class="compare-box is-new">
            <h4>${project.why.afterTitle}</h4>
            <ul>${project.why.afterPoints.map((pt) => `<li>${pt}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-brown">HOW</span>
          <h3>核心产品与系统链路</h3>
        </div>
        <div class="diagram-box">
          ${project.howSvg}
          <p class="diagram-caption">${project.howCaption}</p>
        </div>
      </div>

      ${project.promoVideo ? `<div class="case-block"><div class="case-block-head"><span class="badge-brown">PROMO FILM</span><h3>产品宣传片：33 秒实机体验（含 BGM）</h3></div>${buildPromoVideoHtml(project.promoVideo, false)}</div>` : ''}
      ${realExpHtml}
      ${outputShowcaseHtml}

      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-brown">SCOPE</span>
          <h3>工作拆解与关键取舍</h3>
        </div>
        <div class="scope-grid">${scopesHtml}</div>
      </div>

      ${timelineHtml}
      ${evalTableHtml}

      <div class="case-block">
        <div class="case-block-head">
          <span class="badge-brown">REFLECTION</span>
          <h3>项目沉淀与方法论思考</h3>
        </div>
        <div class="takeaway-list">${takeawaysHtml}</div>
      </div>
    `;

    if (project.realExperience) {
      const expImages = project.realExperience.items.map((it) => ({
        src: it.img,
        caption: `${it.badge} · ${it.caption}`
      }));
      $$('[data-open-exp]', bodyEl).forEach((card) => {
        const idx = Number(card.dataset.openExp);
        const openIt = () =>
          openGalleryLightbox({
            cat: 'REAL EXPERIENCE · 真实用户体验',
            title: project.title.split('｜')[0] + ' · macOS 实机运行实拍',
            images: expImages,
            initialIndex: idx,
            linkUrl: project.demoUrl,
            linkLabel: project.demoLabel || '在线体验 Demo ↗'
          });
        card.addEventListener('click', openIt);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openIt();
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. 渲染个人产品 Demo（首页 2×2 网格 + demos.html 展开式页面）
     ------------------------------------------------------------------------ */
  function renderPersonalDemos() {
    const grid = $('#demoGrid');
    if (grid) {
      grid.innerHTML = DATA.personalDemos
        .map(
          (d) => `
          <article class="demo-card reveal">
            <div class="demo-thumb" data-open-demo="${d.id}" role="button" tabindex="0" aria-label="查看 ${d.title} 产品思路">
              <img src="${d.img}" alt="${d.title} 界面截图" loading="lazy">
            </div>
            <div class="demo-card-body">
              <div class="demo-head-row">
                <h3 class="demo-title">${d.title}</h3>
                <span class="badge-soft">${d.tag}</span>
              </div>
              <p class="demo-one-liner">${d.oneLiner}</p>
              <div class="demo-card-foot">
                <button type="button" class="demo-text-btn" data-open-demo="${d.id}">
                  功能与设计思路 <span>↗</span>
                </button>
                <a href="${d.launchUrl}" target="_blank" rel="noopener" class="demo-launch-link">${d.launchLabel}</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      $$('[data-open-demo]', grid).forEach((el) => {
        el.addEventListener('click', () => openDemoModal(el.dataset.openDemo));
        if (el.getAttribute('role') === 'button') {
          el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openDemoModal(el.dataset.openDemo);
            }
          });
        }
      });
    }

    const expanded = $('#demoExpandedList');
    if (expanded) {
      expanded.innerHTML = DATA.personalDemos
        .map((d) => {
          const caseBtn = d.caseId
            ? `<a href="./case.html?id=${encodeURIComponent(d.caseId)}" class="btn btn-outline-brown">阅读完整项目复盘 →</a>`
            : '';
          const realStrip = d.realGallery
            ? `
              <div class="demo-real-strip">
                <div class="demo-real-head">
                  <span class="badge-soft">REAL EXPERIENCE</span>
                  <span>真实 macOS 桌面运行与用户体验实拍（点击放大并左右滑动）</span>
                </div>
                <div class="demo-real-grid">
                  ${d.realGallery
                    .map(
                      (g, gi) => `
                    <figure class="demo-real-fig" data-demo-real="${d.id}" data-real-idx="${gi}" role="button" tabindex="0">
                      <img src="${g.img}" alt="${g.caption}" loading="lazy">
                      <figcaption>${g.caption}</figcaption>
                    </figure>`
                    )
                    .join('')}
                </div>
              </div>`
            : '';
          const extraOutput = d.extraImg
            ? `
              <div class="output-showcase-box demo-extra-output">
                <div class="output-showcase-scroll">
                  <img src="${d.extraImg}" alt="${d.extraCaption || d.title}" loading="lazy">
                </div>
                <p class="diagram-caption">${d.extraCaption || ''}</p>
              </div>`
            : '';
          return `
            <article class="demo-expanded-card">
              <div class="demo-expanded-top">
                <div class="demo-expanded-media">
                  <img src="${d.img}" alt="${d.title} 界面截图" loading="lazy">
                </div>
                <div class="demo-expanded-intro">
                  <span class="badge-brown">${d.tag}</span>
                  <h2>${d.title}</h2>
                  <p>${d.oneLiner}</p>
                  <div class="featured-actions">
                    <a href="${d.launchUrl}" target="_blank" rel="noopener" class="btn btn-primary">${d.launchLabel}</a>
                    ${d.secondaryUrl ? `<a href="${d.secondaryUrl}" target="_blank" rel="noopener" class="btn btn-outline-brown">${d.secondaryLabel || '动作体验 →'}</a>` : ''}
                    ${caseBtn}
                  </div>
                </div>
              </div>
              ${d.promoVideo ? buildPromoVideoHtml(d.promoVideo, true) : ''}
              ${realStrip}
              ${extraOutput}
              <div class="demo-two-col">
                <div class="demo-col-box">
                  <h4>产品功能（What）</h4>
                  <ul>${d.features.map((f) => `<li>${f}</li>`).join('')}</ul>
                </div>
                <div class="demo-col-box why-box">
                  <h4>设计思路（Why）</h4>
                  <ul>${d.designWhy.map((w) => `<li>${w}</li>`).join('')}</ul>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      $$('[data-demo-real]', expanded).forEach((fig) => {
        const demoObj = DATA.personalDemos.find((x) => x.id === fig.dataset.demoReal);
        if (!demoObj || !demoObj.realGallery) return;
        const idx = Number(fig.dataset.realIdx);
        const imgs = demoObj.realGallery.map((g) => ({ src: g.img, caption: g.caption }));
        const openIt = () =>
          openGalleryLightbox({
            cat: 'REAL EXPERIENCE · 真实用户体验',
            title: demoObj.title + ' · 实机运行体验',
            images: imgs,
            initialIndex: idx,
            linkUrl: demoObj.launchUrl,
            linkLabel: demoObj.launchLabel
          });
        fig.addEventListener('click', openIt);
        fig.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openIt();
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. 渲染个人延伸卡片（首页横向轮播 + extensions.html 网格，含「共 N 张」角标）
     ------------------------------------------------------------------------ */
  function buildExtCardsHtml() {
    return DATA.extensions
      .map((ext, i) => {
        const count = (ext.images && ext.images.length) || 1;
        return `
          <article class="ext-card" data-open-ext="${i}" role="button" tabindex="0" aria-label="打开 ${ext.title}（共 ${count} 张，支持左右滑动）">
            <div class="ext-thumb">
              <img src="${ext.img}" alt="${ext.title}" loading="lazy">
              <span class="ext-count-pill">共 ${count} 张</span>
            </div>
            <div class="ext-body">
              <span class="ext-cat">${ext.cat}</span>
              <h3 class="ext-title">${ext.title}</h3>
              <p class="ext-desc">${ext.desc}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderExtensions() {
    const track = $('#extensionsTrack');
    const grid = $('#extensionsGrid');
    const host = track || grid;
    if (!host) return;

    host.innerHTML = buildExtCardsHtml();

    $$('[data-open-ext]', host).forEach((card) => {
      const idx = Number(card.dataset.openExt);
      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    if (track) {
      const prevBtn = $('#extPrev');
      const nextBtn = $('#extNext');
      if (prevBtn) prevBtn.addEventListener('click', () => track.scrollBy({ left: -350, behavior: 'smooth' }));
      if (nextBtn) nextBtn.addEventListener('click', () => track.scrollBy({ left: 350, behavior: 'smooth' }));
    }
  }

  /* ------------------------------------------------------------------------
     7. Demo 双栏详情弹窗（首页）
     ------------------------------------------------------------------------ */
  const demoModal = $('#demoModal');
  const demoModalTag = $('#demoModalTag');
  const demoModalTitle = $('#demoModalTitle');
  const demoModalBody = $('#demoModalBody');

  function openDemoModal(id) {
    const demo = DATA.personalDemos.find((d) => d.id === id);
    if (!demo || !demoModal) return;

    demoModalTag.textContent = demo.tag;
    demoModalTitle.textContent = demo.title;

    const deepLinkBtn = demo.caseId
      ? `<a href="./case.html?id=${encodeURIComponent(demo.caseId)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">在新页面阅读完整复盘 ↗</a>`
      : `<span class="featured-period">离线可交互 · 零额外配置</span>`;

    const realStripModal = demo.realGallery
      ? `
        <div class="demo-real-strip">
          <div class="demo-real-head">
            <span class="badge-soft">REAL EXPERIENCE</span>
            <span>真实 macOS 桌面运行实拍（点击可放大左右滑动）</span>
          </div>
          <div class="demo-real-grid">
            ${demo.realGallery
              .map(
                (g, gi) => `
              <figure class="demo-real-fig" data-modal-real="${gi}" role="button" tabindex="0">
                <img src="${g.img}" alt="${g.caption}" loading="lazy">
                <figcaption>${g.caption}</figcaption>
              </figure>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const extraBlock = demo.extraImg
      ? `
        <div class="output-showcase-box demo-extra-output">
          <div class="output-showcase-scroll">
            <img src="${demo.extraImg}" alt="${demo.extraCaption || demo.title}">
          </div>
          <p class="diagram-caption">${demo.extraCaption || ''}</p>
        </div>`
      : '';

    demoModalBody.innerHTML = `
      <div class="demo-modal-preview">
        <img src="${demo.img}" alt="${demo.title} 界面截图">
      </div>
      ${demo.promoVideo ? buildPromoVideoHtml(demo.promoVideo, true) : ''}
      ${realStripModal}
      ${extraBlock}
      <div class="demo-two-col">
        <div class="demo-col-box">
          <h4>产品功能（What）</h4>
          <ul>${demo.features.map((f) => `<li>${f}</li>`).join('')}</ul>
        </div>
        <div class="demo-col-box why-box">
          <h4>设计思路（Why）</h4>
          <ul>${demo.designWhy.map((w) => `<li>${w}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="demo-modal-foot">
        ${deepLinkBtn}
        ${demo.secondaryUrl ? `<a href="${demo.secondaryUrl}" target="_blank" rel="noopener" class="btn btn-outline-brown">${demo.secondaryLabel || '试玩 18 种动作 ↗'}</a>` : ''}
        <a href="${demo.launchUrl}" target="_blank" rel="noopener" class="btn btn-primary">${demo.launchLabel}</a>
      </div>
    `;

    showModal(demoModal);
    if (demo.realGallery) {
      const imgs = demo.realGallery.map((g) => ({ src: g.img, caption: g.caption }));
      $$('[data-modal-real]', demoModalBody).forEach((fig) => {
        const idx = Number(fig.dataset.modalReal);
        fig.addEventListener('click', () => {
          openGalleryLightbox({
            cat: 'REAL EXPERIENCE · 真实用户体验',
            title: demo.title + ' · 实机运行体验',
            images: imgs,
            initialIndex: idx,
            linkUrl: demo.launchUrl,
            linkLabel: demo.launchLabel
          });
        });
      });
    }
    demoModalBody.scrollTop = 0;
    requestAnimationFrame(() => {
      demoModalBody.scrollTop = 0;
    });
  }

  /* ------------------------------------------------------------------------
     8. 多图左右滑动灯箱（支持触控滑动、鼠标拖拽、箭头按钮、键盘 ←/→ 与缩略图切换）
     ------------------------------------------------------------------------ */
  const lightboxModal = $('#lightboxModal');
  const lightboxCat = $('#lightboxCat');
  const lightboxTitle = $('#lightboxTitle');
  const lightboxCounter = $('#lightboxCounter');
  const lightboxSlides = $('#lightboxSlides');
  const lightboxThumbs = $('#lightboxThumbs');
  const lightboxDesc = $('#lightboxDesc');
  const lightboxLink = $('#lightboxLink');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');

  let currentExtImages = [];
  let currentSlideIdx = 0;
  let slideScrollRaf = null;

  function updateSlideUI(idx) {
    const total = currentExtImages.length;
    if (!total) return;
    currentSlideIdx = Math.max(0, Math.min(idx, total - 1));
    const current = currentExtImages[currentSlideIdx];

    if (lightboxCounter) lightboxCounter.textContent = `${currentSlideIdx + 1} / ${total}`;
    if (lightboxDesc) lightboxDesc.textContent = current.caption || '';
    if (lightboxPrev) {
      lightboxPrev.hidden = total <= 1;
      lightboxPrev.disabled = currentSlideIdx === 0;
    }
    if (lightboxNext) {
      lightboxNext.hidden = total <= 1;
      lightboxNext.disabled = currentSlideIdx === total - 1;
    }
    if (lightboxThumbs) {
      lightboxThumbs.hidden = total <= 1;
      const btns = $$('.lightbox-thumb-btn', lightboxThumbs);
      btns.forEach((b, i) => {
        const isActive = i === currentSlideIdx;
        b.classList.toggle('active', isActive);
        if (isActive) {
          b.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        }
      });
    }
  }

  function goToSlide(idx, instant) {
    const total = currentExtImages.length;
    if (!total || !lightboxSlides) return;
    const clamped = Math.max(0, Math.min(idx, total - 1));
    const width = lightboxSlides.clientWidth;
    lightboxSlides.scrollTo({
      left: clamped * width,
      behavior: instant ? 'auto' : 'smooth'
    });
    updateSlideUI(clamped);
  }

  function openGalleryLightbox({ cat, title, images, initialIndex = 0, linkUrl, linkLabel }) {
    if (!lightboxModal || !lightboxSlides || !images || !images.length) return;

    currentExtImages = images;
    currentSlideIdx = Math.max(0, Math.min(initialIndex, images.length - 1));

    lightboxCat.textContent = cat || '';
    lightboxTitle.textContent = title || '';
    if (lightboxLink) {
      if (linkUrl) {
        lightboxLink.href = linkUrl;
        if (linkLabel) lightboxLink.textContent = linkLabel;
        lightboxLink.hidden = false;
      } else {
        lightboxLink.hidden = true;
      }
    }

    lightboxSlides.innerHTML = currentExtImages
      .map(
        (imgObj, i) => `
        <div class="lightbox-slide" data-slide-idx="${i}">
          <img src="${imgObj.src}" alt="${imgObj.caption || title}" loading="${i < 2 ? 'eager' : 'lazy'}">
        </div>`
      )
      .join('');

    if (lightboxThumbs) {
      lightboxThumbs.innerHTML = currentExtImages
        .map(
          (imgObj, i) => `
          <button type="button" class="lightbox-thumb-btn ${i === currentSlideIdx ? 'active' : ''}" data-thumb-idx="${i}" aria-label="查看第 ${i + 1} 张">
            <img src="${imgObj.src}" alt="缩略图 ${i + 1}">
          </button>`
        )
        .join('');

      $$('.lightbox-thumb-btn', lightboxThumbs).forEach((btn) => {
        btn.addEventListener('click', () => goToSlide(Number(btn.dataset.thumbIdx), false));
      });
    }

    showModal(lightboxModal);
    requestAnimationFrame(() => {
      goToSlide(currentSlideIdx, true);
      lightboxSlides.focus({ preventScroll: true });
    });
  }

  function openLightbox(index) {
    const item = DATA.extensions[index];
    if (!item) return;
    const imgs =
      item.images && item.images.length
        ? item.images
        : [{ src: item.img, caption: item.desc }];
    openGalleryLightbox({
      cat: item.cat,
      title: item.title,
      images: imgs,
      initialIndex: 0,
      linkUrl: item.link || './visual-portfolio/index.html',
      linkLabel: '在完整视觉作品集中查看 ↗'
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => goToSlide(currentSlideIdx - 1, false));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => goToSlide(currentSlideIdx + 1, false));
  }

  /* 同步左右滑动位置与当前索引/文案 */
  if (lightboxSlides) {
    lightboxSlides.addEventListener(
      'scroll',
      () => {
        if (slideScrollRaf) cancelAnimationFrame(slideScrollRaf);
        slideScrollRaf = requestAnimationFrame(() => {
          const w = lightboxSlides.clientWidth;
          if (w > 0) {
            const idx = Math.round(lightboxSlides.scrollLeft / w);
            if (idx !== currentSlideIdx) updateSlideUI(idx);
          }
        });
      },
      { passive: true }
    );

    /* 桌面端鼠标左右拖拽滑动支持 */
    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    lightboxSlides.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return; // 触屏交给原生顺滑滚动
      dragging = true;
      startX = e.clientX;
      startLeft = lightboxSlides.scrollLeft;
      lightboxSlides.classList.add('is-dragging');
      lightboxSlides.setPointerCapture(e.pointerId);
    });

    lightboxSlides.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      lightboxSlides.scrollLeft = startLeft - dx;
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      lightboxSlides.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 48) {
        goToSlide(currentSlideIdx + (dx < 0 ? 1 : -1), false);
      } else {
        goToSlide(currentSlideIdx, false);
      }
    };

    lightboxSlides.addEventListener('pointerup', endDrag);
    lightboxSlides.addEventListener('pointercancel', endDrag);
  }

  /* ------------------------------------------------------------------------
     9. 通用弹窗控制、键盘事件、复制邮箱与滚动显现
     ------------------------------------------------------------------------ */
  function showModal(el) {
    el.hidden = false;
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function hideModal(el) {
    if (!el || el.hidden) return;
    el.querySelectorAll('video').forEach((v) => { try { v.pause(); } catch (_) {} });
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    const anyOpen = [demoModal, lightboxModal, videoModalEl].some((m) => m && !m.hidden);
    if (!anyOpen) document.body.classList.remove('modal-open');
  }

  [
    [demoModal, '#closeDemoModal'],
    [lightboxModal, '#closeLightbox']
  ].forEach(([modal, closeSel]) => {
    if (!modal) return;
    const closeBtn = $(closeSel);
    if (closeBtn) closeBtn.addEventListener('click', () => hideModal(modal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) hideModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideModal(lightboxModal);
      hideModal(demoModal);
      hideModal(videoModalEl);
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentSlideIdx - 1, false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(currentSlideIdx + 1, false);
      }
    }
  });

  /* 复制邮箱 */
  const copyEmailBtn = $('#copyEmailBtn');
  const toast = $('#toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'xialuyao20020329@163.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('已复制邮箱：' + email);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('已复制邮箱：' + email);
      }
    });
  }

  /* 滚动渐入观察器 */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    items.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. 按当前页面初始化
     ------------------------------------------------------------------------ */
  if (PAGE === 'home') {
    renderHeroRing();
    renderFeaturedProjects(true);
    renderPersonalDemos();
    renderExtensions();
    initReveal();
  } else if (PAGE === 'projects') {
    renderFeaturedProjects(false);
  } else if (PAGE === 'case') {
    renderCaseArticlePage();
  } else if (PAGE === 'demos') {
    renderPersonalDemos();
  } else if (PAGE === 'extensions') {
    renderExtensions();
  }
})();
