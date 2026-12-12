# 形序 · 全球设计系统索引

[浏览网站](https://wulinjun007.github.io/form-design-index/) · [GitHub 热榜](https://wulinjun007.github.io/form-design-index/#github) · [学习路线](https://wulinjun007.github.io/form-design-index/#routes) · [目录](docs/catalogue.md) · [检索记录](docs/trending.md)

面向设计师与开发者的中文参考站。用「表格」「游戏」「车载」「无障碍」等关键词筛选项目，查阅官方指南、对应实现与使用说明。每项资料都附有一项练习。

![首页](preview/desktop.png)

## 内容范围

2026 年 12 月 13 日快照。收录 60 项精选资源，其中 55 项关联 GitHub，2 项关联 Bitbucket 或 GitLab，3 项只提供独立指南。两份旧仓库的归档状态仅针对所列实现。Canvas、Orbit 与 DSFR 主页在核查环境中未能读取，详情已提示可先查阅仓库。

[原版 50 项](public/catalogue-2026-10-02.md)的编号与收藏键沿用。推荐顺序优先展示 Apple HIG、Material Design 3、Fluent 2。新增日本数字厅、布宜诺斯艾利斯、德国铁路、afrigov、WAI-ARIA APG、daisyUI、Base UI、Flowbite、Android for Cars 与 Xbox Accessibility。

热榜使用 GitHub 公开仓库检索。按 Star 量降序查看主题下的前 20 项，保留主题误标和无关项目并解释其适用范围。星数代表关注度。目录按学习用途另行选择，两个集合存在重叠。

## 操作

- ⌘ K 或 Ctrl K 聚焦搜索框。支持分类、维护状态、只看 GitHub、名称排序和 Star 排序。
- 在卡片右上角收藏，或一次比较 2 至 3 个项目。收藏和主题偏好仅保存在当前浏览器与域名。
- 点击封面查看详细内容。「怎么学习」提供练习和同类案例。链接参数如 [?item=7](https://wulinjun007.github.io/form-design-index/?item=7) 可直接分享。
- 通过下载菜单保存整份目录、收藏、热榜 Markdown 或 JSON 数据。

## 编辑和发布

Node.js 22.12 或以上。安装依赖后可本地开发和构建。

```sh
npm ci
npm run dev
npm run build
```

页面使用 React、Radix UI Dialog / Tabs、Fuse.js 和 Lucide。首页玻璃图层与色环为原创渲染。部分识别图标来自 [Simple Icons 16.40.0](https://github.com/simple-icons/simple-icons)，商标归原权利人。卡片图形为编辑插图。

- `src/data.json` 是目录源文件。保留历史 id，更新项目时检查其对应的文档、实现仓库和时间。
- `src/trending.json` 保留查询、命中数、排序、日期和编辑简评。变更快照时同步更新日期、文案与计数。
- `src/catalog.js` 管理展示顺序、路线与导出格式。`src/Covers.jsx` 生成卡片，`src/Panels.jsx` 管理详情、学习步骤、下载和比较。
- `dist/index.html` 内联资源和代码，支持本地直接打开。访问外部资料需要网络。构建会同步写入 `docs/`。
- GitHub Pages 使用 main 分支的 /docs 目录。提交前重新构建，并同时提交源码与成品。

[资料核查与验收](acceptance.json) · [手机预览](preview/mobile.png) · [第三方说明](public/THIRD_PARTY_NOTICES.txt)

原创网站代码沿用 MIT 许可。外部项目的设计素材、标识和许可请查阅各自官网与仓库。
