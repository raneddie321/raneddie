import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  // Old help pages from when Fizz was described as a browser.
  redirects: async () =>
    ['fizz-availability-and-requirements', 'fizz-tips', 'fizz-glossary', 'fizz-troubleshooting', 'fizz-search-from-the-start-page', 'fizz-fix-search-results-don-t-open', 'fizz-rewards', 'fizz-fix-rewards-progress-isn-t-updating', 'fizz-personal-start-page', 'fizz-fix-start-page-changes-disappear', 'fizz-sign-in-with-raneddie-id', 'fizz-fix-sign-in-page-keeps-loading'].map((s) => ({ source: `/docs/${s}`, destination: '/docs/fizz-overview', permanent: true })).concat({ source: '/docs/topics/fizz-browser', destination: '/docs/topics/fizz', permanent: true }),
  // Share-card images read the logo from /public at runtime.
  outputFileTracingIncludes: { '/**/opengraph-image': ['./public/images/raneddie-mark.png'] },
};
export default nextConfig;
