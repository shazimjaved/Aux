
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone', // Required for Firebase App Hosting backend support
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            async_hooks: false,
            dns: false,
            net: false,
            tls: false,
            http2: false,
            dgram: false,
            fs: false,
            child_process: false,
            module: false,
            http: false,
            https: false,
            buffer: false,
            'node:async_hooks': false,
            'node:dns': false,
            'node:net': false,
            'node:tls': false,
            'node:http2': false,
            'node:dgram': false,
            'node:fs': false,
            'node:child_process': false,
            'node:module': false,
            'node:http': false,
            'node:https': false,
            'node:buffer': false,
        };
    }

    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'demo.radiolize.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's123.radiolize.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'soundklix.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.lindoai.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'muso.ai',
        port: '',
        pathname: '/**',
      }
    ],
  },
  experimental: {},
  env: {
    MUSO_AI_API_KEY: process.env.MUSO_AI_API_KEY,
  },
};

export default nextConfig;
