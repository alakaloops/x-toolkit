/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // agents.alaka.me/ shows the AI Agents course page
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: "agents.alaka.me" }], destination: "/agents" },
      ],
    };
  },
};
export default nextConfig;
