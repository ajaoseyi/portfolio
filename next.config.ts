import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // a stray package-lock.json higher up the tree would otherwise be picked as the workspace root
  outputFileTracingRoot: process.cwd(),
  images: { formats: ['image/avif', 'image/webp'] },
};

export default nextConfig;
