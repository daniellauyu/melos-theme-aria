<h1 align="center">Aria · 咏叹</h1>

<p align="center">
  <strong>写下文字，余音如歌；一页杂志，一段咏叹。</strong><br />
  AI 原生开源博客系统 <a href="https://github.com/daniellauyu/melos">Melos</a> 的旗舰杂志风独立源码主题 · 零外部运行时依赖
</p>

<p align="center">
  <a href="./CHANGELOG.md"><img alt="版本 v0.1.11" src="./docs/badges/version-zh.svg" /></a>
  <img alt="Theme API v1" src="./docs/badges/api.svg" />
  <a href="https://github.com/daniellauyu/melos"><img alt="兼容 Melos >= 0.1.32" src="./docs/badges/melos-zh.svg" /></a>
  <img alt="运行时依赖 0 外部依赖" src="./docs/badges/deps-zh.svg" />
  <a href="./LICENSE"><img alt="MIT License" src="./docs/badges/license.svg" /></a>
</p>

<p align="center">
  🇨🇳 <strong>简体中文</strong> · <a href="./README.en.md">🇺🇸 English</a>
</p>

<p align="center">
  <a href="#主题介绍">主题介绍</a> ·
  <a href="#特性矩阵">特性矩阵</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#版本兼容矩阵">版本兼容</a> ·
  <a href="#后台配置要点">配置要点</a> ·
  <a href="#参与贡献与开源协议">开源协议</a>
</p>

## 主题介绍

**Melos** 源自古希腊语 *mélos*（旋律、歌谣），寓意「生活如诗，文字如歌」；**Aria** 源自意大利语「咏叹调」，在声乐与歌剧中代表情感最饱满、最具个人表现力的独唱乐章。

与 Melos 内置的极简主题（`Ink · 纸感`、`Minimal · 清爽`）不同，**Aria · 咏叹**（`melos-theme-aria`）采用纯 Astro + CSS + 原生浏览器脚本构建（**零外部运行时依赖**），为长文写作、专题归档与多元个人表达提供更具层次感与杂志质感的阅读舞台。

**目录与契约结构**

| 路径 | 职责 | 说明 |
| --- | --- | --- |
| `theme.json` | 主题元数据清单 | 声明 ID、版本、`themeApiVersion: 1`、静态资源与「文章排版」字段 |
| `src/Shell.astro` | 页面外壳 | 顶栏导航、左右侧栏、页脚目录、快捷工具与亮暗模式切换菜单 |
| `src/Home.astro` & `HomeCarousel.astro` | 首页视图与轮播 | 经典双栏 / 杂志三栏 / 极简单栏首页结构与水滴/沉浸/经典精选轮播 |
| `src/Settings.astro` & `settings.ts` | 后台配置表单 | 渲染并解析 8 组主题专属表单（共 9 组，含清单自动生成的文章排版） |
| `src/presentation.ts` | 展示策略适配 | 通过 `views(site)` 与 `sidebar(...)` 向 Melos 共享视图提供布局与变量 |
| `src/theme.css` & `public/` | 样式与原生脚本 | 主题样式、`--melos-*` 变量映射、日夜模式初始化、交互与侧栏拖拽脚本 |
| `tests/` | 独立测试套件 | 零依赖 Node 原生 `node --test` 单元测试 |

## 特性矩阵

| 模块 | 覆盖特性 | 说明 |
| --- | --- | --- |
| **多栏布局与侧栏** | 首页经典双栏（默认）/ 杂志三栏 / 极简单栏；12 类内页独立配置左右侧栏；14 项侧栏组件拖拽/键盘排序与双向智能吸顶 | 桌面端短栏顶吸、长栏露出末卡贴底随正文滑出，窄屏自动收纳 |
| **沉浸长文阅读** | 阅读进度条、目录自动高亮、专注阅读模式（`Esc` 退出）、长文续读记忆（最多 20 篇）、灯箱双倍缩放、代码块折叠复制、宽表格滚动 | 专注阅读无干扰，支持键盘无障碍操作 |
| **亮暗双色与视觉** | 日间 / 夜间 / 跟随系统三态切换（支持方向键 / `Home` / `End` / `Esc` / `Tab`）；纯 CSS 日夜底纹（星海宇航、网格等）；9:4 博主名片封面 | 无需外部图库或重型 CSS 框架 |
| **社区与内容表达** | 精选轮播、多维文章流（最新 / 热门 / 随机）、1–9+ 动态多图网格、创作与访问双热力图、友链滚动、页脚目录与左右栏/文章流广告位 | 支持日夜虫洞、开往、十年之约与自定义 HTML 链接 |
| **可视化后台配置** | 9 个分组清晰组织、未保存实时预览、无个人信息的 JSON 配置导入/导出（上限 16 KB）与一键恢复默认 | 导出文件不含作者资料、公告或自定义 CSS，适合安全分享 |
| **Melos 生态集成** | 原生对接全站自动埋点（首页与公告互动）、随机后台入口、离线 Markdown 图表与 KaTeX 数学公式视口、离线静态 HTML 快照导出 | 仅依赖 `@melos/theme` 等公开接口与 `--melos-*` 变量 |

> **边界说明**：Aria 仅依赖主题自身文件与 Melos 公开主题契约（`@melos/theme`、`@melos/layout`、`@melos/admin`、`@melos/settings`），不引入任何第三方前端框架或运行时依赖。本地源码主题可包含服务端 Astro 组件，仅应安装可信来源。

## 快速开始

根据你的部署与开发场景选择对应方式：

| 你想做什么 | 接入方式 | 说明 |
| --- | --- | --- |
| 生产站升级 Aria 样式与脚本 | [后台 3 秒免重启热更新](#1-后台一键热更新推荐3-秒免重启) | Melos `>= 0.1.32` 推荐方式，支持一键回滚 |
| 离线环境或私有构建上传更新 | [离线打包上传](#2-离线打包手动上传) | 生成 `.tar.gz` 与 `.sha256` 校验文件 |
| 在 Melos 源码仓中安装 / 回滚 / 卸载 | [源码安装脚本](#3-源码安装升级与回滚) | 适合本地构建或自定义镜像 |
| 修改样式、组件或提交 PR | [本地联调与单元测试](#4-本地联调与测试) | 零依赖 `npm test` + `npm run dev` 监听同步 |

### 1. 后台一键热更新（推荐，3 秒免重启）

Melos 官方 Docker 镜像（`ghcr.io/daniellauyu/melos:latest`）已内置 **Aria · 咏叹**。后续更新时，登录 Melos 后台「系统管理 → 版本与更新（`/admin/updates`）」即可直接从 GitHub Releases 拉取并校验最新 Aria 主题包，热覆盖样式（`theme.css`）与前端资源，**3 秒生效且无需重启容器**，并支持一键回滚到镜像内置版本。

> 若某次更新修改了 `Shell.astro` 等服务端模板结构，请随 Melos 核心镜像一起升级。

### 2. 离线打包手动上传

```bash
npm run release:pack
# 生成 dist-release/melos-theme-aria-vX.Y.Z.tar.gz 与 .sha256，可在后台 /admin/updates 上传
```

### 3. 源码安装、升级与回滚

将 `melos` 与 `melos-theme-aria` 放在同一父目录，在 `melos` 仓库根目录执行：

```bash
# 安装或升级本地 Aria 源码主题
npm run theme:install -- ../melos-theme-aria
npm run check && npm run build && npm start

# 回滚到历史版本目录
npm run theme:install -- /path/to/previous-melos-theme-aria
npm run build

# 卸载主题（自动保留 site.yml 中的 themeOptions.aria 并回退内置 Ink）
npm run theme:remove -- aria
npm run build
```

启动后在后台「外观 → 主题库」切换至 **Aria · 咏叹** 即可生效。

### 4. 本地联调与测试

```bash
# 独立运行单元测试（零依赖，Node 22+ 直接运行）
npm test

# 监听源码改动并自动同步到同级 ../melos 目录
npm run dev
```

<details>
<summary>复制给 Agent：在本地联调并验证 Aria 主题改动</summary>

```text
请检查同级目录下的 melos-theme-aria 与 melos 仓库：
1. 在 melos-theme-aria 中运行 npm test 确认主题单元测试通过；
2. 在 melos 根目录执行 npm run theme:install -- ../melos-theme-aria && npm run check && npm run build；
3. 汇总检查结果，如果有类型或构建警告请一并列出。
```

</details>

## 版本兼容矩阵

在「主题设置 → 侧边栏与博主 → 评论友链标识」选择文字徽章（默认）、头像右下角标、昵称后链接图标或头像绿色描边。侧栏和评论区共用设置，头像角标用金色表示首页友链、绿色表示内页友链。需同步更新核心并重新构建主题模板。

当前版本为 `0.1.11`，声明主题接口 `themeApiVersion: 1`。

| Aria 版本 | 主题接口版本 | 兼容 Melos 版本 |
| --- | :---: | --- |
| `0.1.11` | `1` | `>= 0.1.46` （需同步构建新模板） |
| `0.1.9` – `0.1.10` | `1` | `>= 0.1.32`（支持后台独立热更新） |
| `0.1.7` – `0.1.3` | `1` | `>= 0.1.22` |
| `0.1.2` | `1` | `>= 0.1.21` |
| `0.1.1` | `1` | `>= 0.1.20` |
| `0.1.0` | `1` | `>= 0.1.18` |

## 后台配置要点

- **首页布局与博主名片**：在「主题设置 → Aria → 侧边栏与博主」切换经典双栏 / 杂志三栏 / 极简单栏，并配置左右侧栏组件与按页面类型自定义侧栏。博主名片封面按 9:4 居中裁切（建议 900 × 400 横图），头像底色默认 `#2b211e`，个人独白留空时依次回退至「个人资料」简介与站点 Slogan。
- **内页 Banner 与搜索页**：在「页面标题与布局」为动态、归档、分类、标签配置顶部 Banner（推荐 2000 × 176，核心图形居中 880px 内）；在「搜索页」可配置提示语、彩色热词、分类描边与本地自动压缩 WebP 装饰图。
- **配置导入与导出**：在「高级设置」导出/导入无个人信息的展示配置 JSON（上限 16 KB），不涉及作者资料、公告、站点链接或自定义 CSS。

<!-- no-claude-policy:start -->
## No Claude / 禁止使用 Claude

**项目贡献与使用声明**

本主题维护者明确反对 Anthropic 及其关联方抓取、索引或利用本仓库内容。请勿在向本主题提交的代码、文档、Issue 或 PR 的开发、审查与构建流程中使用 Anthropic 的 Claude 服务（包括 Claude Code、Claude API 及相关代理），亦请勿将本仓库内容发送至上述服务。

**自动访问声明**

本主题维护者明确反对 Anthropic 及其爬虫/代理（包括但不限于 `ClaudeBot`、`Claude-SearchBot`、`Claude-User`、`Claude-Web`、`anthropic-ai`、`Claude-Agent`）抓取、索引或将本主题内容用于模型训练、评估及检索。

> This notice states the project's contribution rules and the maintainers' preferences regarding Anthropic / Claude. It does not amend the existing MIT License in [LICENSE](./LICENSE).
<!-- no-claude-policy:end -->

## 参与贡献与开源协议

欢迎通过 [Issues](https://github.com/daniellauyu/melos-theme-aria/issues) 反馈问题或提交 PR，贡献指南见 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全说明见 [SECURITY.md](./SECURITY.md)，完整变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

本主题基于 [MIT License](./LICENSE) 开源。请保留原始版权与许可声明，欢迎在站点页脚保留 Melos 与 Aria 署名。菜单与评论环境图标使用 Melos 内置的 [Font Awesome Free](https://docs.fontawesome.com/web/setup/packages/) 图标集。
