import { Helmet } from "react-helmet-async";
import { useConfig } from "../../contexts/config";

const SITE_URL = "https://marianasantos.tech";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const HTML_LANG = { pt: "pt-BR", en: "en" };
const OG_LOCALE = { pt: "pt_BR", en: "en_US" };

export default function Seo({ title, description, path = "/", image }) {
  const { language } = useConfig();

  const url = `${SITE_URL}${path}`;
  const ogImage = image ?? DEFAULT_IMAGE;

  return (
    <Helmet>
      <html lang={HTML_LANG[language]} />
      <title>{title}</title>
      <meta name="description" content={description} />

      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="pt-BR" href={url} />
      <link rel="alternate" hrefLang="en" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={OG_LOCALE[language]} />
      <meta
        property="og:locale:alternate"
        content={language === "pt" ? OG_LOCALE.en : OG_LOCALE.pt}
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}

export { SITE_URL, DEFAULT_IMAGE };
