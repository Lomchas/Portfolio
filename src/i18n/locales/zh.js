/**
 * 简体中文词典。
 */
export default {
  nav: {
    home: "首页",
    about: "关于我",
    cv: "简历",
    portfolio: "作品集",
    ai: "服务",
    contact: "联系我",
  },
  home: {
    hi: "👋 你好，我是",
    viewWork: "查看我的作品 🚀",
    getInTouch: "联系我",
    skillsArea: "{area} 技能",
    abilities: {
      eyebrow: "— 全栈能力",
      title: "不只是会工具：我能在真实场景中驾驭它们",
      lead: "上面的技术是我的工具箱，而这才是我用它们真正做的事情：在严苛的工业环境中验证过的实战能力。",
      items: {
        problems: { t: "问题解决", x: "诊断真实流程，找到瓶颈，并构建消除瓶颈的技术方案，兼具分析性与实用性。" },
        industrial: { t: "工业经验", x: "汽车制造（哥伦比亚雷诺 Sofasa）开发经验：符合严格的质量、可追溯性与实时生产标准。" },
        apis: { t: "系统集成", x: "打通应用、API、数据库与现有工具（Excel、Gmail、ERP），让信息在系统之间自动流转，无需人工操作。" },
        ai: { t: "AI 落地应用", x: "生产环境中的 LLM：提示词工程、智能自动化与智能助手，每周切实节省工时，而非空壳演示。" },
        architecture: { t: "方案设计", x: "从前端到后端的全局思考：简洁可维护的架构，随业务成长而不是增加复杂度。" },
        delivery: { t: "端到端交付", x: "从分析到部署与培训：我不只是写代码，我交付的是在最终用户手中运行起来的解决方案。" },
      },
    },
  },
  levels: {
    expert: "专家",
    advanced: "高级",
    proficient: "熟练",
    intermediate: "中级",
    familiar: "了解",
  },
  about: {
    eyebrow: "— 关于我",
    whoAmI: "我是谁？🙋‍♂️",
    description:
      "全栈开发者，拥有汽车制造（哥伦比亚雷诺 Sofasa）实战经验：用 AI 与系统集成自动化工业与行政流程，如今每周切实节省大量工时。前端、后端与 AI 均有生产级落地。如果贵公司需要优化流程，我知道怎么把它建起来。",
    hireMe: "雇佣我！🚀",
    checkCv: "查看我的简历 📄",
    skillsCount: "{n} 项技能",
    areas: {
      frontend: "Frontend",
      backend: "Backend",
      plus: "Plus",
    },
  },
  projects: {
    connectedGuideTitle: "关联案例",
    connectedGuideVersion: "V6 指南 · 套件发布后可用",
    connectedGuideDescription: "三个虚构数据流程：收货与补货、收款核对、配送计划。指南为西班牙语。",
    connectedGuideAction: "打开 V6 指南",
    all: "全部",
    filterLabel: "按领域筛选",
    search: "按名称或技术筛选",
    searchHint: "例如 Vue、REST、Campo",
    clear: "重置筛选",
    results: "找到 {count} 个项目",
    empty: "没有符合条件的项目。",
    screenshot: "应用截图",
    workflow: "测试流程",
    evidence: "可验证的结果",
    limits: "试点限制",
    caseGuide: "案例指南",
    detailsLink: "项目详情",
    catalogNote: "八款可演示工具，使用虚构样例数据，也可导入自有文件。并非企业正式部署，无需付费账户。",
    norteEvidence: "显示满足的需求、缺口和预计可恢复利润；可确认并导出调拨记录。",
    norteLimit: "仅按一天需求及单位成本计算；库存保存在本地，并非 ERP。",
    orbitaEvidence: "重新计算日期、关键路径、浮动时间与冲突；可导出 CSV 和 JSON。",
    orbitaLimit: "日历不扣除节假日；资源冲突由负责人解决。",
    reconixEvidence: "报告区分自动匹配、歧义及未匹配项，并记录人工判断依据。",
    reconixLimit: "不进行会计记账，也不写入 Siigo；歧义须人工复核。",
    rutaEvidence: "配送单显示顺序、里程与估计时间；距离矩阵支持方向性。",
    rutaLimit: "无矩阵时使用直线距离；不提供 GPS 导航或实时交通。",
    campoEvidence: "本地保存证据，向 Guardia 导出带标识的待办，支持核实整改结果。",
    campoLimit: "PWA 数据随浏览器和设备保存；Guardia CSV 不含照片或个人详情。",
    conteoEvidence: "结束盘点后导出差异及复盘记录；支持键盘录入。",
    conteoLimit: "本地 PWA；相机依赖权限及 BarcodeDetector。",
    guardiaEvidence: "交接报告按团队整理逾期事件，导出带负责人的队列。",
    guardiaLimit: "不自动同步或发送消息；数据和决定需人工复核。",
    abastoEvidence: "按供应商生成建议、显示库存覆盖情况；超预算时阻止下载。",
    abastoLimit: "简单加权预测，假设在途库存按时到达，不含运费及额外税费。",
    gallery: "精选项目",
    automation: "自动化",
    launch: "打开应用",
    quickTest: "试用示例数据",
    guide: "八个案例指南（西班牙语）",
    norte: "一家咖啡店有库存积压，另外两家门店缺货。Norte 根据利润、运输成本和运力制定调拨计划。",
    norteTry: "将运力从 65 件改为 40 件，确认前比较利润和剩余缺口。",
    orbita: "新店开业前的两项安装工作由同一人负责。Órbita 标出时间冲突和可能推迟开业的关键任务。",
    orbitaTry: "将网络安装分配给另一位有空的成员，两项任务的冲突提示就会消失。",
    reconix: "一笔 450,000 哥伦比亚比索的付款在账簿中出现了两次。Reconix 核对两份 CSV，要求人工确认并说明理由。",
    reconixTry: "复核 B02，选择 L02 并登记凭证。L03 仍待核对。",
    ruta: "司机需要拜访多位客户后返回仓库。Ruta 根据导入的道路距离或直线距离安排顺序并估算到达时间。",
    rutaTry: "取消返回仓库，重新规划并比较里程和结束时间。",
    campo: "收货时发现三袋商品封口破损。检查员可离线保存照片、指定整改负责人并核实换货结果。",
    campoTry: "标记封口问题，指定负责人并导出待处理记录供 Guardia 使用。",
    conteo: "盘点时隐藏账面库存。Conteo 在复核时显示差异，离线保存各门店的盘点结果。",
    conteoTry: "按顺序输入 15、12 和 24 件。复核时第一项会显示缺少一件。",
    guardia: "交接班时，客服团队需要知道哪些工单已超时、由谁跟进。Guardia 去重并按团队归类。",
    guardiaTry: "筛选超时工单，指定负责人并导出队列。也可以导入 Campo 的文件。",
    abasto: "补货计划超出预算。Abasto 根据近七天的销量和在途库存，按供应商生成整包采购建议。",
    abastoTry: "示例超支 147,000 哥伦比亚比索。按库存可用天数排序，查看未达到目标的商品。",
    title: "作品集",
    frontend: "前端",
    backend: "后端",
    mobile: "移动端",
    openRepo: "打开代码仓库！💻",
    tryApp: "试用应用！📲",
    openDeploy: "打开演示！🚀",
title: "这就是自动化：看机器人工作",
    lead: "左边是手动工作的混乱，右边是井然有序的运营。机械臂抓取每个流程、放回原位，不知疲倦、零差错。自动化就是这样为你工作的。",
    manual: "手动（现状）",
    auto: "自动化",
    counter: "已归位 {done} / {total} 个流程",
    restart: "重新演示",
    caption: "一次投入，流程 7×24 小时为你运转。",
    items: {
      c1: "报表",
      c2: "发票",
      c3: "邮件",
      c4: "申请",
      c5: "订单",
      c6: "合同"
    },
  },
  ai: {
    eyebrow: "— 企业自动化与 AI",
    title: "让您的企业进入自动驾驶模式",
    subtitle: "我帮助微型和中小企业自动化业务流程并集成 AI 工具：减少重复劳动、减少错误，把时间留给真正能推动业务增长的事情。",
    badges: {
      workflows: "⚙️ 流程自动化",
      ai: "🤖 AI 集成",
      apis: "🔌 工具对接",
      data: "📊 自动报表"
    },
    pillarsTitle: "您企业的每个流程都可以更好",
    pillars: {
      automate: {
        t: "自动化",
        x: "把手动重复的任务变成 24/7 自动运转的流程，零差错。"
      },
      speed: {
        t: "提速",
        x: "将数小时的工作缩短到几分钟：报价、报表、邮件和文档即时生成。"
      },
      optimize: {
        t: "优化",
        x: "基于真实流程数据发现瓶颈，消除多余的步骤。"
      },
      maximize: {
        t: "增效",
        x: "无需增加人手即可提升团队产能：用现有资源做更多的事。"
      }
    },
    servicesTitle: "我能为您自动化什么",
    services: {
      s1: {
        t: "工作流",
        x: "审批、内部申请、订单和周期性任务，端到端全自动化。"
      },
      s2: {
        t: "AI 客服",
        x: "聊天机器人和智能助手：回复客户、预约日程，复杂问题转人工。"
      },
      s3: {
        t: "自动报表",
        x: "从您的表格或系统自动生成报表和看板，每天早上准时就绪。"
      },
      s4: {
        t: "工具集成",
        x: "通过 API 和 Webhook 打通 WhatsApp、Gmail、Excel、ERP 或 CRM。"
      },
      s5: {
        t: "文档与内容",
        x: "AI 辅助生成报价单、方案、邮件和营销素材，保持品牌一致性。"
      },
      s6: {
        t: "数据提取",
        x: "自动识别发票、采购订单和表单：数据直达系统，无需人工录入。"
      }
    },
    casesTitle: "成功案例",
    casesNote: "示例案例 — 客户真实数据即将上线。",
    cases: {
      c1: {
        tag: "🏭 制造业",
        title: "文档自动化",
        text: "结合 AI、脚本与集成，实现内部申请的数字化与文档管理。",
        result: "⏱️ 每周减少 12 小时人工"
      },
      c2: {
        tag: "🛠️ 运营",
        title: "生产报表",
        text: "AI 辅助计划与监控，识别车间瓶颈。",
        result: "📈 产线效率 +18%"
      },
      c3: {
        tag: "💼 行政",
        title: "AI 智能申请",
        text: "内部申请与邮件自动流转，AI 辅助分类与回复。",
        result: "✉️ 响应速度提升 5 倍"
      }
    },
    processTitle: "我们如何合作？",
    process: {
      step1: {
        t: "1. 诊断",
        x: "我们一起梳理您的流程，找出最浪费时间的环节。"
      },
      step2: {
        t: "2. 方案",
        x: "您收到清晰的方案：自动化什么、用什么工具、花多少钱、省多少时间。"
      },
      step3: {
        t: "3. 实施",
        x: "在您现有的工具上开发并集成解决方案，并为团队提供培训。"
      },
      step4: {
        t: "4. 支持",
        x: "交付后的跟进与调整：方案随业务一起成长。"
      }
    },
    plansTitle: "适合各种企业规模的方案",
    plansNote: "参考价格 — 最终报价取决于项目范围。",
    plans: {
      p1: {
        name: "入门版",
        price: "$300 美元起",
        desc: "迈出第一步。",
        f1: "✓ 1 个自动化流程",
        f2: "✓ 2 个工具集成",
        f3: "✓ 基础培训",
        f4: "✓ 2 周支持",
        cta: "获取报价"
      },
      p2: {
        name: "成长版",
        price: "$800 美元起",
        desc: "中小企业之选。",
        f1: "✓ 最多 3 个自动化流程",
        f2: "✓ AI 助手或聊天机器人",
        f3: "✓ 自动报表",
        f4: "✓ 1 个月支持",
        cta: "获取报价",
        featured: "⭐ 最受欢迎"
      },
      p3: {
        name: "定制版",
        price: "按需报价",
        desc: "满足特定需求。",
        f1: "✓ 不限范围",
        f2: "✓ 复杂集成（ERP/CRM）",
        f3: "✓ 定制 AI 智能体",
        f4: "✓ 持续支持与迭代",
        cta: "联系我"
      }
    },
    ctaTitle: "免费获取报价",
    ctaText: "告诉我哪个流程最耗费您的时间，我会在 24 小时内发送附带预估收益的方案。",
    ctaButton: "✉️ 发送报价请求",
    ctaMailSubject: "自动化 / AI 项目报价咨询",
    ctaMailBody: "你好 Daniel，我想咨询一个自动化项目。我的公司是：[名称]。我想自动化的流程是：[描述]。",
    expBadge: "✅ 可验证的经验 · 哥伦比亚雷诺 Sofasa",
  examples: {
    title: "您知道这些流程可以自动化吗？",
    lead: "这些是今天几乎所有企业仍在手动完成的流程。点击您的那个，看看自动化之后是什么样子。",
    beforeLabel: "现在（手动）",
    afterLabel: "自动化后",
    saveLabel: "预估节省",
    quoteBtn: "🚀 自动化这个流程",
    mailSubject: "报价：{name}",
    mailBody: "你好 Daniel，我在你的作品集看到了\"{name}\"的示例，这正是我们公司目前的流程。我想获得自动化方案报价。",
    items: {
      reports: {
        t: "报表与数据汇总",
        manual: "每周都有人从多张表格中复制、粘贴、核对数据来拼管理报表。耗费工时、难免出错、交付总是迟到。",
        auto: "报表从您的数据源自动生成，每天早上自动发送到团队邮箱：即开即用、零差错、无需人工。",
        save: "每周节省 6-10 小时"
      },
      invoices: {
        t: "发票与采购订单",
        manual: "发票和订单数据靠人工录入系统。速度慢，录入错误的代价会在后面体现。",
        auto: "AI 自动识别发票与订单：数据经校验后直接进入系统，无需人工录入。",
        save: "录入错误减少 90%"
      },
      emails: {
        t: "邮件与内部申请",
        manual: "申请靠邮件流转，容易丢失、遗忘或躺错收件箱好几天。没人知道该谁回复。",
        auto: "自动流程：AI 自动分类申请、精准路由、即时回复，全程可追溯。",
        save: "几分钟回复，而非几天"
      },
      support: {
        t: "客户服务",
        manual: "WhatsApp 和社媒应接不暇：客户要等好几个小时，丢单，团队疲于奔命。",
        auto: "AI 助手 7×24 小时在线回复、自动预约，复杂问题自动转人工团队。",
        save: "全天候服务，无需扩编"
      }
    }
  },
  simulator: {
    title: "计算器：手动流程到底花您多少钱？",
    lead: "用您公司的真实数据调一调，实时看看这个手动流程正在吃掉多少工时和成本。",
    currencyLabel: "货币",
    currencies: {
      cop: "COP · 比索",
      usd: "USD · 美元"
    },
    step1: "1. 您想自动化哪个流程？",
    step2: "2. 团队每周在这个流程上花多少小时？",
    step3: "3. 团队每小时成本是多少？",
    peopleLabel: "4. 有多少人参与这个流程？",
    costHint: "提示：月薪 ÷ 160 ≈ 每小时成本。",
    processes: {
      reports: "报表",
      invoices: "发票",
      emails: "邮件与申请",
      support: "客户服务",
      other: "其他流程"
    },
    resultsTitle: "这个流程现在的成本",
    hoursMonth: "小时/月",
    costMonth: "每月成本",
    costYear: "每年成本",
    autoTitle: "自动化后：",
    autoOnce: "预估一次性投入",
    savingsYear: "首年节省",
    paybackLabel: "回报",
    payback: "约 {n} 个月回本",
    paybackFast: "不到 1 个月回本",
    disclaimer: "基于行业平均水平的参考估算；最终方案将根据您的流程细节定制。",
    cta: "✉️ 用这些数字获取我的方案",
    mailSubject: "方案咨询：自动化我的流程",
    mailBody: "你好 Daniel，我用了你作品集里的计算器。我的团队每周花 {hours} 小时在\"{process}\"上，{people} 人参与，每小时成本 {cost}。按你的计算器，我们每月花费 {month}（每年 {year}）。我想获取自动化方案。"
  },
  demo: {
    title: "这就是自动化：看机器人工作",
    lead: "左边是手动工作的混乱，右边是井然有序的运营。机械臂精准抓取每个流程、放回原位，不知疲倦、零差错。自动化就是这样为你工作的。",
    manual: "手动（现状）",
    auto: "自动化",
    counter: "已归位 {done} / {total} 个流程",
    restart: "重新演示",
    caption: "一次投入，流程 7×24 小时为你运转。",
    items: {
      c1: "报表",
      c2: "发票",
      c3: "邮件",
      c4: "申请",
      c5: "订单",
      c6: "合同"
    }
  },
  },
  contact: {
    sendSuccess: "消息已发送。",
    sendFailure: "无法确认发送，请稍后再试。",
    eyebrow: "— 联系我",
    title: "让我们一起创造",
    lead: "有项目、想法或自动化需求？告诉我，我会尽快回复。",
    availability: "可接新项目",
    email: "邮箱",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    location: "所在地",
    copyEmail: "复制邮箱",
    copied: "已复制！",
    nameLabel: "你的名字",
    emailLabel: "你的邮箱",
    messageLabel: "介绍一下你的项目…",
    nameError: "请告诉我你的名字",
    emailError: "请输入有效的邮箱",
    send: "发送消息 🚀",
    sendMessage: "发送消息 🚀",
    sending: "发送中…",
    sendingButton: "发送中…",
    sendingText: "正在发送你的消息…",
    validation: "请检查标记的字段",
    validationError: "请检查标记的字段",
    messagePlaceholder: "告诉我关于你的项目…",
  },
  cv: {
    title: "我的简历",
    fullscreen: "⛶ 全屏",
    exitFullscreen: "⤡ 退出全屏",
    downloadPdf: "下载 PDF ⬇",
    download: "下载",
    downloadBottom: "下载 PDF ⬇",
    openPdf: "打开 PDF ↗",
    downloadHere: "在这里下载！⬇",
  },
  footer: {
    position: "职位",
    location: "所在地",
    email: "邮箱",
  },
  loading: {
    title: "加载中...",
    text: "请稍等几秒钟，我使用的是免费主机，因此第一次请求需要等待约50秒。提前感谢！",
  },
};