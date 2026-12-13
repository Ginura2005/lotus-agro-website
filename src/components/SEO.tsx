import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Lotus Agro';
const SITE_URL = 'https://biotrend.co';
const DEFAULT_IMAGE = 'https://biotrend.co/Bio%20Trend%20logo.png';
const OG_LOCALE = 'en_US';
const TWITTER_HANDLE = '@LotusAgroBT';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  /** Page URL path (e.g. "/about") — will be prefixed with SITE_URL */
  path?: string;
  /** Full canonical URL override */
  url?: string;
  image?: string;
  /** open graph type: "website" | "article" | "product" */
  type?: string;
  /** One or more JSON-LD structured data objects */
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  /** Article publish date ISO string */
  publishedTime?: string;
  /** Article modified date ISO string */
  modifiedTime?: string;
  noindex?: boolean;
  children?: React.ReactNode;
}

export default function SEO({
  title,
  description,
  keywords,
  path,
  url,
  image = DEFAULT_IMAGE,
  type = 'website',
  structuredData,
  publishedTime,
  modifiedTime,
  noindex = false,
  children,
}: SEOProps) {
  const canonical = url ?? (path ? `${SITE_URL}${path}` : SITE_URL);
  const fullTitle = title.includes('Lotus Agro') || title.includes('Bio Trend')
    ? title
    : `${title} | Lotus Agro`;

  // Normalise structured data into array
  const schemas: Record<string, unknown>[] = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [];

  return (
    <Helmet>
      {/* ── Primary ──────────────────────────────────────────── */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />
      {noindex
        ? <meta name="robots" content="noindex, nofollow" />
        : <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      }

      {/* ── Open Graph ───────────────────────────────────────── */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={OG_LOCALE} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} — ${description.slice(0, 80)}`} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      {/* ── Twitter Card ─────────────────────────────────────── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:creator" content={TWITTER_HANDLE} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* ── hreflang ─────────────────────────────────────────── */}
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      {/* ── JSON-LD Structured Data ───────────────────────────── */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}

      {children}
    </Helmet>
  );
}
