

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
       {
        protocol: 'https',
        hostname: 'wisdom.c0382f453b265dcc9bd9d7da2328a495.r2.cloudflarestorage.com',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true,
  },
  // output: 'export',
};
export default nextConfig;
