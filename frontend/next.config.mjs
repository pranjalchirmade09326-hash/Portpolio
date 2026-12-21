/** @type {import('next').NextConfig} */
const defaultBackendUrl =
  process.env.NODE_ENV === 'production'
    ? 'https://portpolio-5c86.onrender.com'
    : 'http://127.0.0.1:8000';

const backendUrl = process.env.NEXT_PUBLIC_API_URL || defaultBackendUrl;

const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
