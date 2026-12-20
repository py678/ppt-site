# ppt-site — Philips TV 概念首页

纯静态演示站点（Philips TV 英文首页 Demo），无构建步骤、无后端依赖，可直接部署到静态托管平台（Vercel / Netlify / GitHub Pages）。

- 入口页面：`index.html`
- 二级页面：`explore.html`、`support.html`、`info.html`、`gray-light-preview.html`
- 资源目录：`assets/`（图片与视频）

## 部署到 Vercel（推荐）

### 方式一：GitHub 仓库 + Vercel（推荐）

1. 在本目录初始化 Git 并推送到 GitHub：

   ```bash
   git init
   git add .
   git commit -m "Initial commit: ppt-site"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/ppt-site.git
   git push -u origin main
   ```

   > 也可以在 GitHub 网页上新建空仓库后，用网页界面上传本目录的文件，或使用 GitHub Desktop。

2. 打开 https://vercel.com ，用 GitHub 账户登录。
3. 点击 **Add New → Project**，选择刚推送的 `ppt-site` 仓库。
4. Framework Preset 选择 **Other**（或留空自动识别为静态站点），**Build Command 留空**，Output Directory 留空。
5. 点击 **Deploy**，等待约 1 分钟，即可获得类似 `https://ppt-site.vercel.app` 的地址。

### 方式二：免 Git — 直接拖拽打包上传

1. 把本目录压缩为 `ppt-site.zip`。
2. 打开 https://vercel.com/new ，登录后选择 **Deploy without Git → Drag & Drop**（或 CLI 方式）。
3. 把 zip 拖入上传框，Vercel 会自动解压并部署。

### 方式三：Vercel CLI

```bash
npm i -g vercel
vercel          # 首次登录后，在本目录执行即可部署
vercel --prod   # 部署到生产环境
```

## 后续更新

- 修改文件后 `git commit` + `git push` 到 `main` 分支，Vercel 会自动重新部署。
- 自定义域名：项目页面 → Settings → Domains 添加（如 `www.你的域名.com`）。

## 说明

- 该演示站点含 `noindex, nofollow` 元标签，仅建议用于客户展示，正式上线前请移除。
- 站点配置（国家/地区 SEO 标题、GA4 ID）位于 `site-config.js`，上线前请按需填写。