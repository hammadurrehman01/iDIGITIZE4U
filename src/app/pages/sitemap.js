import { BASE_URL } from "@/lib/environments";

export default async function sitemap() {
  const routes = [
    "",
    "/3d-puff-embroidery",
    "/about-us",
    "/applique-digitizing",
    "/cap-digitizing",
    "/chenille-embroidery-digitizing",
    "/complete-registration",
    "/contact-us",
    "/embroidery-digitizing",
    "/embroidery-patches",
    "/faq",
    "/gallery",
    "/logo-digitizing",
    "/pricing",
    "/privacy-policy",
    "/refund-policy",
    "/size-guideline",
    "/tshirt-digitizing-service",
    "/terms-and-conditions",
    "/testimonials",
    "/vector-tracing",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  return routes;
}
