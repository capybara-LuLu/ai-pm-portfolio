(() => {
  'use strict';

  const projects = [
    {
      id: 'lab',
      title: '课题组科研插画与研究框架图',
      category: '科研制图',
      brief: '为课题组绘制宇宙微生物摘要图，重排论文研究框架，并为学术汇报编排土壤元素循环配图。',
      summary: '宇宙微生物摘要图先后修改至第五版，将宇宙现象与微生物学概念上下对照。论文框架图将研究环节分成四组，与中心流程相连。汇报配图以元素符号、微生物图标和箭头呈现土壤中的碳、氮、磷循环。',
      cover: ['lab-cosmos'],
      images: [
        ['lab-cosmos', '宇宙微生物科研摘要图，第五版。绘制与排版，留有可编辑的 Illustrator 源稿。'],
        ['lab-framework', '课题组论文研究框架图。个人分工为图稿重排与视觉美化。'],
        ['lab-soil', '土壤碳、氮、磷循环示意图。用于 2026 年 4 月课题组学术汇报，个人分工为配图与排版。']
      ]
    },
    {
      id: 'teens',
      title: '《科学少年》环保科普约稿',
      category: '科普写作',
      brief: '以“璐璐”署名，为“少年记者会”栏目撰写《科技助力，才是环保最优解！》。',
      summary: '2025 年 9 月刊于《课堂内外·科学少年》初中版。以少年读者的五个提问串起全文，从塑料降解、可降解吸管写到城市热岛、新能源汽车与人工智能在环保中的应用。',
      cover: ['teens-byline'],
      images: [
        ['teens-byline', '第 18 页刊页节选，可见文章题名及署名“文 / 璐璐”。'],
        ['teens-cover', '刊载这篇约稿的 2025 年 9 月《科学少年》初中版封面。']
      ]
    },
    {
      id: 'season',
      title: '二十四节气系列海报',
      category: '官微内容',
      brief: '为学院官微设计 7 期节气海报，系列累计阅读量超 1,000。',
      summary: '固定学院标识、节气题字和日期的位置，再用景物与配色区分时节。系列保留了发布成图和可继续修改的 PSD 源文件。',
      cover: ['season-snow', 'season-spring', 'season-insects'],
      images: [
        ['season-snow', '小雪海报，雪覆田垄与远山。'],
        ['season-heavy', '大雪海报，暮色中的村落与积雪。'],
        ['season-winter', '冬至海报，蓝白色调的雪村。'],
        ['season-cold', '大寒海报，列车穿过山间雪原。'],
        ['season-spring', '立春海报，以新绿和初绽的花朵表现春意。'],
        ['season-insects', '惊蛰海报，暖色花田与初升的太阳。']
      ]
    },
    {
      id: 'friday',
      title: '青松 Friday 研究生交流会',
      category: '活动视觉',
      brief: '将同一场交流会的嘉宾、议程和报名信息编成海报、折页与投屏稿。',
      summary: '第一期围绕“科研攻关”展开。海报提供活动概览和报名入口，四页折页展开嘉宾经历与议程，双页投屏稿提炼现场需要的信息。',
      cover: ['friday-banner.jpg', 'friday-fold'],
      images: [
        ['friday-banner.jpg', '青松 Friday 研究生交流会活动入口落地展架实拍。'],
        ['friday-fold', '第一期“科研攻关”阅读折页议程与报名页。']
      ]
    },
    {
      id: 'campaign',
      title: '世界土壤日与校园活动物料',
      category: '活动视觉',
      brief: '从世界土壤日的土层剖面主视觉，到招新海报与合唱赛节目单。',
      summary: '用土层、植物与城市组成世界土壤日主图。为学院招新制作水彩风格海报，并为研究生新生合唱赛整理 8 个节目的曲目、参演单位和人数。',
      cover: ['soil', 'recruit'],
      images: [
        ['soil', '2025 年世界土壤日海报，主题为“健康土壤造就健康城市”。'],
        ['recruit', '学院招新海报，青绿色校园建筑与手写题字。'],
        ['chorus', '2026 年研究生新生合唱赛节目单封面。']
      ]
    },
    {
      id: 'exhibition',
      title: '首届科技绘图获奖作品展',
      category: '活动视觉',
      brief: '牵头设计获奖作品展板，按奖项编排图稿和说明，用于线下展陈。',
      summary: '为不同作者的科研图稿设计统一版面，将作品缩略图、标题与说明按奖项组织。个人分工为展示海报设计与制作。',
      cover: ['exhibition'],
      images: [
        ['exhibition', '学院首届科技绘图获奖作品展陈现场，图中为完成布置的整组展板。']
      ]
    },
    {
      id: 'gala',
      title: '学院新年晚会祝福片剪辑',
      category: '活动视觉',
      brief: '整合学院领导与各班同学录制的祝福片段，剪辑成片用于晚会开幕式。',
      summary: '负责 2026 年学院新年晚会祝福视频剪辑，成片在开幕式播放。另为浙大环资学院与重庆大学环生学院的新年交流制作祝福视频与邀请函。',
      cover: ['gala'],
      images: [
        ['gala', '2026 年环资学院新年晚会现场。图片来自个人述职报告。']
      ]
    },
    {
      id: 'science',
      title: '论文图版与植物样本修图',
      category: '科研制图',
      brief: '用 Illustrator 编排图形摘要和多面板图，用 Photoshop 处理植物样本照片。',
      summary: '个人论文图稿包括系统发育树和热图。委托项目制作图形摘要，样本修图则重点处理叶尖、穗部和根系边缘，再统一背景。',
      cover: ['specimen-before', 'specimen-after'],
      images: [
        ['specimen-before', '植物样本原始照片。'],
        ['specimen-after', '同组样本完成边缘处理与黑色背景替换后的成图。'],
        ['science', '委托项目的图形摘要。'],
        ['science-tree', '个人论文图稿，环形系统发育树。'],
        ['science-heat', '个人论文图稿，分组标注与热图。']
      ]
    }
  ];

  function element(tagName, className, value) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function imagePath(name) {
    return name.includes('.') ? 'assets/' + name : 'assets/' + name + '.webp';
  }

  function setup() {
    const grid = document.getElementById('works-grid');
    const filters = document.getElementById('work-filters');
    const viewer = document.getElementById('viewer');
    const title = document.getElementById('viewer-title');
    const summary = document.getElementById('viewer-summary');
    const image = document.getElementById('viewer-image');
    const caption = document.getElementById('viewer-caption');
    const counter = document.getElementById('viewer-index');
    const previous = viewer.querySelector('[data-prev]');
    const next = viewer.querySelector('[data-next]');
    const closeButton = viewer.querySelector('[data-close]');
    let selectedProject;
    let selectedImage = 0;
    let lastFocused;
    let savedOverflow;

    function showImage(index) {
      const images = selectedProject.images;
      selectedImage = (index + images.length) % images.length;
      const [name, description] = images[selectedImage];
      image.src = imagePath(name);
      image.alt = description;
      caption.textContent = description;
      counter.textContent = (selectedImage + 1) + ' / ' + images.length;
      previous.hidden = images.length === 1;
      next.hidden = images.length === 1;
      previous.disabled = next.disabled = images.length === 1;
    }

    function openProject(id, initialImage) {
      const project = projects.find(item => item.id === id);
      if (!project) return;
      selectedProject = project;
      title.textContent = project.title;
      summary.textContent = project.summary;
      const initialIndex = project.images.findIndex(([name]) => name === initialImage);
      showImage(Math.max(0, initialIndex));
      if (!viewer.open) {
        lastFocused = document.activeElement;
        savedOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        viewer.showModal();
        closeButton.focus({ preventScroll: true });
      }
    }

    window.openPortfolioProject = openProject;
    viewer.setAttribute('aria-labelledby', title.id);
    viewer.setAttribute('aria-describedby', summary.id);
    caption.setAttribute('aria-live', 'polite');
    previous.setAttribute('aria-label', '上一张作品图');
    next.setAttribute('aria-label', '下一张作品图');
    closeButton.setAttribute('aria-label', '关闭作品详情');
    previous.addEventListener('click', () => showImage(selectedImage - 1));
    next.addEventListener('click', () => showImage(selectedImage + 1));
    closeButton.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target !== viewer) return;
      const bounds = viewer.getBoundingClientRect();
      if (
        event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom
      ) viewer.close();
    });
    viewer.addEventListener('close', () => {
      document.documentElement.style.overflow = savedOverflow;
      if (lastFocused && lastFocused.isConnected) lastFocused.focus({ preventScroll: true });
    });
    viewer.addEventListener('keydown', event => {
      if (selectedProject.images.length <= 1 || event.metaKey || event.altKey || event.ctrlKey) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        showImage(selectedImage + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });

    function projectCard(project) {
      const card = element('button', 'work-card');
      card.type = 'button';
      card.dataset.project = project.id;
      card.setAttribute('aria-haspopup', 'dialog');
      const layouts = { 1: 'single', 2: 'pair', 3: 'montage' };
      const cover = element('span', 'work-img ' + layouts[project.cover.length]);
      for (const item of project.cover) {
        const preview = element('img');
        preview.alt = '';
        preview.src = imagePath(item);
        preview.loading = 'lazy';
        preview.decoding = 'async';
        cover.append(preview);
      }
      card.append(cover, element('span', 'work-meta', project.category),
        element('h3', '', project.title), element('p', '', project.brief));
      card.addEventListener('click', () => openProject(project.id));
      return card;
    }

    const categories = ['全部', '科研制图', '科普写作', '官微内容', '活动视觉'];
    const cards = projects.map(projectCard);
    const buttons = categories.map(category => {
      const button = element('button', 'work-filter', category);
      button.type = 'button';
      button.setAttribute('aria-controls', grid.id);
      button.addEventListener('click', () => filterBy(category));
      return button;
    });
    function filterBy(category) {
      buttons.forEach((button, index) => {
        const active = categories[index] === category;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      grid.replaceChildren(...cards.filter((card, index) =>
        category === '全部' || projects[index].category === category
      ));
    }

    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', '按作品类型筛选');
    filters.replaceChildren(...buttons);
    filterBy('全部');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup, { once: true });
  } else {
    setup();
  }
})();
