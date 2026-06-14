/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.muapi.ai" },
      { protocol: "https", hostname: "api.muapi.ai" },
      { protocol: "https", hostname: "muapi.ai" }
    ]
  }
};

export default nextConfig;
