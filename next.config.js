/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Recommended approach for Ant Design 5 + Next.js 14
    // Replaces the old transpilePackages approach and fixes RSC bundler issues
    optimizePackageImports: ['antd', '@ant-design/icons'],
  },
};

module.exports = nextConfig;
