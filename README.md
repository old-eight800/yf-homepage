# 上海翊飞包装科技有限公司 · 企业官网

单页宣传官网，基于 Vite + React，可直接部署到 Cloudflare Pages。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

产物目录：`dist/`

## 部署到 GitHub Pages

仓库地址对应站点：`https://old-eight800.github.io/yf-homepage/`

1. 仓库 Settings → Pages → Source 选 **GitHub Actions**
2. 推送到 `master`/`main` 后，工作流会自动构建并发布
3. 构建时会设置 `base: /yf-homepage/`，保证资源路径正确

本地预览 GitHub Pages 路径效果：

```bash
GITHUB_PAGES=true npm run build && npm run preview
```

## 部署到 Cloudflare Pages

1. 将本仓库连接到 [Cloudflare Pages](https://dash.cloudflare.com/)
2. 构建设置：
   - Framework preset: `Vite`（项目已使用 Vite 6+）
   - Build command: `npm run build`（不要设置 `GITHUB_PAGES`，默认 `base: /`）
   - Build output directory: `dist`
3. 部署完成后绑定自定义域名即可

若 Cloudflare 提示 Vite 版本过低，确认 `package.json` 中 `vite` 为 `^6.0.0` 及以上后重新部署。

也可在本地安装 Wrangler 后执行：

```bash
npx wrangler pages deploy dist --project-name=yifei-packaging
```

## 内容修改

公司文案、图册、联系方式集中在 `src/data.ts`，按需替换图片与电话邮箱即可。
