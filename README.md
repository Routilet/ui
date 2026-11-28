# Routilet UI

Routilet 生态的共享桌面界面样式。框架无关、构建时引入、离线可用。

**当前为 0.1 视觉原型，尚未接入生产应用或发布 npm。**

## 预览

在浏览器打开 `preview/index.html`；也可以执行 `npm run preview:build` 生成独立的 `dist/preview.html`，无需网络或额外资源。
应用示例包含 Companion 工作台、手册、提交弹窗、菜单和真实控件展示。运行、导入与提交均为模拟，无真实 OJ 操作。

## 组织

- `src/routilet.css`：使用 cascade layers 管理 tokens、base、controls、patterns、content；共享设计变量和实际组件样式。
- `preview/preview.css`：仅用于示例应用的页面布局及展示站布局。
- `preview/preview.js`：示例交互；不是正式应用的业务代码或共享运行库。
- `DESIGN.md`：当前设计约定。

先审阅 Companion 示例，再迁移 Companion、Routilet、Observer。禁止让公共样式依赖具体产品的业务逻辑；暂不发布或引入前端框架。

参考 [Kami](https://kami.tw93.fun/index-zh.html) 与 [Mole](https://mole.fit/zh/) 的设计思路，独立实现，不复制其代码或品牌资源。
