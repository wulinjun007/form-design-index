# 形序 · 全球设计系统索引

[设计资源](https://wulinjun007.github.io/form-design-index/) · [中国 200](https://wulinjun007.github.io/form-design-index/?scope=cn#explore) · [海外 200](https://wulinjun007.github.io/form-design-index/?scope=global#explore) · [GitHub 项目](https://wulinjun007.github.io/form-design-index/#repos) · [AI 工作台](https://wulinjun007.github.io/form-design-index/#studio) · [八条学习路线](https://wulinjun007.github.io/form-design-index/#routes)

面向设计师、产品团队与开发者的中文资源库。可以从设计原则找到对应的组件实现，比较资料并导出一份可交给 AI 工具的实现任务书。

![首页](preview/desktop.png)

## 收录范围

2026 年 12 月 13 日快照。首页 569 条记录保留历史分组。169 项编辑精选包含原有 60 项及 109 项新资料。中国 200 和海外 200 沿用旧清单，其中海外沿用原「全球」组，含中国团队。合计 333 个不同原网址。原序和评分供追溯，分类和练习为编辑建议。原网址中 281 个本轮请求返回 HTTP 200，其余 52 个标有待确认，状态码不能代替内容检查。

项目库共有 18,802 个 GitHub 仓库，其中 10,226 个带 HTTPS 项目地址。53 组关键词和主题从 GitHub REST Search 取样，追加 164 个经 GraphQL 核实的精选关联仓库，按仓库 ID 合并。部分仓库出现在多个入口，各区数量不能相加。快照可能含偏题、归档或许可证不明确的项目，不能代表全部规范网站或质量排名。

- [查询日志](docs/queries.json)记录每个请求的查询、页码、总量、返回数和不完整标记。检索条件为公开、非派生、非归档，按 Stars 降序。另保留 3 份归档实现供历史查询。
- [设计系统主题热榜](docs/trending.md)保留前 20 名和适用性简评。主题报告总数 10,579，按星数与创建日期分段取回 10,577 个唯一仓库。其他主题、关键词按不同深度采集。
- [项目数据](docs/repositories.json)的 columns 定义行结构。topicIndices 对应 topics 的位置，表示该仓库被哪些检索命中。项目站点由维护者填写，未经逐站审查。请查阅对应仓库许可与素材使用条件。

## 使用

- 用 ⌘ K 或 Ctrl K 聚焦搜索。通过资源范围、类别、源码状态筛选。收藏只保存在当前浏览器和域名，项目链接可直接分享。
- 在详情中把资料加入任务书，或先对比 2 至 3 项，再去 AI 工作台选择。7 类场景均有示例、去模板化检查与验收要求。文本在浏览器本地组装，无模型调用。刷新前可复制或下载 Markdown。
- GitHub 项目支持本地主题、语言、项目网站筛选。点击在线搜索才向 GitHub 发送关键词。公开接口有频率限制，可改用链接直接打开查询。
- [设计目录](docs/catalogue.md)和[结构化数据](docs/catalogue.json)支持离线整理。下载 docs/index.html 后可单文件使用，访问外部资料与在线搜索需要网络。

## 编辑和发布

使用 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
npm run build
```

src/data.json 保留历史编号，editorial.json 为新增精选，legacy.json 为原库，indexed.json 为项目快照。src/catalog.js 管理学习路线与导出。src/Workspace.jsx 管理项目检索和任务书。构建将内联页面和数据写入 dist 与 docs。GitHub Pages 从 main 分支的 docs 目录发布。

[数据检查](acceptance.json) · [手机预览](preview/mobile.png) · [第三方说明](public/THIRD_PARTY_NOTICES.txt)

网站使用 React、Radix UI、Fuse.js、Lucide 和 Simple Icons。玻璃图层与色环沿用本站原创渲染。原创代码沿用 MIT 许可。外部网站、仓库、标识和设计资料权利归相应权利人。
