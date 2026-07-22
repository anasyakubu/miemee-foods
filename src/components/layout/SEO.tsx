import { Helmet } from "react-helmet";
import { SITE } from "@/constants";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

/** Per-page document head: title, description and social sharing tags. */
export const SEO = ({ title, description, path = "/" }: SEOProps) => {
  const url = `${SITE.url}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};
