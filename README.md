# PilotHowe.github.io

用浏览器直接打开 `index.html` 即可。站点无需构建，保留同级的 `projects.js` 和 `assets/` 目录即可使用。

## 中英文切换与修改页面

全站支持中英文切换（点击右上角 `EN` / `中文` 按钮，支持 `localStorage` 记忆与 `?lang=en` / `?lang=zh` 参数直达）。三页的中英文文案、图片描述、导航名称和链接均集中在 `projects.js` 的 `SITE_CONTENT.zh` 与 `SITE_CONTENT.en` 中；署名、四幅项目线稿和页脚的两只飞鸟由 `index.html` 中的 SVG 绘制。

| 页面 | 地址 | 编辑位置（`SITE_CONTENT.<zh\|en>`） |
| --- | --- | --- |
| 首页 | `#home` 或空地址片段 | `site.home` 中的 `greeting`、`bio`、`thoughtTitle` 和 `thoughts`。数组中的每项是一段，可用 `\n` 换行。 |
| 未来工作 / Future Work | `#work`，兼容 `#ai` | `work.intro` 和 `work.groups`。按工作场景分为「01 开源探索」与「02 产品洞察」两组；在 `projects.js` 中新增分类或 Skill 会自动渲染，可选填 `diagram` 匹配对应线稿。 |
| 未来教育 / Future Education | `#education`，兼容 `#parenting` | `education.intro`、`education.groups`、`education.bookshelf`（01 鱼仔书房）和 `education.featured`（02 亲子小发明：小金鱼躲猫猫）。 |

找鱼场景在 `featured.plates` 中。每张图用 `x`、`y` 标出小金鱼中心距左边、上边的百分比。换图时同步更新坐标、图片描述、提示和答案。点击或轻触插画找鱼，也可以用按钮查看提示和答案。插画获得键盘焦点时，按回车可切换答案圈。

## 鱼仔的小书房：展示态与维护态

`bookshelf/` 目录包含绘本书架的全部文件，通过「静态数据快照 + 双运行态」区分公开展示与作者维护：

- **公开展示态（默认）**：`bookshelf/index.html` 及嵌入在「未来教育」页中的书架（`?embed=1`）均为严格只读模式，隐藏所有添加、编辑、上传封面和备份按钮，仅读取仓库中的 `bookshelf/data.js`，不读不写访客浏览器的 `localStorage`。
- **作者维护态**：在本地打开 `bookshelf/admin.html`（或访问 `bookshelf/index.html?mode=edit`）进入维护态，可添加/编辑书籍、上传实拍封面和记录共读足迹（修改暂存在当前浏览器中，不会改写线上仓库）。
- **陪读指导**：书目 9《太阳，请醒来吧！》和 12《宝宝的肚脐在哪里？》分别对应 `bookshelf/guides/sun-1.jpg` 至 `sun-5.jpg` 和 `belly-1.jpg` 至 `belly-3.jpg`。新增图卡时，在 `bookshelf/index.html` 的 `guides` 中按书目编号填写文件名前缀和各页标题。图卡独立于书目备份。
- **发布更新**：维护完成后点击顶部「导出 data.js」，用下载的 `data.js` 覆盖仓库中的 `bookshelf/data.js` 并 `git push`，线上展示态即自动同步。

## 访问统计（Umami）

`index.html` 的 `<head>` 中已集成 Umami Cloud 统计脚本，并额外补充了以下自定义埋点事件，可在 Umami 后台查看访问时间、地区、设备以及页签与交互统计：

- 哈希页签切换自动上报虚拟页面浏览（`/#home`、`/#work`、`/#education`）及 `tab-view` 事件；
- `lang-switch`：中英文切换记录；
- `outbound-github` / `project-click` / `star-click`：外链与小星星按钮点击；
- `goldfish-scene` / `goldfish-hint` / `goldfish-answer` / `goldfish-found`：未来教育页签找鱼互动。

## GitHub Star 显示

每个项目旁的小星星按钮会在页面加载时通过 GitHub 公开只读接口（单次请求并缓存 10 分钟）同步真实 Star 数（大于 0 时展示数字），点击后跳转至对应 GitHub 仓库页供访客点亮 Star。

## 更换封面

用新的竖幅 JPEG 覆盖 `assets/cover.jpg`。页面按 4∶5 居中裁切，建议在主体四周留出空间。同步更新 `SITE_CONTENT.zh` 与 `SITE_CONTENT.en` 中的 `coverPhoto.alt` 供屏幕阅读器使用。可在 `caption` 填写图注，留空则隐藏。

当前封面由内置 imagegen 生成，人物为虚构背影。使用的完整提示词如下。

> Portrait 4:5 edge-to-edge 35mm color film photograph for a personal letter. The top two thirds are open luminous powder-blue sky, with soft wisps and a low bank of sunlit cream clouds far away. A breeze ripples through pale golden wild grasses on a gently sloping hill, seed heads catching warm late afternoon light. On the crest near the lower left third, a distant adult in an off-white shirt and a small child in a muted vermilion sweater sit side by side with their backs to the camera, looking out across the open country. Fictional figures, tiny in the landscape, the seated adult only 8 percent of frame height, faces unseen. Above and beyond them, four distinct small dark birds in flight, naturally and irregularly scattered at different heights and depths against the blue, varying wing angles, one slightly closer, clearly readable silhouettes drifting into the distance. No formation, no orderly rows, no strings, wires, lines, trails or tethers. Let the enormous sky and windswept grassland hold the scene. Candid, quiet, airy Japanese travel photography, slightly faded Fujicolor print, gentle fine grain, warm highlights, natural restrained colors. No other people, buildings, text, borders, illustration or HDR.

## 标题字体

中文标题使用 [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC) 的 600 字重，英文标题使用 Georgia，正文沿用系统无衬线字体。本地文件 `assets/noto-serif-sc.woff2` 是按三页文案生成的字体子集，遵循 [SIL Open Font License 1.1](assets/OFL.txt)。

新增汉字后，可用 Google Fonts 的 `text` 参数提交去重后的字符，选择 Noto Serif SC 的 600 字重，下载返回样式中的 WOFF2 文件并替换原文件。核对字体字符映射表是否包含所有新增字符，再在浏览器中检查各页标题。
