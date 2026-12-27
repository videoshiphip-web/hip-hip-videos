import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old city pages now open their country page. Hyderabad keeps its own.
      {
        source:
          "/locations/:country(usa|uae|uk|saudi-arabia|india)/:city((?!hyderabad$)[^/]+)",
        destination: "/locations/:country",
        permanent: true,
      },
      // Countries without a page open the main Locations page.
      {
        source:
          "/locations/:country(canada|australia|singapore|germany|france|netherlands|new-zealand|south-africa|qatar|kuwait|oman|bahrain)/:city*",
        destination: "/locations",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
