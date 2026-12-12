import { Helmet } from "react-helmet-async";

// Injected at build time by vite.config.js (see VITE_SITE_URL)
export const SITE = __SITE_URL__;
const NAME = "Kore Fitness Club";
const DEFAULT_IMAGE = { src: "/og-image.jpg", width: 1200, height: 630, alt: "Inside Kore Fitness Club, a female-only gym in Karachi" };

export default function Seo({ title, description, path = "/", image = DEFAULT_IMAGE, noindex = false, jsonLd }) {
  const fullTitle = title.includes(NAME) ? title : `${title} | ${NAME}`;
  const url = `${SITE}${path === "/" ? "/" : path}`;
  const img = `${SITE}${image.src}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={NAME} />
      <meta property="og:locale" content="en_PK" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
