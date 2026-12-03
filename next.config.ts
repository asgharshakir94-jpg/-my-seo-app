import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ✅ Force trailing slashes sitewide
  trailingSlash: true,

  typescript: {
    // Dangerously allow production builds to successfully complete even if
    // your project has TypeScript errors.
    ignoreBuildErrors: true,
  },

  async redirects() {
    return [
      {
        source: '/blog/local-seo-for-plumbers',
        destination: '/blog/local-seo-for-plumbers-the-2026-blueprint-to-dominate-google-maps/',
        permanent: true,
      },
      {
        source: '/tools/roof-inspection-calculator',
        destination: '/tools/roofing-calculator/',
        permanent: true,
      },
      {
        source: '/blog/how-to-spot-roofstorm-damage',
        destination: '/blog/how-to-spot-roof-storm-damage/',
        permanent: true,
      },
      {
        source: '/blog/roof-maintenance-checklist-for-homeowners',
        destination: '/blog/roof-maintenance-check-list-for-homeowners/',
        permanent: true,
      },
      {
        source: '/blog/roofing-inspection-cost',
        destination: '/blog/roof-inspection-cost/',
        permanent: true,
      },
      {
        source: '/blog/roofing-company-near-me',
        destination: '/blog/roofing-contractor-near-me/',
        permanent: true,
      },
      {
        source: '/blog/roofing-near-me',
        destination: '/blog/roofing-contractor-near-me/',
        permanent: true,
      },
      {
        source: '/blog/roofing-contractors-near-me',
        destination: '/blog/roofing-contractor-near-me/',
        permanent: true,
      },
      {
        source: '/blog/commercial-roofing-contractors',
        destination: '/blog/commercial-roofing-company/',
        permanent: true,
      },
      {
        source: '/how-to-clear-a-main-sewer-line-clog',
        destination: '/blog/how-to-clear-a-main-sewer-line-clog/',
        statusCode: 301,
      },
      {
        source: '/seo-for-plumbers-in-ohio',
        destination: '/blog/seo-for-plumbers-in-ohio/',
        permanent: true,
      },
      {
        source: '/roofing-contractor-near-me',
        destination: '/blog/roofing-contractor-near-me/',
        permanent: true,
      },
      {
        source: '/how-to-fix-404-errors',
        destination: '/blog/how-to-fix-404-errors/',
        permanent: true,
      },
      {
        source: '/exclusive-vs-shared-roofing-leads-what-vendors-dont-tell-you',
        destination: '/blog/exclusive-vs-shared-roofing-leads-what-vendors-dont-tell-you/',
        permanent: true,
      },
      {
        source: '/why-homeowners-cant-find-your-general-contracting-business-online',
        destination: '/blog/why-homeowners-cant-find-your-general-contracting-business-online/',
        permanent: true,
      },
      {
        source: '/hvac-supply-near-me',
        destination: '/blog/hvac-supply-near-me/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;