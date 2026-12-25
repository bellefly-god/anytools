import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 构建机并发过高会触发本地沙箱的 IPC 连接上限；2 个 worker 对 175 个静态页足够
  experimental: {
    cpus: 2,
    workerThreads: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
