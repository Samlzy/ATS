# 部署到 GitHub Pages

本项目已配置为可部署到 **GitHub Pages**，实现公网访问。

## 一、在 GitHub 上准备仓库

1. 在 GitHub 新建一个仓库（例如 `agricultural-traceability`）。
2. 将本地项目推送到该仓库（若尚未初始化 git，先执行 `git init` 并添加远程）。

## 二、开启 GitHub Pages（使用 GitHub Actions）

1. 打开仓库 **Settings** → **Pages**。
2. 在 **Build and deployment** 下：
   - **Source** 选择 **GitHub Actions**。
3. 保存后无需其他配置，每次推送到 `main` 或 `master` 分支会自动触发部署。

## 三、访问地址

部署成功后，访问地址为：

- **https://\<你的用户名>.github.io/\<仓库名>/**  
  例如：`https://yourname.github.io/agricultural-traceability/`

注意：地址末尾的 `/` 不要省略，否则可能无法正确加载资源。

## 四、本地构建（可选）

若需在本地先验证静态导出：

```bash
# 不设 basePath，生成根路径站点（仅本地查看用）
npm run build

# 模拟 GitHub Pages 子路径（与线上一致）
GITHUB_PAGES_BASE_PATH=/你的仓库名 npm run build
```

构建产物在 `out` 目录，可本地用任意静态服务器打开 `out` 目录进行预览。

## 五、说明

- 站点为**纯静态**，数据来自内置 mock，无需后端或数据库。
- 工作流文件：`.github/workflows/deploy-gh-pages.yml`，会在每次推送到默认分支时构建并部署。
