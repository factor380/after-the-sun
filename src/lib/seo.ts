import type { Metadata } from "next";
import { regionForSpot } from "@/lib/regions";
import {
  normalizeAccessibility,
  normalizeParking,
  spotAmenityFeatures,
} from "@/lib/spot-amenities";
import { spotPublicPath } from "@/lib/spot-slug";
import type { SpotSummary } from "@/types/spot";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

export { absoluteUrl, getSiteUrl };

export const SITE_NAME = "After the Sun";
export const SITE_TAGLINE = "נקודות שקיעה בישראל";
/**
 * Home `<title>`, og:title, and twitter:title.
 * Hebrew leads so an RTL mobile result keeps the phrase instead of a
 * truncated Latin fragment such as "the Sun". Child routes still use the
 * layout template `%s | After the Sun`.
 */
export const HOME_TITLE = `${SITE_TAGLINE} | ${SITE_NAME}`;
/**
 * `/about` title segment. Stable on purpose: a live spot count in the title
 * goes stale in Google sitelinks. The layout template appends the brand.
 * The goal and the current count stay in the description and the page body.
 */
export const ABOUT_PAGE_TITLE = "אודות – מפה קהילתית של נקודות שקיעה בישראל";
export const SITE_DESCRIPTION =
  "מפה קהילתית של נקודות שקיעה בישראל. גלו תצפיות, חופים ומקומות מומלצים לראות בהם שקיעה, ושתפו את הנקודה שלכם.";

/** Generated card at `src/app/opengraph-image.tsx`, served as `/opengraph-image`. */
export const DEFAULT_OG_PATH = "/opengraph-image";
export const DEFAULT_OG_SIZE = { width: 1200, height: 630 } as const;
export const DEFAULT_OG_ALT = `${SITE_NAME} - sunset spots in Israel`;
export const DEFAULT_OG_TYPE = "image/png";

export type ShareImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  type?: string;
};

export function truncateMeta(text: string, max = 160): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  if (collapsed.length <= max) return collapsed;
  return `${collapsed.slice(0, max - 1).trimEnd()}…`;
}

export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const noIndexRobots: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};

export const indexRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export function spotPageTitle(name: string, region: string | null): string {
  return region ? `${name} — שקיעה ב${region}` : name;
}

/**
 * Search title for a guide or region page. `seoTitle` is metadata only;
 * the visible H1 keeps `title`.
 */
export function guideSearchTitle(guide: {
  title: string;
  seoTitle?: string;
}): string {
  const seoTitle = guide.seoTitle?.trim();
  return seoTitle ? seoTitle : guide.title;
}

/**
 * After the prefix ב, a fallback name that starts with the definite article
 * ה drops that article: "הדרום והשפלה" becomes "דרום והשפלה".
 * Stored spot labels are left as written.
 */
export function snippetRegionAfterBet(regionName: string): string {
  return regionName.startsWith("ה") ? regionName.slice(1) : regionName;
}

/**
 * Region text for a spot snippet. A stored label is used as written.
 * An empty label falls back to the coordinate region name, with a leading
 * definite article removed so the ב prefix stays grammatical.
 */
export function spotSearchRegionLabel(spot: {
  region: string | null;
  lat: number;
  lng: number;
}): string | null {
  const stored = spot.region?.replace(/\s+/g, " ").trim() ?? "";
  if (stored) return stored;
  const fallback = regionForSpot({ region: null, lat: spot.lat, lng: spot.lng })?.name;
  return fallback ? snippetRegionAfterBet(fallback) : null;
}

/** Absolute URL of the home page Open Graph card. */
export function defaultOgImage(): ShareImage {
  return {
    url: absoluteUrl(DEFAULT_OG_PATH),
    alt: DEFAULT_OG_ALT,
    width: DEFAULT_OG_SIZE.width,
    height: DEFAULT_OG_SIZE.height,
    type: DEFAULT_OG_TYPE,
  };
}

/**
 * Open Graph and Twitter tags for one route.
 *
 * A page-level `openGraph` or `twitter` object replaces the layout's tags.
 * `title` is the unbranded segment used for `<title>`: og:title and
 * twitter:title do not use the layout template, so the brand is added here.
 * `path` is a site path. The URL is absolute and never localhost.
 * The default card is set here because these pages have no image file, and a
 * bare `openGraph` block would drop the root card.
 */
export function pageSocialMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const brandedTitle = `${input.title} | ${SITE_NAME}`;
  const image = defaultOgImage();
  return {
    openGraph: {
      title: brandedTitle,
      description: input.description,
      url: absoluteUrl(input.path),
      siteName: SITE_NAME,
      locale: "he_IL",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description: input.description,
      images: [image],
    },
  };
}

function isLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

/** Public https URL safe to put in meta tags and JSON-LD. */
function publicHttpsUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed.toLowerCase().startsWith("https://")) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (!url.hostname || isLocalHostname(url.hostname)) return null;
    return trimmed;
  } catch {
    return null;
  }
}

/** Cover photo, then community photos, https only, de-duplicated, capped at 8. */
function spotHttpsImageUrls(spot: {
  photoUrl: string | null;
  photos?: { url: string }[];
}): string[] {
  const seen = new Set<string>();
  const urls: string[] = [];
  const candidates = [
    spot.photoUrl,
    ...(spot.photos ?? []).map((photo) => photo.url),
  ];

  for (const candidate of candidates) {
    const url = publicHttpsUrl(candidate);
    if (!url || seen.has(url)) continue;
    seen.add(url);
    urls.push(url);
    if (urls.length === 8) break;
  }

  return urls;
}

/**
 * Image used for og:image and twitter:image.
 * A real photo wins; otherwise the site default card.
 */
export function spotCoverImage(spot: {
  name: string;
  photoUrl: string | null;
  photos?: { url: string }[];
}): ShareImage {
  const [cover] = spotHttpsImageUrls(spot);
  if (cover) return { url: cover, alt: spot.name };
  return defaultOgImage();
}

const SPOT_DESCRIPTION_MAX = 155;
const SPOT_DESCRIPTION_SENTENCE_MIN = 80;

function collapseMeta(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function endSentence(text: string): string {
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

function parkingSnippet(parking: string | null | undefined): string | null {
  const value = normalizeParking(parking);
  if (value === "paid") return "יש חניה בתשלום";
  if (value === "yes") return "יש חניה";
  return null;
}

function accessibilitySnippet(
  accessibility: string | null | undefined,
): string | null {
  const value = normalizeAccessibility(accessibility);
  if (value === "partial") return "נגיש חלקית לכיסא גלגלים";
  if (value === "yes") return "נגיש לכיסא גלגלים";
  return null;
}

/**
 * Cap a search snippet at `max` characters.
 * Prefer the last sentence end that still leaves 80 characters; otherwise
 * cut on a word boundary and add an ellipsis. Never split a word.
 */
export function capSpotSearchDescription(
  text: string,
  max = SPOT_DESCRIPTION_MAX,
): string {
  const collapsed = collapseMeta(text);
  if (collapsed.length <= max) return collapsed;

  const window = collapsed.slice(0, max);
  let lastSentenceEnd = -1;
  for (let index = 0; index < window.length; index += 1) {
    const char = window[index];
    if (char === "." || char === "!" || char === "?" || char === "…") {
      const end = index + 1;
      if (end >= SPOT_DESCRIPTION_SENTENCE_MIN) lastSentenceEnd = end;
    }
  }
  if (lastSentenceEnd >= SPOT_DESCRIPTION_SENTENCE_MIN) {
    return collapsed.slice(0, lastSentenceEnd).trimEnd();
  }

  const budget = collapsed.slice(0, Math.max(0, max - 1));
  const lastSpace = budget.lastIndexOf(" ");
  const cut = (lastSpace > 0 ? budget.slice(0, lastSpace) : budget).trimEnd();
  return `${cut}…`;
}

export function spotPageDescription(spot: {
  name: string;
  description: string;
  region: string | null;
  lat: number;
  lng: number;
  parking?: string | null;
  accessibility?: string | null;
}): string {
  const name = collapseMeta(spot.name);
  const regionLabel = spotSearchRegionLabel(spot);
  const place = regionLabel
    ? `נקודת שקיעה ב${regionLabel}`
    : "נקודת שקיעה בישראל";
  const parts = [`${name}: ${place}.`];

  const parking = parkingSnippet(spot.parking);
  if (parking) parts.push(`${parking}.`);

  const accessibility = accessibilitySnippet(spot.accessibility);
  if (accessibility) parts.push(`${accessibility}.`);

  const contributor = collapseMeta(spot.description);
  if (contributor) parts.push(endSentence(contributor));

  return capSpotSearchDescription(parts.join(" "));
}

export function aboutPageJsonLd(input: { title: string; description: string }) {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: input.title,
        description: input.description,
        url,
        inLanguage: "he-IL",
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: getSiteUrl(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: input.title,
            item: url,
          },
        ],
      },
    ],
  };
}

export function regionPageJsonLd(input: {
  title: string;
  description: string;
  path: string;
  /** Null when the spot query failed, so the page does not claim an empty list. */
  spots: SpotSummary[] | null;
}) {
  const url = absoluteUrl(input.path);
  const graph: Record<string, unknown>[] = [];

  if (input.spots !== null) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#spots`,
      name: input.title,
      description: input.description,
      url,
      inLanguage: "he-IL",
      numberOfItems: input.spots.length,
      itemListElement: input.spots.map((spot, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(spotPublicPath(spot.slug)),
        name: spot.name,
      })),
    });
  }

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: getSiteUrl(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: input.title,
        item: url,
      },
    ],
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Collection page that lists each region landing page. */
export function regionsIndexJsonLd(input: {
  title: string;
  description: string;
  regions: readonly { name: string; path: string }[];
}) {
  const url = absoluteUrl("/regions");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        name: input.title,
        description: input.description,
        url,
        inLanguage: "he-IL",
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
        mainEntity: { "@id": `${url}#regions` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#regions`,
        name: input.title,
        description: input.description,
        url,
        inLanguage: "he-IL",
        numberOfItems: input.regions.length,
        itemListElement: input.regions.map((region, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(region.path),
          name: region.name,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: getSiteUrl(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: input.title,
            item: url,
          },
        ],
      },
    ],
  };
}

export function websiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    // `name` is the brand Google can show beside the URL. `alternateName` is
    // the Hebrew phrase that leads HOME_TITLE, so the title link and the
    // site name stay distinct.
    name: SITE_NAME,
    alternateName: SITE_TAGLINE,
    url,
    description: SITE_DESCRIPTION,
    inLanguage: "he-IL",
  };
}

export function spotsItemListJsonLd(spots: SpotSummary[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: SITE_TAGLINE,
    numberOfItems: spots.length,
    itemListElement: spots.map((spot, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(spotPublicPath(spot.slug)),
      name: spot.name,
    })),
  };
}

export function guideArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  regionName: string;
  regionPath: string;
  places: readonly { name: string; path: string; image?: string | null }[];
  faqs: readonly { question: string; answer: string }[];
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: input.title,
        description: input.description,
        image: {
          "@type": "ImageObject",
          url: absoluteUrl(`${input.path}/opengraph-image`),
          width: DEFAULT_OG_SIZE.width,
          height: DEFAULT_OG_SIZE.height,
        },
        inLanguage: "he-IL",
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        author: {
          "@type": "Organization",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: "he-IL",
        mainEntity: input.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${url}#places`,
        name: input.title,
        numberOfItems: input.places.length,
        itemListElement: input.places.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(place.path),
          item: {
            "@type": "Place",
            name: place.name,
            url: absoluteUrl(place.path),
            ...(place.image ? { image: place.image } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: getSiteUrl(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: input.regionName,
            item: absoluteUrl(input.regionPath),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: input.title,
            item: url,
          },
        ],
      },
    ],
  };
}

export function spotJsonLd(spot: {
  id: string;
  slug: string;
  name: string;
  description: string;
  region: string | null;
  lat: number;
  lng: number;
  photoUrl: string | null;
  photos?: { url: string }[];
  parking?: string | null;
  parkingNote?: string | null;
  accessibility?: string | null;
  accessibilityNote?: string | null;
}) {
  const url = absoluteUrl(spotPublicPath(spot.slug));
  const photos = spotHttpsImageUrls(spot);
  const image = photos.length > 0 ? photos : [defaultOgImage().url];
  const amenityFeature = spotAmenityFeatures(spot);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristAttraction",
        "@id": `${url}#place`,
        name: spot.name,
        description: spot.description,
        url,
        inLanguage: "he-IL",
        // Visiting the spot is free. Paid parking is an amenityFeature, not a fee.
        isAccessibleForFree: true,
        ...(amenityFeature.length > 0 ? { amenityFeature } : {}),
        touristType: "Sunset viewing",
        image,
        geo: {
          "@type": "GeoCoordinates",
          latitude: spot.lat,
          longitude: spot.lng,
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "IL",
          ...(spot.region ? { addressRegion: spot.region } : {}),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: getSiteUrl(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: spot.name,
            item: url,
          },
        ],
      },
    ],
  };
}

/** Separate FAQPage document. Render it only when `items` is not empty. */
export function spotFaqJsonLd(
  name: string,
  items: readonly { question: string; answer: string }[],
  pageUrl?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl ? { "@id": `${pageUrl}#faq`, url: pageUrl } : {}),
    name,
    inLanguage: "he-IL",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
