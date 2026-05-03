import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    'bc3d1bb350fda1b1-157-119-204-149.serveousercontent.com',
    'e52d0ba40f287afd-157-119-204-149.serveousercontent.com',
    '3b8684692cf219dc-157-119-204-149.serveousercontent.com',
    '*.serveousercontent.com',
    '*.trycloudflare.com',
  ],
  output: 'standalone',
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://election-guide-ai-backend-bmb4e3v2mq-uc.a.run.app/api/:path*',
      },
    ];
  },
};

export default nextConfig;
