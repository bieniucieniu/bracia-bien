/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
      {
        hostname: "placehold.co",
        protocol: "https",
        pathname: "/**",
      },
    ],
  },
}

module.exports = nextConfig
