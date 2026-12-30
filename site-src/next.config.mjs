// Deploys are built by Vercel's Git integration (project x15b3f, branch main).
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // 0x15b3f.github.io is a user site served from the domain root, so no basePath
  // is needed; every asset path is absolute from "/".
  reactStrictMode: true,
};

export default nextConfig;
