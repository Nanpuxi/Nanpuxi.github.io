<div align="center">

# 张三 · 个人主页

### 一个纯静态的个人主页，展示简介、作品和联系方式

[![在线预览](https://img.shields.io/badge/🌐_在线预览-https://example.com-00C7B7?style=for-the-badge)](https://example.com)
[![纯静态](https://img.shields.io/badge/纯静态-HTML%20%2B%20CSS%20%2B%20JS-4FC08D?style=for-the-badge)](https://github.com/yourname/personal-site)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=2800&pause=900&center=true&vCenter=true&width=520&lines=Hello%2C+World.;+I+build+things+for+the+web.;+Welcome+to+my+homepage." alt="Typing SVG" />

</div>

> “喵喵喵。  
> 你可以给我发邮件呀。nanpuxi@qq.com
> 勇闯无人区。
> 勇闯有人区。
> 本次列车终点站为：浔峰岗。
> The destination of this train is Xunfenggang.
> 打广告可以找我，我可以把你弄到这。
> 欢迎来到我的网站。”

---

## 🧭 快速导航

<details open>
<summary>展开目录</summary>

- [✨ 这是什么](#-这是什么)
- [🎨 页面长什么样](#-页面长什么样)
- [🛠 技术栈](#-技术栈)
- [🚀 本地预览](#-本地预览)
- [🧩 页面结构](#-页面结构)
- [✏️ 怎么改内容](#️-怎么改内容)
- [📦 部署](#-部署)
- [🗓 更新日志](#-更新日志)
- [📄 License](#-license)

</details>

---

## ✨ 这是什么

一个**纯静态个人主页**，用来放：

- 👋 我是谁
- 🧰 我会什么
- 🚀 我做过什么
- 📮 怎么联系我

没有框架，没有依赖，没有 `npm install`。  
打开 `index.html` 就能看，推到 GitHub Pages 就能上线。

---

## 🎨 页面长什么样

<div align="center">

| 桌面端 | 移动端 |
| :---: | :---: |
| ![桌面端截图](./docs/desktop.png) | ![移动端截图](./docs/mobile.png) |

</div>

<details>
<summary>🖼 更多截图 / 彩蛋</summary>

- 深色模式：`docs/dark.png`
- 项目列表：`docs/projects.png`
- 404 页面：`docs/404.png`

</details>

---

## 🛠 技术栈

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

</div>

- 无构建工具
- 无后端依赖
- 无第三方框架
- 图片和字体尽量本地化

---

## 🚀 本地预览

### 方式一：直接打开

双击 `index.html`。

### 方式二：起个静态服务器

```bash
python3 -m http.server 8080
```

然后访问：

```text
http://localhost:8080
```

> 用本地服务器可以避免部分浏览器对 `file://` 的限制。

---

## 🧩 页面结构

```mermaid
flowchart LR
    A[index.html] --> B[首屏 Hero]
    A --> C[关于我]
    A --> D[技能]
    A --> E[项目作品]
    A --> F[联系方式]
    B --> G[assets/img]
    C --> G
    E --> G
    A --> H[assets/css/style.css]
    A --> I[assets/js/main.js]
```

目录树：

```text
.
├── index.html
├── 404.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── img/
├── docs/
│   ├── desktop.png
│   └── mobile.png
├── LICENSE
└── README.md
```

---

## ✏️ 怎么改内容

| 想改什么 | 改哪里 |
| --- | --- |
| 名字、简介、社交链接 | `index.html` |
| 颜色、字体、间距 | `assets/css/style.css` |
| 打字机、滚动、主题切换 | `assets/js/main.js` |
| 头像、项目截图 | `assets/img/` |
| 页面标题和 SEO | `index.html` 的 `<head>` |

<details>
<summary>💡 小提示</summary>

- 改完记得强制刷新：`Ctrl/Cmd + Shift + R`
- 图片建议压缩后再放，首屏图控制在 300KB 内
- 外链字体和图标服务挂了会影响观感，能本地化就本地化

</details>

---

## 📦 部署

### GitHub Pages

1. 推送到 GitHub
2. 仓库 `Settings` → `Pages`
3. Source 选 `Deploy from a branch`
4. 分支选 `main`，目录选 `/root`
5. 保存，等待生成地址

### Netlify

- Build command：留空
- Publish directory：`.`

### Vercel

- Framework Preset：`Other`
- Build Command：留空
- Output Directory：`.`

---

## 🗓 更新日志

<details>
<summary>点开看历史</summary>

- `2026-12-26` 初版上线
- `2026-12-20` 加上深色模式
- `2026-12-15` 完成首屏和项目列表

</details>

---

## 📄 License

代码部分采用 [MIT](./LICENSE) 协议。  
个人内容、图片和文字版权归作者所有，未经许可请勿转载。

---

<div align="center">

**Made with ❤️ and too much CSS**

[![回到顶部](https://img.shields.io/badge/⬆_回到顶部-000000?style=for-the-badge)](#张三--个人主页)

<sub>彩蛋：如果你在源码里看到这行字，说明你和我一样无聊。</sub>

</div>