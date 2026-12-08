/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // site estático: continua no GitHub Pages
  trailingSlash: true,
  agentRules: false, // não injetar regras de agente no AGENTS.md
};

export default nextConfig;
