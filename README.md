# 南浦Xi 主页

Vue 3 + Vite 实现的个人主页。

## 开发

```powershell
npm install
npm run dev
```

## 构建

```powershell
npm run build
npm run preview
```

构建产物位于 `dist/`。主站页面和子站入口均由 Vue Router 管理。

## 部署到 GitHub Pages

`.github/workflows/deploy.yml` 会在推送到 `main` / `master` 或手动触发时构建并发布 `dist/`；Pull Request 仅运行构建验证。

网站页面每分钟检查一次部署版本；检测到更新后会显示提示，并在 5 秒后自动刷新，也可以立即刷新。主站和 `public/legacy` 下的独立页面均会启用此功能。

首次部署前，在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 设为 **GitHub Actions**。如果仓库使用不同的默认分支，请把对应分支加入工作流触发列表。
