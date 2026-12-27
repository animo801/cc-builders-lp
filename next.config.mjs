/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Temporary so the default landing page can change later without
      // browsers having cached the old one.
      { source: "/", destination: "/remodels", permanent: false },
      // Singular typo of the page address; people do land on it.
      { source: "/remodel", destination: "/remodels", permanent: true },
      // Old bid URLs from before there were separate project types.
      { source: "/bid/remodel", destination: "/bid/remodels", permanent: true },
      { source: "/bid/remodel/referrals", destination: "/bid/remodels", permanent: true },
      // The referrals page is gone; single-bathroom remodels are normal leads now.
      { source: "/bid/:project/referrals", destination: "/bid/:project", permanent: true },
    ];
  },
};

export default nextConfig;
