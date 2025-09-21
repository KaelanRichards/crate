/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }]
  },
  experimental: {
    esmExternals: true
  },
  transpilePackages: ["@crate/core"]
};

export default nextConfig;
