/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        hostname: "encrypted-tbn0.gstatic.com",
        pathname: "**",
      },
      {
        hostname: "assets-desopers.nyc3.digitaloceanspaces.com",
        pathname: "**",
      },
    ],
    // Allow inline SVG usage (optional)
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  crossOrigin: "anonymous",

  webpack(config) {
    // --- Remove existing rule that converts SVG into React component ---
    config.module.rules
      .filter((rule) => rule.test?.test?.('.svg'))
      .forEach((rule) => (rule.exclude = /\.svg$/i));

    // --- Add new rule: treat SVG as URL/StaticImport (works with next/image) ---
    config.module.rules.push({
      test: /\.svg$/i,
      type: 'asset/resource',
    });

    return config;
  },
};

export default nextConfig;
