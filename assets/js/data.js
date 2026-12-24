/* ==========================================================================
   夏璐瑶 · AI 产品经理个人作品集内容与深度复盘数据
   聚焦通用 AI 产品经理方向：个人 AI 产品复盘 + 可交互 Demo + 多图视觉延伸
   ========================================================================== */

window.PORTFOLIO_DATA = {
  /* ------------------------------------------------------------------------
     1. 首屏 18 张环形视觉墙素材（1:1 复刻原视频开场视觉节奏）
     ------------------------------------------------------------------------ */
  heroRing: [
    { img: './assets/img/mime-cover.jpg', label: 'MiMepet 咪咪之家 v9', action: { type: 'case', id: 'mime-home' } },
    { img: './assets/img/pawtrait-ui.jpg', label: 'Pawtrait 宠物卡通肖像画', action: { type: 'demo', id: 'pawtrait' } },
    { img: './assets/img/zju-reimburse.jpg', label: '浙大材化报销', action: { type: 'case', id: 'zju-reimburse' } },
    { img: './assets/img/mime-house.jpg', label: '奶油花园小屋', action: { type: 'case', id: 'mime-home' } },
    { img: './assets/img/blacksoil-guide.jpg', label: '宏基因组生信复现手册', action: { type: 'demo', id: 'blacksoil-guide' } },
    { img: './assets/img/ext/soil-poster.jpg', label: '世界土壤日主视觉', action: { type: 'ext', index: 3 } },
    { img: './assets/img/ext/season-spring.jpg', label: '二十四节气 · 立春', action: { type: 'ext', index: 0 } },
    { img: './assets/img/pawtrait-card.jpg', label: '绘本风纪念卡', action: { type: 'demo', id: 'pawtrait' } },
    { img: './assets/img/mime-studio.jpg', label: '宠物肖像画室', action: { type: 'case', id: 'mime-home' } },
    { img: './assets/img/ext/season-snow.jpg', label: '二十四节气 · 小雪', action: { type: 'ext', index: 0 } },
    { img: './assets/img/ext/friday-ppt-wide.jpg', label: '青松 Friday 交流会', action: { type: 'ext', index: 1 } },
    { img: './assets/img/ext/lab-cosmos.jpg', label: '科研机制插画', action: { type: 'ext', index: 2 } },
    { img: './assets/img/ext/season-insects.jpg', label: '二十四节气 · 惊蛰', action: { type: 'ext', index: 0 } },
    { img: './assets/img/ext/live-exhibit-hall.jpg', label: '科技绘图作品展', action: { type: 'ext', index: 3 } },
    { img: './assets/img/ext/teens-byline.jpg', label: '《科学少年》科普约稿', action: { type: 'ext', index: 4 } },
    { img: './assets/img/ext/thesis-tree.jpg', label: '117 叶系统发育树', action: { type: 'ext', index: 2 } },
    { img: './assets/img/ext/season-cold.jpg', label: '二十四节气 · 大寒', action: { type: 'ext', index: 0 } },
    { img: './assets/img/mime-v9-mac-actions.jpg', label: '青蛙 · 18 种高拟真动作', action: { type: 'case', id: 'mime-home' } }
  ],

  /* ------------------------------------------------------------------------
     2. 深度项目复盘（聚焦 2 个核心 AI/效率产品：Why → How → Scope → 评估迭代）
     ------------------------------------------------------------------------ */
  featuredProjects: [
    {
      id: 'mime-home',
      badge: 'C 端 AI 产品 · 个人独立打造',
      period: '2026.12 · 完整 PRD + v1→v9 九轮迭代 + 原生 Mac 应用',
      title: 'MiMepet 咪咪之家｜把自家猫咪带进桌面的 AI 情感陪伴产品',
      summary:
        '围绕养猫人“工作时想被自家猫安静陪伴”的真实情感诉求，完成 4 款竞品拆解与 10 章 PRD，明确切分 AI 生成与本地程序边界，历经 9 轮持续迭代打磨至柔光写实/水彩双风格、18 种高拟真桌面陪伴动作（同步敲键、窗口跟随扒窗沿、追视鼠标、舔爪、连点五次哈气）、5 主题奶油花园小屋与原生 Mac 应用。',
      cover: './assets/img/mime-house.jpg',
      coverAlt: 'MiMepet 咪咪之家 v9 奶油花园小屋与柔光写实青蛙交互界面',
      demoUrl: './demos/mime-home/index.html',
      demoLabel: '在线体验 v9 完整版 ↗',
      secondaryDemoUrl: './demos/mime-home/actions.html',
      secondaryDemoLabel: '试玩 18 种动作实验室 ↗',
      promoVideo: {
        src: './assets/video/mime-promo.mp4',
        poster: './assets/img/mime-promo-poster.jpg',
        duration: '00:33',
        badge: 'PROMO VIDEO · 33s 实机宣传片（含 BGM）',
        title: '把自家小狸花做成电子桌宠：33 秒看懂 MiMepet 咪咪之家',
        desc: '真实录屏呈现原生 Mac 桌宠的日常陪伴魅力——右键呼出 18 项高拟真动作、照片变桌宠画室、奶油花园 18 图照片墙、蜷睡惊醒与趴在活跃工作窗口顶部的治愈瞬间（建议开启声音观看）。',
        chapters: [
          ['00:00', 'Mac 桌面实机右键菜单：18 种高拟真动作一键呼出'],
          ['00:04', '从封面与肖像画室出发：把自家毛孩子接进电脑'],
          ['00:10', '推门进入奶油花园小屋：18 图毛毡照片墙与地毯礼盒'],
          ['00:18', '蜷睡惊醒、趴在工作窗口顶部与炸毛哈气趣味彩蛋']
        ]
      },
      highlights: [
        { k: '核心方法', v: 'AI 与本地确定性边界切分' },
        { k: '迭代深度', v: 'v1 → v9 九轮深度演进' },
        { k: '拟真交互', v: '写实/水彩双风格 · 18 种动作' },
        { k: '原生体验', v: 'Mac 窗口跟随 + 5 主题小屋' }
      ],
      kpis: [
        { k: '产品角色', v: '独立产品规划 / PRD / 原型与 9 轮迭代' },
        { k: '拟真动作', v: '18 种工作与日常姿态 + 同步敲键 & 窗口跟随' },
        { k: '空间体系', v: '5 套手绘主题小屋（奶油花园 18 图毛毡墙）' },
        { k: '架构原则', v: '零 API 强制依赖 · 断网可用 · 隐私不出本机' }
      ],
      why: {
        lead: '市面上已有不少桌面宠物与 AI 宠物生成工具，但真正在电脑前工作一周，就会发现两个决定“留不留得住”的断层：一是换个动作就像换了只陌生猫，失去个体辨识感；二是工作陪伴与情感回忆割裂，且频繁弹窗会直接导致用户关闭应用。',
        beforeTitle: '现有方案的典型局限',
        beforePoints: [
          'Nekko / Desktop Pet：换动作容易丢失花纹与神态特征，缺乏“主人逐项锁定特征”的确认机制，也缺少与当前工作窗口的自然贴合。',
          '部分 AI 桌宠强依赖云端 API：生成慢、成本不可控，断网即不可用，隐私边界模糊。',
          '大肥鱼 / MyPet：偏虚拟房间养成，缺少把真实合照、熟悉物件与桌面工作无缝连通的连续感。'
        ],
        afterTitle: 'MiMepet 咪咪之家的核心产品破局',
        afterPoints: [
          '从实拍并排对照锁定自家猫特征，到 v9 上线「柔光写实 × 水彩」双风格与 18 种连续拟真动作（同步敲键、扒窗沿、追视鼠标、舔爪、踩奶、连点五次炸毛哈气）。',
          '明确“AI 负责形象/语言/声音，本地程序负责窗口吸附/键鼠感知/静音/隐私”的混合架构，断网仍可低打扰陪伴。',
          '打通爪印肖像画室、.mimepet 通用档案与 5 主题奶油花园小屋（18 图毛毡照片墙 + 拆礼物下班清单），兼顾情感温度与职场克制。'
        ]
      },
      howCaption: 'MiMepet 咪咪之家 v9：从实拍对照到 18 种高拟真桌面陪伴与五主题小屋连通的 5 步产品链路',
      realExperience: {
        title: '真实用户体验与 Mac 实测：每天在真实桌面跑起来的产品闭环',
        desc: '比起概念原型图，以下三组实机记录展示了 MiMepet 咪咪之家在真实 macOS 办公环境中的日常陪伴状态——从 v9 新增的 6 组高拟真桌面动作（同步敲键、扒住窗沿、舔爪、踩奶、蜷睡与连点五次哈气），到写文档时右下角低打扰陪伴与 31 段成长时间线照片墙（点击任意截图可放大并左右滑动查看细节）：',
        items: [
          {
            img: './assets/img/mime-v9-mac-actions.jpg',
            badge: 'v9 实测 · 6 组高拟真桌面动作',
            title: '同步敲键、扒住窗沿、舔爪与炸毛哈气',
            caption: 'v9 原生 macOS 实测动作组图：青蛙能感知按键同步敲小键盘、吸附并扒住活跃窗口边缘，闲暇时自主舔爪、踩奶、蜷睡，连点五次还会触发「棘背龙哈气」彩蛋与真实音效。'
          },
          {
            img: './assets/img/mime-exp-desktop.jpg',
            badge: '场景 02 · 工作桌面低打扰陪伴',
            title: '专注工作时，安静停在屏幕右下角',
            caption: '真实 macOS 工作桌面实拍：在打开 IDE 与文档窗口处理日常任务时，青蛙与小木屋安静常驻在桌面右下角，不遮挡文字输入、不主动弹窗、可随时右键静音或隐藏。'
          },
          {
            img: './assets/img/mime-exp-wall.jpg',
            badge: '场景 03 · 原生窗口情感回忆墙',
            title: '成长时间线 + 故事编辑 + 一键挂上小屋墙',
            caption: 'macOS 原生窗口内的「我们的照片墙」：按时间线收录 31 段真实猫咪成长回忆，支持随时写下新故事、编辑文案或一键挂到小屋客厅相框与奶油花园 18 图毛毡板上。'
          }
        ]
      },
      howSvg: `
        <svg viewBox="0 0 880 198" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mi&Me 五步产品链路流程图">
          <defs>
            <marker id="arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#5C4033"/>
            </marker>
          </defs>
          <rect x="8" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="20" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="46" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 01</text>
          <text x="20" y="76" fill="#1C1917" font-size="13.5" font-weight="600">素材导入与取色</text>
          <text x="20" y="98" fill="#57534E" font-size="11">框选猫脸估算毛色/</text>
          <text x="20" y="115" fill="#57534E" font-size="11">深纹/下巴，吸管精</text>
          <text x="20" y="132" fill="#57534E" font-size="11">调眼睛与项圈颜色</text>
          <text x="20" y="156" fill="#5C4033" font-size="10" font-weight="600">本地处理 · 原照不上传</text>
          <line x1="160" y1="96" x2="184" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-m)"/>
          <rect x="186" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="198" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="224" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 02</text>
          <text x="198" y="76" fill="#1C1917" font-size="13.5" font-weight="600">辨识特征确认</text>
          <text x="198" y="98" fill="#57534E" font-size="11">实拍与绘本风并排</text>
          <text x="198" y="115" fill="#57534E" font-size="11">对照；支持外部 AI</text>
          <text x="198" y="132" fill="#57534E" font-size="11">原画导入自动去背</text>
          <text x="198" y="156" fill="#5C4033" font-size="10" font-weight="600">局部修改 · 锁定外貌</text>
          <line x1="338" y1="96" x2="362" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-m)"/>
          <rect x="364" y="22" width="152" height="148" rx="14" fill="#F2EBE4" stroke="#5C4033" stroke-width="1.5"/>
          <rect x="376" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="402" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 03</text>
          <text x="376" y="76" fill="#1C1917" font-size="13.5" font-weight="600">MiRig 18 种拟态</text>
          <text x="376" y="98" fill="#57534E" font-size="11">写实/水彩双风格与</text>
          <text x="376" y="115" fill="#57534E" font-size="11">18 种高拟真姿态</text>
          <text x="376" y="132" fill="#57534E" font-size="11">（敲键/扒窗/舔爪）</text>
          <text x="376" y="156" fill="#432D23" font-size="10" font-weight="600">多关节步态 · 哈气彩蛋</text>
          <line x1="516" y1="96" x2="540" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-m)"/>
          <rect x="542" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="554" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="580" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 04</text>
          <text x="554" y="76" fill="#1C1917" font-size="13.5" font-weight="600">窗口跟随与感知</text>
          <text x="554" y="98" fill="#57534E" font-size="11">Mac 原生窗口贴边</text>
          <text x="554" y="115" fill="#57534E" font-size="11">与全局键鼠感知，</text>
          <text x="554" y="132" fill="#57534E" font-size="11">随时静音一键隐藏</text>
          <text x="554" y="156" fill="#5C4033" font-size="10" font-weight="600">隐藏停渲染 · 断网可用</text>
          <line x1="694" y1="96" x2="718" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-m)"/>
          <rect x="720" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="732" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="758" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 05</text>
          <text x="732" y="76" fill="#1C1917" font-size="13.5" font-weight="600">五主题奶油小屋</text>
          <text x="732" y="98" fill="#57534E" font-size="11">通过 .mimepet 档案</text>
          <text x="732" y="115" fill="#57534E" font-size="11">连通 5 套小屋、18 图</text>
          <text x="732" y="132" fill="#57534E" font-size="11">毛毡照片墙与礼盒</text>
          <text x="732" y="156" fill="#5C4033" font-size="10" font-weight="600">与 Pawtrait 数据互通</text>
        </svg>
      `,
      scopes: [
        {
          num: 'SCOPE 01',
          title: 'AI 能力与本地边界切分',
          points: [
            '让模型处理照片特征提取、自然语言习惯整理与按需语音。',
            '让本地程序掌控移动、发声权限、透明区穿透与数据清理。',
            '调用云端前透明披露发送素材与用途，拒绝上传仍可离线使用。'
          ]
        },
        {
          num: 'SCOPE 02',
          title: '分阶段 MVP 与产品减法',
          points: [
            'PRD 明确首版不做多宠物、公开社区、付费商店与云同步。',
            '按「接回家 → 认出它 → 听见它 → 回小屋 → 开放试用」设门禁。',
            'v5–v6 果断移除付费 API 门槛，转用免费 AI 提示词 + 本地去背。'
          ]
        },
        {
          num: 'SCOPE 03',
          title: '产品矩阵拆分与互通',
          points: [
            '发现“生成分享宠物肖像”是更轻频、强传播的独立需求。',
            '将其拆分为独立工具「Pawtrait 爪印肖像馆」专注装裱与多格式导出。',
            '两款产品以 .mimepet 标准动画包互通，兼顾轻获客与重留存。'
          ]
        }
      ],
      timelineTitle: '从低保真到高拟真原生桌宠：v1 → v9 九轮关键迭代决策',
      timeline: [
        { ver: 'v1–v2', title: '低保真与原生桌宠破冰', desc: '验证手绘青蛙四姿态、5 种画风滤镜与 Apple Silicon 本地签名桌面应用，跑通右键互动与低打扰隐藏。' },
        { ver: 'v3–v4', title: '小屋连通与 AI 画室试水', desc: 'v3 打通四主题小屋与照片墙；v4 接入图像 API 跑通真实猫照生图，并建立四格手绘分层动画（MiRig）消除矢量畸形。' },
        { ver: 'v5–v6', title: '去 API 免费合一与画廊升级', desc: '果断移除付费 API 门槛，融合爪印画廊美学与 5 种装裱画幅，并拆出零私人照片的大众免费展示版便于公开传播。' },
        { ver: 'v7–v9', title: '柔光写实、18 动作与奶油花园', desc: '上线柔光写实/水彩双风格与并排实拍对照；扩展至 18 种拟真动作（同步敲键、窗口跟随扒窗沿、舔爪、多关节步态、连点五次哈气）与 5 主题奶油花园 18 图毛毡墙。' }
      ],
      gallery: [
        { img: './assets/img/mime-v1.jpg', caption: 'v1 初期：四姿态概念与绘本风验证' },
        { img: './assets/img/mime-studio.jpg', caption: 'v6–v8：爪印画廊融合、写实/水彩双风格与奶油花园' },
        { img: './assets/img/mime-v9-actions.jpg', caption: 'v9 终版：青蛙 18 种动作实验室（同步敲键 / 扒窗沿 / 舔爪 / 哈气）' }
      ],
      evalSection: {
        title: '首版验收用例与单盲用户验证体系',
        desc: '在写代码之前先定义“什么算合格、什么时候暂停发布”。除了 6 组功能/隐私验收用例（断网陪伴、点击穿透不丢输入焦点、单动作失败隔离重试、未授权上传即阻断发布），还设计了面向 10 位养猫人的 7 天单盲对照实验：同一外貌下随机体验「通用行为 vs 自家猫习惯」，用 5 个量化口径决定下一版优先级。',
        headers: ['验证指标', '统计口径', '要回答的核心产品问题'],
        rows: [
          ['形象确认率', '确认并接回猫人数 ÷ 开始导入照片人数（同步记放弃步骤）', '生成等待或外貌还原偏差，是否阻碍了首次转化？'],
          ['单盲行为辨识', '盲测两版后，选择自家习惯版 / 通用版 / 无差别的分布', '录入的性格与习惯，能否真正被主人从动作里认出来？'],
          ['主动互动频次', '按人按天统计主动抚摸/陪玩次数（剔除自动弹窗回复）', '新鲜感过去后，用户还会主动找桌宠互动吗？'],
          ['第 7 天留用率', '第 7 天主动打开或唤回互动人数 ÷ 首日接回人数', '它究竟是“三分钟玩具”，还是能长期留在桌面？'],
          ['打扰与关闭率', '记录隐藏/退出原因；被叉掉的主动邀请 ÷ 展示总次数', '什么时候必须降频、避让窗口或增强勿扰模式？']
        ]
      },
      takeaways: [
        { title: '控制权决定桌面产品留存', desc: '在高频工作界面里，“不挡字、不乱出声、随时能隐藏”比炫酷 AI 能力更先决定用户会不会卸载。' },
        { title: '用确定性架构兜底 AI 不确定性', desc: '把生成式 AI 收敛在“外貌/习惯候选”环节，且允许单动作失败隔离重试，才能保证体验稳定。' },
        { title: '敢于围绕用户门槛做减法', desc: 'v4 跑通 API 后反而在 v5 砍掉付费 API，改用零成本工作流，这是从“技术自嗨”走向真实分发的关键取舍。' }
      ]
    },

    {
      id: 'zju-reimburse',
      badge: '效率工具产品 · B 端/垂直场景批量提效',
      period: '2026.12 · 批量传发票自动填表 + 领域风控引擎',
      title: '浙大材化报销｜批量上传发票自动填入 12 列报销 Excel 的本机工作台',
      summary:
        '切入高校科研人员最头疼的“实验材料与化学试剂自购报销”高频痛点：用户只需批量上传多张发票 PDF（单批最多 50 张），即可自动识别并填入校内繁琐的 12 列 Excel 报销信息表（产品分类*、商品名称*、CAS号、规格、数量*、包装单位*、未税金额*、税额*、未税单价、容量等），同时以确定性风控拦截退单风险。',
      cover: './assets/img/zju-reimburse.jpg',
      coverAlt: '浙大材化报销本地工作台界面截图',
      demoUrl: './demos/zju-reimburse/index.html',
      demoLabel: '打开工具并用示例发票试一试 ↗',
      highlights: [
        { k: '核心提效', v: '只需批量传发票 · 自动填 12 列 Excel' },
        { k: '批量处理', v: '单批最高 50 张 PDF · 一键打包 ZIP' },
        { k: '领域风控', v: '水合态/混合物 CAS 号强风控拦截' },
        { k: '隐私防重', v: '纯本机零上传 · SHA-256 票号查重' }
      ],
      kpis: [
        { k: '核心动作', v: '仅需批量上传发票 PDF，自动解析填表' },
        { k: '自动填充', v: '12 列必填/选填字段 + 自动拆容量与算单价' },
        { k: '批量吞吐', v: '单批最多 50 张发票 · 自动汇总并打包原票' },
        { k: '数据安全', v: '0 文件上传 · 本机 SHA-256 防重复报销' }
      ],
      why: {
        lead: '实验室每学期都有大量零散自购发票（化学试剂、生物试剂、实验材料、办公耗材）。传统方式最折磨人的是：每张票都要手工对照票面，把十几个带星号的字段逐格填进校内 Excel 模板，还要查 CAS 号、拆分容量单位、算未税单价，错一格就会被财务整单退回。',
        beforeTitle: '传统人工填表的三大痛点',
        beforePoints: [
          '手工填表极其繁琐：每张发票都要手录产品分类*、商品名称*、CAS号、规格、数量*、包装单位*、未税金额(元)*、税额(元)*、未税单价、容量等 12 列信息，动辄批量处理几十张票极易眼花录错。',
          '化学试剂极易填错退单：无水物与水合物（如无水/三水合磷酸氢二钾）CAS 号不同，溶液或混合物不能凭单一成分乱填编号。',
          '不敢用外部在线工具：发票包含课题组采购明细与个人信息，学生普遍抗拒把原始财务 PDF 上传到未知云端服务器。'
        ],
        afterTitle: '本工具的产品设计解法',
        afterPoints: [
          '批量上传即自动填表：用户只需一次性拖入多张发票 PDF，系统自动识别明细、归入四类物资、反算精确未税单价并拆分容量与单位，一键生成可直接提交的校内 12 列 Excel 与批次汇总表。',
          '宁可提示人工核对、绝不输出幻觉 CAS：遇到混合物、水合态不明确或未唯一匹配品名，系统主动阻断并引导对照瓶签与 SDS。',
          '单文件纯本地运行 + 示例票开箱试玩：所有解析、填表与打包均在浏览器本地完成，并内置“两张示例发票”10 秒体验全流程。'
        ]
      },
      outputShowcase: {
        title: '批量自动填表效果：只需上传发票，自动填入 12 列繁琐 Excel 信息表',
        desc: '面对动辄数十条明细的批量自购发票，系统自动完成商品归类、CAS 号匹配、规格与容量拆分（如 500g → 容量 500 + 单位 g）、高精度未税单价换算以及合并行备注生成，直接输出符合校内财务模板规范的 Excel 表格：',
        img: './assets/img/zju-excel-output.png',
        caption: '真实批量导出示例：自动识别并填入 12 列报销字段（含实验材料/化学试剂分类、水合氧化铁(III) CAS 20344-49-4、规格容量拆分与高精度未税单价）',
        fields: [
          '产品分类*', '商品名称*', 'CAS号', '规格', '数量*', '包装单位*',
          '未税金额(元)*', '税额(元)*', '未税单价(元)', '特殊购买情况说明', '容量', '容量单位'
        ]
      },
      howCaption: '浙大材化报销：从批量 PDF 导入到风控核对与校内模板打包的 5 步本地链路',
      howSvg: `
        <svg viewBox="0 0 880 198" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="浙大材化报销五步本地处理链路">
          <defs>
            <marker id="arr-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#5C4033"/>
            </marker>
          </defs>
          <rect x="8" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="20" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="46" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 01</text>
          <text x="20" y="76" fill="#1C1917" font-size="13.5" font-weight="600">批量导入 PDF</text>
          <text x="20" y="98" fill="#57534E" font-size="11">单批最高 50 张发票</text>
          <text x="20" y="115" fill="#57534E" font-size="11">自动检测多票号合并</text>
          <text x="20" y="132" fill="#57534E" font-size="11">或超 60 页异常文件</text>
          <text x="20" y="156" fill="#5C4033" font-size="10" font-weight="600">含 2 张示例票开箱试</text>
          <line x1="160" y1="96" x2="184" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-z)"/>

          <rect x="186" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="198" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="224" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 02</text>
          <text x="198" y="76" fill="#1C1917" font-size="13.5" font-weight="600">解析与四类归集</text>
          <text x="198" y="98" fill="#57534E" font-size="11">本地提取票号、明细</text>
          <text x="198" y="115" fill="#57534E" font-size="11">与金额；归入化学/生</text>
          <text x="198" y="132" fill="#57534E" font-size="11">物/实验材料/耗材</text>
          <text x="198" y="156" fill="#5C4033" font-size="10" font-weight="600">扫描件与红冲单独提示</text>
          <line x1="338" y1="96" x2="362" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-z)"/>

          <rect x="364" y="22" width="152" height="148" rx="14" fill="#F2EBE4" stroke="#5C4033" stroke-width="1.5"/>
          <rect x="376" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="402" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 03</text>
          <text x="376" y="76" fill="#1C1917" font-size="13.5" font-weight="600">CAS 领域风控</text>
          <text x="376" y="98" fill="#57534E" font-size="11">本地库匹配 + 校验位</text>
          <text x="376" y="115" fill="#57534E" font-size="11">算法；拦截溶液/混合</text>
          <text x="376" y="132" fill="#57534E" font-size="11">物与水合态不明品名</text>
          <text x="376" y="156" fill="#432D23" font-size="10" font-weight="600">高风险阻断 · 引导查 SDS</text>
          <line x1="516" y1="96" x2="540" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-z)"/>

          <rect x="542" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="554" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="580" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 04</text>
          <text x="554" y="76" fill="#1C1917" font-size="13.5" font-weight="600">本机查重与核对</text>
          <text x="554" y="98" fill="#57534E" font-size="11">用已导出票号 SHA-</text>
          <text x="554" y="115" fill="#57534E" font-size="11">256 摘要防止重复报</text>
          <text x="554" y="132" fill="#57534E" font-size="11">销；整数数量与单位校准</text>
          <text x="554" y="156" fill="#5C4033" font-size="10" font-weight="600">勾选核对确认才可导出</text>
          <line x1="694" y1="96" x2="718" y2="96" stroke="#5C4033" stroke-width="1.5" marker-end="url(#arr-z)"/>

          <rect x="720" y="22" width="152" height="148" rx="14" fill="#FFFFFF" stroke="#DFD2C5" stroke-width="1.4"/>
          <rect x="732" y="34" width="52" height="20" rx="10" fill="#5C4033"/>
          <text x="758" y="48" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600">STEP 05</text>
          <text x="732" y="76" fill="#1C1917" font-size="13.5" font-weight="600">一键打包交付</text>
          <text x="732" y="98" fill="#57534E" font-size="11">单张直下自购 Excel，</text>
          <text x="732" y="115" fill="#57534E" font-size="11">多张打包 ZIP（含汇</text>
          <text x="732" y="132" fill="#57534E" font-size="11">总表与对应票图目录）</text>
          <text x="732" y="156" fill="#5C4033" font-size="10" font-weight="600">自动按商品名+金额命名</text>
        </svg>
      `,
      scopes: [
        {
          num: 'SCOPE 01',
          title: '强边界解析与人工补录协同',
          points: [
            '限定单文件一票、单批 50 张，提前拦截多票号混排 PDF。',
            '明细缺项、非整数数量、折扣负行与红冲票全部结构化告警。',
            '支持单位/单价换算提示与扫描件手补，不让边缘票卡死整批。'
          ]
        },
        {
          num: 'SCOPE 02',
          title: '化学试剂 CAS 领域防错引擎',
          points: [
            '区分无水物与水合物（如无水/三水合磷酸氢二钾）避免错号。',
            '识别溶液、缓冲液、混标、试剂盒等混合物并强制要求核对 SDS。',
            '内置 CAS 格式与校验位算法，手填编号也会二次提醒核对实物。'
          ]
        },
        {
          num: 'SCOPE 03',
          title: '零上传隐私与查重设计',
          points: [
            '全部逻辑打包为单一本地 HTML，不上传任何发票图片或明细。',
            '仅在用户勾选查重时，于浏览器保存票号 SHA-256 哈希摘要。',
            '提供一键清除历史摘要入口，兼顾“不重报”与“无隐私残留”。'
          ]
        }
      ],
      evalSection: {
        title: '典型异常场景（Badcase）治理矩阵',
        desc: '效率工具好不好用，取决于遇到脏数据和财务红线时的降级策略是否清晰。以下梳理了工作台中内置的核心风控与拦截策略：',
        headers: ['异常 / 边界场景', '系统判定逻辑', '产品交互与兜底策略'],
        rows: [
          ['单份 PDF 含多张发票', '正则检出 >1 个发票号码', '明确拦截并提示“请按发票拆分后再导入”，避免金额错配。'],
          ['溶液 / 混合物 / 试剂盒', '关键词规则命中缓冲液/混标/溶液等', '禁止自动套用单一成分 CAS 号，强提示对照瓶签与 SDS 核实。'],
          ['水合态歧义品名', '如葡萄糖/磷酸氢二钾未标注无水或结晶水', '标记待确认状态，支持暂缓该张发票而不影响同批其余票据导出。'],
          ['超校内模板上限', '商品明细超过 1,000 行或单图过大', '前置校验并提示分批导出，防止生成损坏表格导致财务退单。'],
          ['重复报销风险', '当前票号 SHA-256 命中本机已导出摘要', '高亮预警提示重复风险，由用户最终确认是否继续纳入本批次。']
        ]
      },
      takeaways: [
        { title: '高代价场景拒绝“静默猜测”', desc: '财务报销一旦填错 CAS 号就是整单退回。相比强行自动填充，把不确定性精准暴露给用户核对更有价值。' },
        { title: '好工具要替用户走完最后一公里', desc: '自动按“商品名称+金额”命名 Excel、并把原票 PDF/PNG 归入同名文件夹，省掉的恰恰是人工最烦琐的收尾动作。' },
        { title: '零门槛示例是工具最好的说明书', desc: '在首页放上“用两张示例发票试一试”，比写两千字功能介绍更能让用户一眼建立信任。' }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     3. 个人产品 Demo（2×2 网格 + 双栏「产品功能 / 设计思路」）
     ------------------------------------------------------------------------ */
  personalDemos: [
    {
      id: 'mime-home',
      tag: 'C 端情感陪伴 · v9 桌面应用 & Web',
      title: 'MiMepet 咪咪之家（v9）',
      oneLiner: '从一张真实宠物照片出发，历经 9 轮迭代打磨出柔光写实/水彩双风格、18 种高拟真桌面陪伴动作（同步敲键/扒窗沿/舔爪/哈气）与 5 主题奶油花园小屋的离线桌宠产品。',
      img: './assets/img/mime-house.jpg',
      realGallery: [
        { img: './assets/img/mime-v9-mac-actions.jpg', caption: 'v9 Mac 实测 6 组高拟真动作：同步敲键、扒住窗沿、舔爪子、踩奶、蜷睡与连点五次炸毛哈气' },
        { img: './assets/img/mime-v9-actions.jpg', caption: '独立 18 种动作互动体验页：真实敲击键盘或拖拽小窗即可与青蛙实时联动' },
        { img: './assets/img/mime-exp-desktop.jpg', caption: '真实 Mac 办公桌面实拍：青蛙与小木屋安静常驻右下角，不遮挡工作窗口' }
      ],
      launchUrl: './demos/mime-home/index.html',
      launchLabel: '体验 v9 完整版 →',
      secondaryUrl: './demos/mime-home/actions.html',
      secondaryLabel: '试玩 18 种动作 →',
      promoVideo: {
        src: './assets/video/mime-promo.mp4',
        poster: './assets/img/mime-promo-poster.jpg',
        duration: '00:33',
        badge: 'PROMO VIDEO · 33s 实机宣传片（含 BGM）',
        title: '33 秒实机宣传片：把自家小狸花做成电子桌宠',
        desc: '一镜看懂 Mac 原生 18 种互动、肖像画室、奶油花园 18 图照片墙，以及青蛙蜷睡惊醒、趴在工作窗口顶部的治愈实机表现（含 BGM，支持全屏播放）。',
        chapters: [
          ['00:00', 'Mac 桌面右键 18 项互动动作实机演示'],
          ['00:10', '奶油花园小屋与 18 图毛毡照片墙'],
          ['00:18', '蜷睡被吵醒、窗口顶趴卧与炸毛哈气彩蛋']
        ]
      },
      caseId: 'mime-home',
      features: [
        '<strong>柔光写实 × 水彩双风格 + 实拍对照</strong>：v9 上线高还原写实青蛙与水彩原画自由切换，画室支持真实照片并排对照、5 种装裱画幅与 5 种非破坏性滤镜。',
        '<strong>18 种高拟真工作与日常动作</strong>：支持同步敲键、追视鼠标、趴在窗上、扒住窗沿 4 种工作态互动，及舔爪、多关节散步、蜷睡惊醒、翻肚皮、踩奶、飞机耳与连点五次「棘背龙哈气」（含音效）。',
        '<strong>5 主题奶油花园小屋与 18 图毛毡墙</strong>：新增奶油花园（奶油黄×鼠尾草绿）18 图毛毡照片墙，串联 5 套主题小屋、成长时间线、拆礼物、可导出 .ics 的下班清单与后花园。',
        '<strong>原生 Mac 窗口跟随 + 隐私脱敏分级</strong>：Swift 原生客户端支持窗口吸附与键鼠感知；Web 版拆分为个人纪念版与零私人合照的大众免费展示版，纯离线运行。'
      ],
      designWhy: [
        '<strong>源于真实情感需求</strong>：养猫人写代码/写论文时常想念家里的猫，v9 进一步用高还原写实形象、同步敲键与窗口扒沿让陪伴感真正融入工作流。',
        '<strong>克制与低打扰优先</strong>：工作场景最怕被弹窗打断，因此把“可静音、可一键隐藏、断网仍可陪伴、点击透明穿透”设为第一原则。',
        '<strong>敢于做减法与持续打磨</strong>：v5–v6 砍掉付费 API 门槛降低分发阻力后，v7–v9 把全部精力投入在动作生命感、多关节物理与温暖空间体验的细节打磨上。'
      ]
    },
    {
      id: 'pawtrait',
      tag: '创意工具 · 零 API 离线画室',
      title: 'Pawtrait · 宠物卡通肖像画',
      oneLiner: '从咪咪之家独立拆分的轻量化宠物卡通肖像画工具，拍立得实拍框选取色、4 种花纹实时重绘、7 种零畸形动态姿态与零 API 免费 AI 原画本地去背。',
      img: './assets/img/pawtrait-ui.jpg',
      launchUrl: './demos/pawtrait/index.html',
      launchLabel: '体验 Demo →',
      features: [
        '<strong>拍立得实拍框选取色 + 实时重绘</strong>：左侧拍立得实拍框选宠物脸部自动估算毛色/深纹/下巴，支持放大镜吸管精调眼睛与项圈，狸花/纯色/奶牛/三花 4 种花纹 + 5 种画风即时重绘。',
        '<strong>7 种零畸形动态姿态</strong>：内置坐好、摸摸头（飘爱心）、招手、歪头、伸懒腰、跳一跳与打盹 60fps 连贯动作，轻柔跟随鼠标视线。',
        '<strong>零 API 免费 AI 原画流</strong>：一键下载四格画风模板并复制中英双语提示词，外部免费生图导入后在浏览器本地自动抠图去背并动起来。',
        '<strong>5 种独立导出格式</strong>：1200×1500 纪念卡、1024×1024 透明贴纸、离线互动网页、.pawtrait 工程档及可导入咪咪之家的 .mimepet 通用桌宠包。'
      ],
      designWhy: [
        '<strong>清晰切分产品边界</strong>：很多人只想给自家宠物画张好看的卡通纪念卡或微信头像，不需要常驻桌宠——拆分独立产品并用清新浅绿格纹与拍立得对照画室降低上手门槛。',
        '<strong>用通用格式打通生态</strong>：通过标准 .mimepet 四格动画包与「咪咪之家」互通，实现“轻工具获客 → 重陪伴留存”的矩阵协同。',
        '<strong>平衡效果与零成本</strong>：相比自建昂贵生图接口，引导用户配合免费大模型生图 + 浏览器本地抠图，兼顾成图上限、隐私与免费分发。'
      ]
    },
    {
      id: 'zju-reimburse',
      tag: '效率工具 · 批量传票自动填表',
      title: '浙大材化报销',
      oneLiner: '专为高校实验室打造的纯本机批量报销工作台：只需一次性上传多张发票 PDF，自动识别填入 12 列繁琐校内 Excel 报销信息表并做 CAS 风控校验。',
      img: './assets/img/zju-reimburse.jpg',
      extraImg: './assets/img/zju-excel-output.png',
      extraCaption: '批量上传发票自动生成的 12 列校内报销 Excel 示例（产品分类*、商品名称*、CAS号、规格、数量*、包装单位*、未税金额*、税额*、未税单价、容量等）',
      launchUrl: './demos/zju-reimburse/index.html',
      launchLabel: '体验 Demo →',
      caseId: 'zju-reimburse',
      features: [
        '<strong>只需批量传票，自动填 12 列 Excel</strong>：单批支持最多 50 张发票 PDF，自动解析并填入产品分类*、商品名称*、CAS号、规格、数量*、包装单位*、未税金额(元)*、税额(元)*、未税单价、特殊说明及容量单位全部字段。',
        '<strong>一键批次汇总与票图归档</strong>：单张直下校内自购 Excel，多张批量打包 ZIP，自动生成批次汇总表并按“商品名称+金额”把对应原票 PDF/PNG 归入同名目录。',
        '<strong>化学试剂 CAS 领域风控</strong>：内置常见试剂库与校验位算法，遇到溶液、混合物或水合态不明品名主动阻断并引导核对瓶签与 SDS。',
        '<strong>纯本机运行 + 示例票开箱试玩</strong>：零文件上传，支持本机 SHA-256 票号查重防重报，并内置两张示例发票 10 秒体验全流程。'
      ],
      designWhy: [
        '<strong>直击实验室最耗时的手工录表痛点</strong>：每学期批量报销几十张试剂耗材发票时，人工逐格填写 12 列 Excel 与查 CAS 号既枯燥又极易因细微误差被退单。',
        '<strong>隐私不出本机是信任前提</strong>：财务发票涉及采购与个人信息，单文件本地运行、关闭即清空，彻底消除上传云端的顾虑。',
        '<strong>把自动化与人工把关精准分工</strong>：用确定性规则接管繁琐批量填表、算单价与打包命名，把高退单风险的化学品名确认精准交还给人工复核。'
      ]
    },
    {
      id: 'blacksoil-guide',
      tag: '生信自动化 · 课题组知识沉淀',
      title: '宏基因组生信全自动复现手册',
      oneLiner: '因课题组师弟师妹也需要跑这套宏基因组分析流程并发表论文，我将整套纯生信流程脚本化，打造成课题组开箱即用、可全自动复现的保姆级 Web 手册。',
      img: './assets/img/blacksoil-guide.jpg',
      launchUrl: './demos/blacksoil-guide/index.html',
      launchLabel: '打开手册 →',
      features: [
        '<strong>纯生信脚本全自动复现</strong>：将实验笔记与论文返修命令重构为标准化 Bash / Python 自动化脚本，覆盖 MAG 质控、117 叶系统发育树、ANI/AAI 热图、代谢通路与全球分布全流程。',
        '<strong>防错数据清洗封装</strong>：修复传统生信命令按固定列号取数易错位的问题，改按表头自适应识别，自动处理缺失值与“单基因多 KO”映射。',
        '<strong>8 节保姆级交互教程</strong>：提供命令一键复制、参数注释与输入输出核验截图，先用轻量化示例数据跑通全部出图，再提供全量序列重算入口。',
        '<strong>发表级论文图表逐一溯源</strong>：基于本人研一第一作者发表于 Systematic and Applied Microbiology（2026）的宏基因组研究，将论文图表与表格逐一对应到具体脚本。'
      ],
      designWhy: [
        '<strong>源于课题组真实传承需求</strong>：课题组的师弟师妹后续同样需要沿用这套宏基因组生信分析流程并撰写发表论文。为了避免新人对着零散记录反复踩坑，我将个人科研工作流产品化为面向课题组的保姆级复现手册。',
        '<strong>用脚本全自动化消除隐性门槛</strong>：传统生信分析高度依赖手动敲命令与人工整理表格，稍有疏漏就会报错断档；将其收敛为可一键复跑的纯生信脚本链路，显著降低跨学科新人的上手与排错成本。',
        '<strong>渐进式上手设计（先正反馈再全量）</strong>：刻意把“用示例数据快速跑通图 1–4”放在前序章节，把耗时的高算力全量序列重算放在最后，让师弟师妹先跑通闭环建立信心，再直接替换自己的课题数据发表论文。'
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     4. 个人延伸（完整多图套图：点击后支持左右滑动 + 缩略图切换浏览全部内容）
     ------------------------------------------------------------------------ */
  extensions: [
    {
      cat: '视觉 | 官微栏目运营',
      title: '二十四节气系列海报（7 期，阅读量 1,000+）',
      desc: '任团委新媒体中心视传部部长期间连续策划立冬至惊蛰 7 期节气栏目。固定学院标识、题字与日期骨架建立系列辨识度，随季节切换景物色温，同步归档 PSD 模板便于复用。',
      img: './assets/img/ext/season-spring.jpg',
      link: './visual-portfolio/index.html#works',
      images: [
        { src: './assets/img/ext/season-spring.jpg', caption: '立春海报：以新绿枝叶与初绽花朵表现春意，固定顶部标识与底部日期骨架。' },
        { src: './assets/img/ext/season-insects.jpg', caption: '惊蛰海报：暖色花田与初升太阳，延续统一栏目视觉识别。' },
        { src: './assets/img/ext/season-snow.jpg', caption: '小雪海报：雪覆田垄与远山，上下留白区适配手机端滑动阅读。' },
        { src: './assets/img/ext/season-heavy.jpg', caption: '大雪海报：暮色中的村落与积雪，通过色彩冷暖区分相邻节气。' },
        { src: './assets/img/ext/season-winter.jpg', caption: '冬至海报：蓝白色调的雪村，保持统一字体与印章视觉位置。' },
        { src: './assets/img/ext/season-cold.jpg', caption: '大寒海报：列车穿过山间雪原，兼顾氛围感与官微封面可读性。' },
        { src: './assets/img/ext/season-lidong-post.jpg', caption: '立冬官微推文配图与发布版式示意，系列共推送 7 期，累计阅读超 1,000。' }
      ]
    },
    {
      cat: '场景 | 多触点信息重构',
      title: '青松 Friday 研究生交流会全套物料',
      desc: '围绕同一场学术交流会，根据用户在不同触点的阅读距离与决策目标重排信息：入口用落地展架建立系列印象，现场折页承载议程与报名入口，远距离投屏稿则极简提炼核心主题。',
      img: './assets/img/ext/friday-ppt-wide.jpg',
      link: './visual-portfolio/index.html#works',
      images: [
        { src: './assets/img/ext/friday-ppt-wide.jpg', caption: '1/4 · 现场投屏主视觉稿：适配远距离大屏观看，极简呈现系列主题与主办信息。' },
        { src: './assets/img/ext/live-friday-banner.jpg', caption: '2/4 · 活动入口落地展架实拍：清晰展示「青松 Friday」系列品牌视觉与现场导视。' },
        { src: './assets/img/ext/friday-fold4.jpg', caption: '3/4 · 四页折页议程与报名页：结构化呈现签到、分享、提问、合影议程与扫码报名入口。' },
        { src: './assets/img/ext/live-friday-room.jpg', caption: '4/4 · 研究生午间交流会现场投屏与互动实拍。' }
      ]
    },
    {
      cat: '图谱 | 科研机制可视化',
      title: '课题组科研插画与多面板论文图版',
      desc: '熟练使用 Illustrator、BioRender 与 Photoshop，把抽象的土壤微生物代谢通路、环境减排机制与比较基因组结果转化为清晰直观的科研摘要图与发表级多面板图版。',
      img: './assets/img/ext/lab-cosmos.jpg',
      link: './visual-portfolio/index.html#works',
      images: [
        { src: './assets/img/ext/lab-cosmos.jpg', caption: '宇宙微生物科研摘要图（第五版）：将宇宙现象与微生物学概念上下对照，留有可编辑 AI 矢量源稿。' },
        { src: './assets/img/ext/lab-soil.jpg', caption: '土壤碳、氮、磷循环示意图：用于课题组学术汇报，清晰划分元素迁移与微生物作用节点。' },
        { src: './assets/img/ext/comm-slurry.jpg', caption: '农业排放机制多板块科研摘要图：按「数据建模 → 驱动分异 → 协同减排」三栏组织视觉阅读流。' },
        { src: './assets/img/ext/thesis-tree.jpg', caption: '一作论文图 1：117 叶系统发育树与多维分类注释矢量组图。' },
        { src: './assets/img/ext/thesis-heatmap.jpg', caption: '一作论文图 2：ANI / AAI 成对基因组相似性热图与版面精排。' },
        { src: './assets/img/ext/thesis-metabolism.jpg', caption: '一作论文图 3：土壤微生物代谢潜力矢量示意图（Illustrator 绘制）。' }
      ]
    },
    {
      cat: '策展 | 线下展陈与校园活动',
      title: '首届科技绘图展陈 & 校园活动视觉',
      desc: '牵头设计学院首届科技绘图获奖作品线下展陈海报与世界土壤日、招新及合唱赛等系列物料；现任研博会宣传部部长，统筹 5 名部员日常轮值、图文初审与发布协作。',
      img: './assets/img/ext/live-exhibit-hall.jpg',
      link: './visual-portfolio/index.html#experience',
      images: [
        { src: './assets/img/ext/live-exhibit-hall.jpg', caption: '学院首届科技绘图获奖作品线下展陈现场实拍：整组展板统一视觉落地。' },
        { src: './assets/img/ext/exhibit-board.jpg', caption: '科技绘图获奖展板设计稿：将不同作者的科研图稿按奖项结构化编排。' },
        { src: './assets/img/ext/soil-poster.jpg', caption: '2025 年世界土壤日主视觉海报：「健康土壤造就健康城市」剖面插画设计。' },
        { src: './assets/img/ext/recruit-poster.jpg', caption: '学院招新水彩风海报：结合校园建筑与手写题字吸引新生关注。' },
        { src: './assets/img/ext/chorus26-prog1.jpg', caption: '2026 年研究生新生合唱赛节目单：清晰整理 8 个节目曲目、参演单位与人数。' },
        { src: './assets/img/ext/chorus26-cert.jpg', caption: '研究生新生合唱赛获奖证书视觉设计与统一版式。' }
      ]
    },
    {
      cat: '科普 | 面向非专业受众表达',
      title: '《科学少年》环保科普专题约稿',
      desc: '2025 年 9 月以“璐璐”署名刊于《课堂内外·科学少年》初中版「少年记者会」栏目《科技助力，才是环保最优解！》。以 5 个少年提问串联塑料降解、城市热岛、新能源汽车与 AI 环保应用。',
      img: './assets/img/ext/teens-byline.jpg',
      link: './visual-portfolio/index.html#works',
      images: [
        { src: './assets/img/ext/teens-byline.jpg', caption: '第 18 页刊页节选：文章题名《科技助力，才是环保最优解！》，署名「文 / 璐璐」及采访嘉宾简介。' },
        { src: './assets/img/ext/teens-spread.jpg', caption: '完整跨页刊面（Q1–Q5）：用少年记者提问串联塑料降解、可降解吸管、城市热岛、新能源与人工智能环保应用。' },
        { src: './assets/img/ext/teens-cover.jpg', caption: '2025 年 9 月刊《课堂内外·科学少年》初中版当期杂志封面。' }
      ]
    },
    {
      cat: '影像 | 多来源素材剪辑与晚会物料',
      title: '学院新年晚会开幕祝福视频与视觉物料',
      desc: '独立统筹整合学院领导与各班级提交的多来源异构视频素材，完成剪辑、调色与节奏编排，于 2026 年学院新年晚会开幕式大屏播放，并配套制作邀请函等线下视觉物料。',
      img: './assets/img/ext/gala-stage.jpg',
      link: './visual-portfolio/index.html#works',
      images: [
        { src: './assets/img/ext/gala-stage.jpg', caption: '2026 年学院新年晚会开幕式现场大屏播放祝福视频实拍。' },
        { src: './assets/img/ext/gala-video.jpg', caption: '祝福视频成片画面节选：整合学院领导与各班同学多来源素材统一剪辑节奏。' },
        { src: './assets/img/ext/invite-cover.jpg', caption: '学院活动邀请函封面视觉设计。' },
        { src: './assets/img/ext/invite-inner.jpg', caption: '学院活动邀请函内页图文排版。' }
      ]
    }
  ]
};
