/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // For Docker

  // Disable telemetry
  reactStrictMode: true,

  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
