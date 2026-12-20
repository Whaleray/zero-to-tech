const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGithubActions ? '/zero-to-tech' : '',
  assetPrefix: isGithubActions ? '/zero-to-tech/' : '',
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubActions ? '/zero-to-tech' : '',
  },
};

export default nextConfig;
