# zero-to-tech

> **迁移提示**：个人主页已迁移至 [**Personal_profile**](https://github.com/Whaleray/Personal_profile)（[在线预览](https://whaleray.github.io/Personal_profile/)）。本仓库保留作为中文文字实验室（Text Lab）归档。

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Anime.js](https://img.shields.io/badge/Anime.js-4.4-f43f5e?style=flat-square)

基于 **Next.js App Router** 与 **React** 构建的个人 Web 工程实验室，包含个人简介首页（`/`）与中文**文字实验室**（`/text-lab`），采用数据与界面分离结构，并支持静态构建与 GitHub Pages 自动部署。

- 在线预览：[https://whaleray.github.io/zero-to-tech/](https://whaleray.github.io/zero-to-tech/)

## 功能与特点

- **App Router 路由结构**：通过 `app/` 目录组织首页与文字实验室两个路由页面，由 `Nav.jsx` 结合 `<Link>` 与 `usePathname` 实现导航状态切换。
- **数据与视图分离**：站点文案和内容统一维护在 `data/site.js`，页面组件无需改动即可更新展示内容。
- **交互与动效**：使用 `animejs` 驱动卡片网格动效（`AnimatedCardGrid.jsx`），在文字实验室中通过 `InputCard.jsx` 与 `ResultCard.jsx` 完成输入与结果反馈。
- **静态构建支持**：通过 `next.config.mjs` 支持静态构建输出，便于直接托管到静态页面服务。

## 快速开始

```bash
npm install
npm run dev
```

启动后访问 `http://localhost:3000`。

构建生产/静态版本：

```bash
npm run build
```

## 目录结构

```text
zero-to-tech/
├── app/
│   ├── layout.jsx            # 全站外壳与全局样式引入
│   ├── page.jsx              # 首页路由 (/)
│   └── text-lab/page.jsx     # 文字实验室路由 (/text-lab)
├── components/
│   ├── Nav.jsx               # 顶部导航栏
│   ├── HomeView.jsx          # 首页视图
│   ├── TextLabView.jsx       # 文字实验室视图
│   ├── PageHeading.jsx       # 页面标题组件
│   ├── InputCard.jsx         # 输入交互卡片
│   ├── ResultCard.jsx        # 结果展示卡片
│   └── AnimatedCardGrid.jsx  # 动效卡片网格
├── css/                      # 变量、重置、布局、卡片与响应式样式
├── data/
│   └── site.js               # 站点内容数据配置
├── next.config.mjs
└── package.json
```
