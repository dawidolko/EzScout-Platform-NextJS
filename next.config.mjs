/* Next.js settings.
   output: Static export: the site is fully rendered at build time and goes to GitHub Pages. There is no
   backend, so there is nothing to run on the server side.
   unoptimized: The next/image optimizer does not work with `output: 'export'`. */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
