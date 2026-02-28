import nextra from 'nextra'
import type { NextConfig } from "next";

const withNextra = nextra({
  contentDirBasePath: "/src/content",
  readingTime: true,
  search: {
    codeblocks: false,
  },
});
const nextConfig: NextConfig = {
  cleanDistDir: true,
  turbopack: {
    resolveAlias: {
      "next-mdx-import-source-file": "./src/mdx-components.tsx",
    },
  },
};

export default withNextra(nextConfig);
