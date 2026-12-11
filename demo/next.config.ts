import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // The demo lives inside the library's npm workspace.
  turbopack: { root: path.join(__dirname, "..") },
  outputFileTracingRoot: path.join(__dirname, ".."),
};

export default nextConfig;
