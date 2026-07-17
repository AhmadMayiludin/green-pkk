export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/_not-found", "/private/"],
    },
    sitemap: "https://green-pkk-setiajaya.vercel.app/sitemap.xml",
  };
}
