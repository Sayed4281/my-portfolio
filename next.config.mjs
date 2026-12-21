/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/experience',
        destination: '/about#experience',
        permanent: true,
      },
      {
        source: '/skills',
        destination: '/about#technologies',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/what-i-do',
        destination: '/about',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
