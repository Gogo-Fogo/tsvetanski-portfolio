import type { NextConfig } from "next";
import { projects } from "./src/content/projects";

// Pages are static, so Next's inline scripts can't carry a per-request nonce. The policy instead
// limits where code, frames, forms and connections may come from. Add new embeds here.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com https://live.staticflickr.com",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    // A copied page can't load these files straight from this site.
    { source: "/:folder(images|models)/:path*", headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-site" }] },
  ],
  redirects: async () => [
    {
      source: "/projects/gogos-ports",
      destination: projects["gogos-ports"].href,
      permanent: true,
    },
    {
      source: "/resume",
      destination: "/resume.pdf",
      permanent: true,
    },
    // An old copy of the resume; keep one current file.
    {
      source: "/images/Georgi-Tsvetanski-CV-2025.pdf",
      destination: "/resume.pdf",
      permanent: true,
    },
    {
      source: "/projects/v4n-gogo-figurine-lab",
      destination: "/projects/figuresmith",
      permanent: true,
    },
    // The project list moved from /career to /projects (2026-10). Old category filters map
    // onto the new category names; the search query (?q=) passes through untouched.
    {
      source: "/career",
      has: [{ type: "query", key: "filter", value: "games" }],
      destination: "/projects?category=gameplay",
      permanent: true,
    },
    {
      source: "/career",
      has: [{ type: "query", key: "filter", value: "(?<f>xr|tools)" }],
      destination: "/projects?category=:f",
      permanent: true,
    },
    { source: "/career", destination: "/projects", permanent: true },
    // Case-study slugs renamed to match their titles (2026-10).
    { source: "/projects/repo-x", destination: "/projects/guilty-as-arrr", permanent: true },
    { source: "/projects/vr-microgames", destination: "/projects/shift-culture-vr", permanent: true },
    { source: "/projects/vr-interaction-lab", destination: "/projects/vr-drift-simulator", permanent: true },
    // Breda was a duplicate of the Trash Been case study.
    { source: "/projects/breda", destination: "/projects/trash-been", permanent: true },
  ],
  outputFileTracingIncludes: {
    "/media/*": ["./showcase-media/*"],
  },
  images: {
    // The public optimizer must never cache a second, unguarded copy of /media assets.
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/_next/static/media/**" }],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
