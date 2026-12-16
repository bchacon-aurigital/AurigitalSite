const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const CompressionPlugin = require('compression-webpack-plugin');
const BrotliPlugin = require('brotli-webpack-plugin');

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,

  // Keystatic y la papelera usan archivos *.dev.js(x): solo existen con
  // `npm run dev`. El export estático de producción no admite esas rutas.
  pageExtensions: [
    ...(process.env.NODE_ENV === 'production' ? [] : ['dev.js', 'dev.jsx']),
    'js', 'jsx', 'ts', 'tsx',
  ],

  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  // URLs canónicas sin barra final (coincide con el output `<ruta>.html` y con
  // los canonical de app/lib/seo.js). No cambiar sin ajustar el .htaccess.
  trailingSlash: false,
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.plugins.push(
        new CompressionPlugin({
          filename: '[path][base].gz',
          algorithm: 'gzip',
          test: /\.(js|css|html|svg)$/,
          threshold: 10240, 
          minRatio: 0.8,
          deleteOriginalAssets: false,
        }),
        new BrotliPlugin({
          asset: '[path].br[query]',
          test: /\.(js|css|html|svg)$/,
          threshold: 10240,
          minRatio: 0.8,
          deleteOriginalAssets: false,
        })
      );
    }
    return config;
  },
};

module.exports = withBundleAnalyzer(nextConfig);
