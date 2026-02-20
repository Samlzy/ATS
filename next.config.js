/** @type {import('next').NextConfig} */
// 部署到 GitHub Pages 时设置环境变量，例如：GITHUB_PAGES_BASE_PATH=/你的仓库名
const basePath = process.env.GITHUB_PAGES_BASE_PATH || ""
const nextConfig = {
  output: "export",
  assetPrefix: basePath ? `${basePath}/` : undefined,
  basePath: basePath || undefined,
  reactStrictMode: true,
  images: {
    unoptimized: true, // 静态导出需要
    domains: ['localhost'],
  },
  productionBrowserSourceMaps: false,
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
