/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server rendering enabled so the /api routes (AI scanner) work when hosted on Vercel.
  // Re-add `output: 'export'` only if you need a fully static build for a Capacitor APK.
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;