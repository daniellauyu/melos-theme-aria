# Aria · 咏叹

<p>🇨🇳 <strong>简体中文</strong> · <a href="./README.en.md">🇺🇸 English</a></p>

> 写下文字，余音如歌；一页杂志，一段咏叹。

**Aria · 咏叹**（`melos-theme-aria`）是 AI 原生开源博客系统 [Melos](https://github.com/daniellauyu/melos) 的旗舰杂志风格独立源码主题，采用 **零外部运行时依赖** 的纯 Astro + CSS + 原生脚本构建。

## 命名与背景

**Melos** 源自古希腊语 *mélos*（旋律、歌谣），寓意「**生活如诗，文字如歌**」；**Aria** 源自意大利语「**咏叹调**」，在声乐与歌剧中代表情感最饱满、旋律最华丽、最具个人表现力的独唱乐章。

与 Melos 内置的极简素雅主题（`Ink · 纸感`、`Minimal · 清爽`）不同，**Aria · 咏叹** 为长文写作、专题归档与多元个人表达打造了一个更具层次感与杂志质感的舞台——从精选轮播、推荐分类墙、多栏文章流到双热力图、专注阅读与亮暗双色切换，让每一篇文字都有自己的咏叹调。

---

## 核心特性

- **多形态杂志布局**：首页支持**经典双栏（默认）**、**杂志三栏**与**极简单栏**三种预设；内页（文章列表、文章详情、动态、归档、分类、标签、相册、友链、独立页、搜索、留言板、404）可按页面类型独立配置左右侧栏。
- **14 项侧栏组件 + 双向智能吸顶**：左右侧栏各自支持 14 项组件开关与拖拽/键盘排序；桌面端并排侧栏按各自高度双向停靠，短栏停在顶栏下方，长栏露出最后一张卡片后贴底随正文离开视口；窄屏自动收纳非核心卡片。
- **沉浸式长文阅读**：阅读进度条、目录自动高亮、**专注阅读模式**（`Esc` 退出）、长文续读记忆（`localStorage` 最多记 20 篇）、图片灯箱双倍缩放与键盘翻页、代码块折叠与完整复制、宽表格横向滚动。
- **亮暗双色与视觉定制**：支持日间 / 夜间 / 跟随系统三态切换（完整方向键 / `Home` / `End` / `Esc` / `Tab` 键盘无障碍支持）；内置多套纯 CSS 日夜背景底纹（含星海宇航与网格底纹）；支持自定义日夜底色、背景图与 9:4 博主名片封面。
- **丰富的社区与内容表达**：精选轮播（水滴 / 沉浸 / 经典）、多维文章流（最新 / 热门 / 随机文章）、1–9 张及超九张动态多图网格、创作与访问双热力图、友链滚动、页脚目录（含日夜虫洞、开往、十年之约与自定义 HTML 链接）以及左右栏/文章流广告位。
- **可视化后台与配置分享**：后台「主题设置 → Aria」按 9 个分组清晰组织（8 组自定义表单 + 清单生成的「阅读排版」），支持**未保存实时预览**，以及无个人信息的 JSON **配置导入/导出与恢复默认**。
- **无缝兼容 Melos 生态**：对接全站自动埋点（首页与公告互动统计）、随机后台入口、离线 Markdown 图表与数学公式交互视口，以及离线静态 HTML 快照导出。

---

## 版本兼容矩阵

当前版本为 `0.1.8`，声明主题接口 `themeApiVersion: 1`。

| Aria 版本 | 主题接口版本 | 兼容 Melos 版本 |
| --- | :---: | --- |
| `0.1.8` | `1` | `>= 0.1.32`（支持后台独立热更新） |
| `0.1.7` | `1` | `>= 0.1.22` |
| `0.1.6` | `1` | `>= 0.1.22` |
| `0.1.5` | `1` | `>= 0.1.22` |
| `0.1.4` | `1` | `>= 0.1.22` |
| `0.1.3` | `1` | `>= 0.1.22` |
| `0.1.2` | `1` | `>= 0.1.21` |
| `0.1.1` | `1` | `>= 0.1.20` |
| `0.1.0` | `1` | `>= 0.1.18` |

---

## 安装、独立热更新与回滚

### 方式一：Melos 后台一键热更新（推荐，无需重启容器）

Melos `>= 0.1.32` 内置「系统管理 → 版本与更新（`/admin/updates`）」，支持直接从公开 GitHub Releases（`daniellauyu/melos-theme-aria`）一键拉取并校验最新 Aria 主题包，热覆盖样式（`theme.css`）与前端静态资源，**3 秒生效且无需重建或重启 Docker 容器**，并支持一键回滚到镜像内置版本。

如需离线打包手动上传，在本仓库执行：

```bash
npm run release:pack
# 生成 dist-release/melos-theme-aria-vX.Y.Z.tar.gz 与 .sha256
```

> 若某次更新修改了 `Shell.astro` 等服务端模板结构，请随 Melos 核心镜像一起升级。

### 方式二：源码安装与本地构建

将 `melos` 与 `melos-theme-aria` 放在同一父目录，在 `melos` 仓库根目录执行：

```bash
# 安装或升级本地 Aria 源码主题
npm run theme:install -- ../melos-theme-aria
npm run check
npm run build
npm start

# 回滚到历史版本目录
npm run theme:install -- /path/to/previous-melos-theme-aria
npm run build

# 卸载主题（自动保留 site.yml 中的 themeOptions.aria 并回退内置 Ink）
npm run theme:remove -- aria
npm run build
```

构建并启动后，在 Melos 后台「外观 → 主题库」切换至 **Aria · 咏叹** 即可即时生效。完整 Docker Compose、Node 项目与宝塔反代部署流程见 Melos 核心仓库的 `docs/DEPLOYMENT.md`。

> **安全说明**：本地源码主题可包含服务端 Astro 组件，仅应安装可信来源并在构建前审核；Melos 后台另提供受限的声明式 JSON 主题皮肤导入流程。

---

## 本地联调与测试

```bash
# 独立运行 Aria 单元测试（无需安装依赖，Node 22+/24 可直接运行）
npm test

# 监听 Aria 源码并自动同步到同级 ../melos 目录
npm run dev
```

在另一个终端进入 `../melos` 运行 `npm run dev` 即可实时预览修改。联合验收可在 `../melos` 中依次执行 `npm run theme:install`、`npm run check`、`npm test`、`npm run build`、`npm run test:integration`。

---

## 主题结构与契约

- `theme.json`：声明主题 ID、版本（与 `package.json` 同步）、`themeApiVersion`、入口、样式、静态资源及「阅读排版」数值字段。
- `src/Shell.astro`：控制顶栏导航、左右侧栏、页脚、快捷工具与外观切换菜单。
- `src/Home.astro` & `src/HomeCarousel.astro`：控制首页多栏结构与精选轮播。
- `src/Settings.astro` & `src/settings.ts`：渲染并解析 8 组主题专属后台表单（外观、首页与公告、侧边栏与博主、导航页脚、动态、页面标题、搜索页、代码块等）；「阅读排版」由 `theme.json` 清单自动生成。
- `src/presentation.ts`：通过 `views(site)` 与 `sidebar(site, pathname, page)` 向 Melos 共享视图提供展示策略、侧栏判断与 CSS 变量。
- `src/theme.css` & `public/`：主题样式、日夜模式初始化脚本、交互脚本、侧栏编辑器脚本与品牌资源。
- 仅依赖主题自身文件及 Melos 公开接口（`@melos/theme`、`@melos/layout`、`@melos/admin`、`@melos/settings`），并在 `:root` 提供通用 `--melos-*` 样式变量映射。

---

## 后台配置要点

- **首页布局与侧栏**：在「主题设置 → Aria → 侧边栏与博主」选择经典双栏 / 杂志三栏 / 极简单栏，并配置左右侧栏组件与按页面类型自定义侧栏。博主名片封面按 9:4 居中裁切（建议 900 × 400 横图），头像底色默认 `#2b211e`，个人独白留空时依次回退至「个人资料」简介与站点 Slogan。
- **内页 Banner 与搜索页**：在「页面标题与布局」可为动态、归档、分类、标签配置顶部 Banner（推荐 2000 × 176，核心图形居中 880px 内）；在「搜索页」可配置提示语、彩色热词、分类描边与本地自动压缩 WebP 的装饰图。
- **配置分享**：在「高级设置」导出/导入无个人信息的展示配置 JSON（上限 16 KB），不涉及作者资料、公告、站点链接或自定义 CSS。

---

## 开源协议

本主题基于 [MIT License](./LICENSE) 开源。欢迎自由使用、修改与二次分发，请保留原始版权与许可声明，并欢迎在站点页脚保留 Melos 与 Aria 署名。

菜单与评论环境图标使用 Melos 内置的 [Font Awesome Free](https://docs.fontawesome.com/web/setup/packages/) 图标集。
