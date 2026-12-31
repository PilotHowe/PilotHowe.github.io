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
      starLabel: "点亮 Star",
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
      groups: [
        {
          id: "work-opensource",
          title: "开源探索",
          subtitle: "不重复造轮子——先发现优质社区技能与插件，再拆透开源 AI 项目架构，决定直接复用还是借鉴二创。",
          projects: [
            {
              diagram: "skill-scout",
              name: "Skill Scout",
              summary: "检索业界高 Star 开源 Skill，先做源码安全审阅，再判断「直接复用」还是「借鉴思路」。",
              detail: "覆盖 GitHub 与主流技能生态目录，核验作者信誉与脚本风险（防榜单投毒），每条推荐均附可查证的原始源码链接，提炼可直接吸收的流程与防坑设计。",
              type: "Agent Skill",
              repoSlug: "skill-scout",
              repoUrl: "https://github.com/PilotHowe/skill-scout"
            },
            {
              diagram: "plugin-buddy",
              name: "插件搭子",
              summary: "不用逛插件市场、也不用记住名字，说出任务就从 1 万+ 社区插件里找到能复用的方案。",
              detail: "按任务意图跨中英文检索 DeepSeek Harness 插件目录，核查维护活跃度、许可证与二创边界，并把晦涩的 README 整理成有据可查的 3 步上手卡与示例提示词。",
              type: "Agent Skill",
              repoSlug: "dsh-plugin-buddy",
              repoUrl: "https://github.com/PilotHowe/dsh-plugin-buddy"
            },
            {
              diagram: "archexplorer",
              name: "ArchExplorer",
              summary: "沿真实业务链路拆解开源 AI 项目，理清架构与核心特性，判断哪些设计值得借鉴。",
              detail: "用「业务逻辑 × 源码落点」双层叙事剖析 Memory、Planning、RAG 与 Tool Use 等能力，区分可迁移原则与仓库特例，并建立持久化索引让后续追问无需重扫全仓。",
              type: "Agent Skill",
              repoSlug: "ArchExplorer",
              repoUrl: "https://github.com/PilotHowe/ArchExplorer"
            }
          ]
        },
        {
          id: "work-product",
          title: "产品洞察",
          subtitle: "穿透厂商营销话术，用一手官方证据与反向反馈，产出非技术读者也能一眼看懂的深度调研报告。",
          projects: [
            {
              diagram: "product-insight",
              name: "Product Insight Research",
              summary: "单品深度拆解与多标杆横向对比，产出证据扎实、非技术读者也能一眼看懂的产品洞察报告。",
              detail: "遵循「大纲先行 + 一手官方源与反向局限交叉取证」，严格区分事实、推断与假设，不搬运营销话术、不脑补未披露细节；配套高清官网原图，可联动交付 Markdown、PDF 与 PPT。",
              type: "Agent Skill",
              repoSlug: "product-insight-research",
              repoUrl: "https://github.com/PilotHowe/product-insight-research"
            }
          ]
        }
      ]
    },
    education: {
      title: "未来教育",
      intro: "陪孩子把今天的一个「为什么」问到底，看看好奇心会带我们走多远。",
      groups: {
        bookshelf: {
          id: "edu-bookshelf",
          title: "鱼仔书房",
          subtitle: "把家里的绘本搬上数字书架，留下共读的玩法与灵感。"
        },
        inventions: {
          id: "edu-inventions",
          title: "亲子小发明",
          subtitle: "用 AI 和代码陪鱼仔一起玩、一起学的小作品，持续添新。"
        }
      },
      bookshelf: {
        description: "收录 28 本亲子共读绘本，按主题排成立体书架。点开任意封面可以查看简介与共读建议，也可以切到「今天读什么」随手挑一本。",
        openLabel: "全屏逛书房 ↗",
        meta: "公开只读 · 28 本",
        iframeTitle: "鱼仔书房（公开只读展示）"
      },
      featured: {
        name: "小金鱼躲猫猫",
        tagline: "把孩子今天去过的地方，变成今晚的找找书。",
        description: "如果今天逛了花店，睡前就一起找找，哪朵玫瑰长出了尾巴？",
        mechanism: "AI 画出场景，Python 脚本用 Pillow 把同一条粉色小金鱼放进去。想藏得更难一点，可以反复调整它的大小、角度和位置，不用重画整张图。",
        repoSlug: "goldfish-hide-and-seek",
        repoUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek",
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
      starLabel: "Star",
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
      groups: [
        {
          id: "work-opensource",
          title: "Open-Source Discovery",
          subtitle: "Don't reinvent the wheel—find vetted community skills and plugins, dissect open-source AI architectures, and decide what to reuse or adapt.",
          projects: [
            {
              diagram: "skill-scout",
              name: "Skill Scout",
              summary: "Discover high-star open-source skills, audit their code for safety, and decide whether to reuse directly or borrow ideas.",
              detail: "Searches GitHub and skill directories, flags suspicious scripts and leaderboard spoofing, attaches verified source links to every pick, and extracts reusable workflow patterns.",
              type: "Agent Skill",
              repoSlug: "skill-scout",
              repoUrl: "https://github.com/PilotHowe/skill-scout"
            },
            {
              diagram: "plugin-buddy",
              name: "Plugin Buddy",
              summary: "Skip browsing marketplaces—describe your task to find a reusable match across 10,000+ community plugins.",
              detail: "Searches the DeepSeek Harness catalog across English and Chinese intents, checks maintenance health and licenses, and turns dense READMEs into evidence-backed 3-step setup cards.",
              type: "Agent Skill",
              repoSlug: "dsh-plugin-buddy",
              repoUrl: "https://github.com/PilotHowe/dsh-plugin-buddy"
            },
            {
              diagram: "archexplorer",
              name: "ArchExplorer",
              summary: "Dissect open-source AI projects along real request flows—clarifying architecture, key modules, and transferable design choices.",
              detail: "Pairs business logic with exact code entry points across Memory, Planning, RAG, and Tool Use, and builds a persistent index so follow-up questions skip full-repo rescans.",
              type: "Agent Skill",
              repoSlug: "ArchExplorer",
              repoUrl: "https://github.com/PilotHowe/ArchExplorer"
            }
          ]
        },
        {
          id: "work-product",
          title: "Product Insight",
          subtitle: "Cut through vendor marketing with official documentation and contrarian feedback to produce clear, evidence-backed product reports.",
          projects: [
            {
              diagram: "product-insight",
              name: "Product Insight Research",
              summary: "Deep single-product teardowns and multi-benchmark comparisons—executive-ready reports built on verifiable evidence.",
              detail: "Confirms the outline first, cross-checks official docs against known limitations and user reviews, separates facts from inferences, and delivers Markdown, PDF, and PPT with official visuals.",
              type: "Agent Skill",
              repoSlug: "product-insight-research",
              repoUrl: "https://github.com/PilotHowe/product-insight-research"
            }
          ]
        }
      ]
    },
    education: {
      title: "Future Education",
      intro: "Following one of a child's everyday 'whys' all the way through, and seeing how far curiosity takes us.",
      groups: {
        bookshelf: {
          id: "edu-bookshelf",
          title: "Yuzai's Bookshelf",
          subtitle: "Our home picture books on a quiet digital shelf, paired with playful co-reading prompts."
        },
        inventions: {
          id: "edu-inventions",
          title: "Little Inventions",
          subtitle: "Playful books and interactive creations made with AI and code to learn together—more to come."
        }
      },
      bookshelf: {
        description: "28 picture books arranged by theme on a 3D wooden shelf. Open any cover for a quick note and co-reading idea, or switch to “What to Read” for tonight’s pick.",
        openLabel: "Open full bookshelf ↗",
        meta: "Read-only · 28 books",
        iframeTitle: "Yuzai's Bookshelf (read-only view)"
      },
      featured: {
        name: "Goldfish Hide and Seek",
        tagline: "Turn the places your child visited today into tonight's seek-and-find book.",
        description: "If you visited a flower shop this afternoon, look together before bedtime: which rose grew a tiny tail?",
        mechanism: "AI illustrates the scene, and a Python script with Pillow places the exact same pink goldfish cutout inside—so you can tweak its size, angle, and hiding spot without redrawing the whole page.",
        repoSlug: "goldfish-hide-and-seek",
        repoUrl: "https://github.com/PilotHowe/goldfish-hide-and-seek",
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
