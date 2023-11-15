/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.html$/,
      loader: 'raw-loader',
    });
    return config;
  },
}

module.exports = nextConfig
