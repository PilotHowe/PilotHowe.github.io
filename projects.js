// 站点中英文文案配置。bio 和 thoughts 数组里的每一项各占一段，可用 \n 换行。
window.SITE_CONTENT = {
  zh: {
    langAttr: "zh-CN",
    switchLabel: "EN",
    switchAria: "Switch to English",
    site: {
      name: "Howe",
      description: "Howe 关于未来的思考与探索。用 AI 试验新的工作方式，陪孩子一起长大。",
      navLabel: "主导航",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/PilotHowe",
      home: {
        title: "首页",
        greeting: "你好，我是",
        bio: [
          "我正试着用 AI 改变自己的工作方式。\n如果从头设计，手里的工具会长成什么样？",
          "陪孩子长大，我也在重新思考教育。\n未来还看不清，今天我们能一起学些什么？"
        ],
        thoughtTitle: "关于未来的思考与探索",
        thoughts: [
          "有时，我也想做一只飞过旷野的鸟。\n飞高一点，能望见远山的轮廓。",
          "再落回草丛，和孩子一起侧耳听。\n那声忽远忽近的虫鸣，究竟藏在哪儿？"
        ],
        coverPhoto: {
          src: "./assets/cover.jpg",
          alt: "浅金色的草坡上，一大一小两个背影并肩坐着，望着四只鸟飞过旷野。AI 生成的配图。",
          caption: ""
        }
      }
    },
    work: {
      title: "未来工作",
      intro: "从每天的工作里挑一个问题，用 AI 试出新的做法，也做些更顺手的工具。",
      projects: [
        {
          name: "插件搭子",
          summary: "帮你在 DeepSeek Harness 社区里挑插件。",
          detail: "说说你想做什么，它会从一万多个插件中筛选候选方案，核查质量信息，再列出上手步骤。每一步都附有出处，方便你自己核对。",
          type: "JavaScript",
          repoSlug: "dsh-plugin-buddy",
          repoUrl: "https://github.com/PilotHowe/dsh-plugin-buddy"
        },
        {
          name: "ArchExplorer",
          summary: "沿着一次真实请求，读懂开源 AI 项目。",
          detail: "这个架构分析技能会追踪智能体如何记忆、规划、调用工具，以及怎样用检索增强生成（RAG）补充信息。它会解释设计取舍，指出可复用的做法。",
          type: "Agent Skill",
          repoSlug: "ArchExplorer",
          repoUrl: "https://github.com/PilotHowe/ArchExplorer"
        },
        {
          name: "Skill Scout",
          summary: "想给 AI 添一项本领，先看看别人怎么做。",
          detail: "它会找出几款开源技能，读一读说明和脚本，标出哪些操作需要留心。你可以顺着源码链接，判断哪些适合直接用，哪些只借鉴其中几步。",
          type: "Agent Skill",
          repoSlug: "skill-scout",
          repoUrl: "https://github.com/PilotHowe/skill-scout"
        },
        {
          name: "Product Insight Research",
          summary: "两款产品都说支持权限控制，差别在哪儿？",
          detail: "从一个具体问题出发，对照官方文档、客户案例和用户反馈，拆解一款产品，或比较几款产品。哪些有据可查，哪些还得亲手试，报告里会分开写。",
          type: "Agent Skill",
          repoSlug: "product-insight-research",
          repoUrl: "https://github.com/PilotHowe/product-insight-research"
        }
      ]
    },
    education: {
      title: "未来教育",
      intro: "陪孩子把今天的一个「为什么」问到底，看看好奇心会带我们走多远。",
      featured: {
        name: "小金鱼躲猫猫",
        tagline: "把孩子今天去过的地方，变成今晚的找找书。",
        description: "如果今天逛了花店，睡前就一起找找，哪朵玫瑰长出了尾巴？",
        mechanism: "AI 画出场景，Python 脚本用 Pillow 把同一条粉色小金鱼放进去。想藏得更难一点，可以反复调整它的大小、角度和位置，不用重画整张图。",
        repoSlug: "goldfish-hide-and-seek",
        repoUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek",
        downloadUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek/archive/refs/heads/main.zip",
        downloadLabel: "下载 ZIP",
        game: {
          scenes: "选择场景",
          prompt: "点一点画里的小金鱼。",
          keyboard: "按回车揭晓或收起答案。",
          hint: "给点提示",
          hideHint: "收起提示",
          answer: "揭晓答案",
          hideAnswer: "收起答案",
          found: "找到啦！",
          miss: "再找找看，留意粉色的小尾巴。"
        },
        // x、y 为鱼的中心相对于图片左上角的百分比。
        plates: [
          {
            label: "花店",
            image: "./assets/style-ref-flowershop.jpg",
            alt: "花店的架子上摆着郁金香、雏菊、向日葵和玫瑰。",
            x: 66.2, y: 41.7,
            hint: "找找右边那束用牛皮纸包起来的花。",
            answer: "在红玫瑰中间，露出了一只小黑眼睛。"
          },
          {
            label: "草原",
            image: "./assets/style-ref-savanna.jpg",
            alt: "草原上的大象、斑马、狮子和长颈鹿正在晒太阳。",
            x: 46.5, y: 16.1,
            hint: "哪只动物能把鼻子举得高高的？",
            answer: "在大象的鼻尖上，正和小鸟一起看风景。"
          }
        ]
      }
    }
  },

  en: {
    langAttr: "en",
    switchLabel: "中文",
    switchAria: "切换到中文",
    site: {
      name: "Howe",
      description: "Howe's thoughts and experiments on the future — rethinking how we work with AI, and how we learn and grow alongside our children.",
      navLabel: "Primary navigation",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/PilotHowe",
      home: {
        title: "Home",
        greeting: "Hi, I'm",
        bio: [
          "I'm exploring how AI reshapes the way we work.\nIf we designed our tools from scratch today, what would they look like?",
          "Raising a child has me rethinking education, too.\nThe future is still taking shape—what is worth learning together today?"
        ],
        thoughtTitle: "Notes on the Future",
        thoughts: [
          "Sometimes I want to be a bird flying across an open field.\nHigh enough to take in the outline of distant hills.",
          "Then drop back into the grass and listen beside my child.\nWhere is that faint, shifting chirping hiding?"
        ],
        coverPhoto: {
          src: "./assets/cover.jpg",
          alt: "On a pale golden hillside, an adult and a child sit side by side watching four birds drift across an open sky. AI-generated photograph.",
          caption: ""
        }
      }
    },
    work: {
      title: "Future Work",
      intro: "Starting from everyday friction at work—testing new workflows with AI and building tools that feel natural in hand.",
      projects: [
        {
          name: "Plugin Buddy",
          summary: "Find the right plugin in the DeepSeek Harness community.",
          detail: "Describe what you want to do. It narrows 10,000+ community plugins down to strong candidates, verifies quality signals, and turns READMEs into step-by-step onboarding guides with sources attached.",
          type: "JavaScript",
          repoSlug: "dsh-plugin-buddy",
          repoUrl: "https://github.com/PilotHowe/dsh-plugin-buddy"
        },
        {
          name: "ArchExplorer",
          summary: "Understand an open-source AI project by tracing one real request.",
          detail: "An architecture analysis skill that follows how an agent handles memory, planning, tool use, and retrieval-augmented generation (RAG)—explaining design trade-offs and surfacing reusable patterns.",
          type: "Agent Skill",
          repoSlug: "ArchExplorer",
          repoUrl: "https://github.com/PilotHowe/ArchExplorer"
        },
        {
          name: "Skill Scout",
          summary: "Before teaching an agent a new trick, see how others built it.",
          detail: "Discovers high-star open-source skills, audits their instructions and scripts, and flags risky operations—so you can inspect the source and decide what to reuse directly or borrow as ideas.",
          type: "Agent Skill",
          repoSlug: "skill-scout",
          repoUrl: "https://github.com/PilotHowe/skill-scout"
        },
        {
          name: "Product Insight Research",
          summary: "Two products both claim permission control—where do they actually differ?",
          detail: "Starts from a concrete question and cross-checks official docs, customer cases, and user feedback to dissect one product or compare peers—clearly separating verified facts from open questions.",
          type: "Agent Skill",
          repoSlug: "product-insight-research",
          repoUrl: "https://github.com/PilotHowe/product-insight-research"
        }
      ]
    },
    education: {
      title: "Future Education",
      intro: "Following one of a child's everyday 'whys' all the way through, and seeing how far curiosity takes us.",
      featured: {
        name: "Goldfish Hide and Seek",
        tagline: "Turn the places your child visited today into tonight's seek-and-find book.",
        description: "If you visited a flower shop this afternoon, look together before bedtime: which rose grew a tiny tail?",
        mechanism: "AI illustrates the scene, and a Python script with Pillow places the exact same pink goldfish cutout inside—so you can tweak its size, angle, and hiding spot without redrawing the whole page.",
        repoSlug: "goldfish-hide-and-seek",
        repoUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek",
        downloadUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek/archive/refs/heads/main.zip",
        downloadLabel: "Download ZIP",
        game: {
          scenes: "Choose a scene",
          prompt: "Click or tap the goldfish hiding in the picture.",
          keyboard: "Press Enter to show or hide the answer.",
          hint: "Give a hint",
          hideHint: "Hide hint",
          answer: "Show answer",
          hideAnswer: "Hide answer",
          found: "Found it! ",
          miss: "Keep looking—watch for a tiny pink tail."
        },
        plates: [
          {
            label: "Flower Shop",
            image: "./assets/style-ref-flowershop.jpg",
            alt: "A flower shop filled with tulips, daisies, sunflowers, and a bouquet of roses.",
            x: 66.2, y: 41.7,
            hint: "Check the bouquet wrapped in brown paper on the right.",
            answer: "Right among the red roses, a tiny black eye is peeking out."
          },
          {
            label: "Savanna",
            image: "./assets/style-ref-savanna.jpg",
            alt: "An elephant, zebra, lion, and giraffe soaking up the sun on the savanna.",
            x: 46.5, y: 16.1,
            hint: "Which animal can lift its nose way up high?",
            answer: "Right on the tip of the elephant's trunk, taking in the view with a little bird."
          }
        ]
      }
    }
  }
};
