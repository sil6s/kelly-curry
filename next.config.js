/** @type {import('next').NextConfig} */
const nextConfig = {
  // These components used to sit in src/pages, which Next.js also served as
  // public routes, creating duplicate copies of the real pages. (/Contact is
  // left out: redirect sources ignore case, so it would loop on /contact.)
  async redirects() {
    return [
      // Short branded link to the SimplePractice Client Portal. Temporary, so
      // browsers do not hold on to it if the portal ever moves. Keep in step
      // with PORTAL_URL in src/data/practice.ts.
      {
        source: '/portal',
        destination: 'https://kbc-therapy.clientsecure.me',
        permanent: false,
      },
      { source: '/booking', destination: '/book', permanent: true },
      { source: '/blog', destination: '/resources', permanent: true },
      {
        source: '/insurance',
        destination: '/fees-insurance',
        permanent: true,
      },
      { source: '/Home', destination: '/', permanent: true },
      { source: '/AboutPage', destination: '/about', permanent: true },
      { source: '/ApproachPage', destination: '/approach', permanent: true },
      { source: '/ServicesPage', destination: '/services', permanent: true },
      { source: '/FeesPage', destination: '/fees-insurance', permanent: true },
      {
        source: '/PatientResourcesPage',
        destination: '/patient-resources',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
