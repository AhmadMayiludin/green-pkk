export default function sitemap() {
  const baseUrl = "https://green-pkk-setiajaya.vercel.app";
  
  const routes = [
    "",
    "/tentang",
    "/pengelola",
    "/panduan",
    "/kegiatan",
    "/nilai-produk",
    "/galeri"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
