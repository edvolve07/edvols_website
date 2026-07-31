import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  serverExternalPackages: ["mongoose", "nodemailer", "razorpay", "stripe"],
};

export default nextConfig;
