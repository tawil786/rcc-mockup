/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "rachelcarsoncouncil.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
