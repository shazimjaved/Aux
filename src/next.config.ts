
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { isServer }) => {
    // This is the correct configuration to ignore server-side modules on the client
    if (!isServer) {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            'async_hooks': false,
            'dgram': false,
            'fs': false,
            'net': false,
            'tls': false,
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
  experimental: {
    instrumentationHook: false, // disable Next.js OpenTelemetry hook
  },
  env: {
    MUSO_AI_API_KEY: process.env.MUSO_AI_API_KEY,
  },
};

export default nextConfig;

