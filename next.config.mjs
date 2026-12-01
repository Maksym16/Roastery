/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      // Free stock photos (Unsplash licence) used for lifestyle imagery
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  }
};

export default nextConfig;
