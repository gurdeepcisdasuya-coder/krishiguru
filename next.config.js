/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Static export — ready for Capacitor APK wrapping
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;