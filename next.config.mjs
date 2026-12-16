/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML site to /out,
  // which can be hosted on any static host (Azure Static Web Apps, Netlify, GitHub Pages, SAP BTP, ...).
  output: 'export',
  // Separate build folder for `next dev`, so running `npm run build` while the dev server is up can't corrupt it.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // GitHub Pages serves the site from /<repo-name>; the deploy workflow sets this. Empty locally and on a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
