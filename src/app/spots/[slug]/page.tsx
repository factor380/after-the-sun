import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import SpotLocationMapClient from "@/components/map/SpotLocationMapClient";
import RedSunsetChance from "@/components/spots/RedSunsetChance";
import SpotSunsetToday from "@/components/spots/SpotSunsetToday";
import ShareSpotButton from "@/components/spots/ShareSpotButton";
import SpotContributorTools from "@/components/spots/SpotContributorTools";
import {
  SpotAmenityIcons,
  SpotAmenityNotes,
} from "@/components/spots/SpotAmenities";
import SpotGallery, {
  type GalleryPhoto,
} from "@/components/spots/SpotGallery";
import JsonLd from "@/components/seo/JsonLd";
import { T } from "@/components/T";
import { dictionary } from "@/lib/i18n/dictionaries";
import { sunsetTime } from "@/lib/geo/sunset";
import {
  shouldShowRedSunsetChance,
  shouldShowSpotSunsetTodayLine,
} from "@/lib/red-sunset-chance";
import { allowStaticDataFallback } from "@/lib/static-data-fallback";
import { matchingRegion, regionForSpot, regionPath } from "@/lib/regions";
import {
  SITE_NAME,
  absoluteUrl,
  noIndexRobots,
  spotCoverImage,
  spotFaqJsonLd,
  spotJsonLd,
  spotPageDescription,
  spotPageTitle,
  spotSearchRegionLabel,
} from "@/lib/seo";
import { guidesForSpot, type SpotGuideLink } from "@/lib/guides/spot-guides";
import { faqAnswerSegments, spotFaq, type SpotFaqItem } from "@/lib/spot-faq";
import { buildSpotShare, whatsAppShareHref } from "@/lib/spot-share";
import { spotPublicPath } from "@/lib/spot-slug";
import { getPublishedSpotByPublicKey, listSpots } from "@/services/spots";

type PageProps = { params: Promise<{ slug: string }> };

async function loadPublishedSpot(key: string) {
  const spot = await getPublishedSpotByPublicKey(key);
  if (!spot) return null;
  if (key !== spot.slug) permanentRedirect(spotPublicPath(spot.slug));
  return spot;
}

/**
 * Cached for 10 minutes. Spot and photo writes call `revalidatePublishedSpots`
 * so the next visit regenerates this page instead of waiting out the window.
 * Auth controls render in the browser and are not part of the cache.
 */
export const revalidate = 600;

export async function generateStaticParams() {
  try {
    const spots = await listSpots();
    return spots.map((spot) => ({ slug: spot.slug }));
  } catch (error) {
    if (!allowStaticDataFallback()) throw error;
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: key } = await params;
  const spot = await loadPublishedSpot(key);
  if (!spot) {
    return { title: "הנקודה לא נמצאה", robots: noIndexRobots };
  }

  const title = spotPageTitle(spot.name, spotSearchRegionLabel(spot));
  const description = spotPageDescription(spot);
  const brandedTitle = `${title} | ${SITE_NAME}`;
  const path = spotPublicPath(spot.slug);
  const shareImage = spotCoverImage(spot);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "he_IL",
      type: "article",
      publishedTime: spot.createdAt.toISOString(),
      modifiedTime: spot.updatedAt.toISOString(),
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [shareImage],
    },
  };
}

export default async function SpotDetailPage({ params }: PageProps) {
  const { slug: key } = await params;

  const spot = await loadPublishedSpot(key);
  if (!spot) notFound();

  const sunset = sunsetTime(spot.lat, spot.lng);
  const showRedSunset = await shouldShowRedSunsetChance(spot.lat, spot.lng);
  const faqs = spotFaq(spot);
  const areaGuides = guidesForSpot(spot);
  const share = buildSpotShare({ slug: spot.slug, name: spot.name });
  const canonicalUrl = absoluteUrl(spotPublicPath(spot.slug));

  const galleryPhotos: GalleryPhoto[] = [
    ...(spot.photoUrl
      ? [{ id: null, url: spot.photoUrl, uploadedById: null }]
      : []),
    ...spot.photos.map((photo) => ({
      id: photo.id,
      url: photo.url,
      uploadedById: photo.uploadedById,
    })),
  ];

  return (
    <article className="pb-16">
      <JsonLd data={spotJsonLd(spot)} />
      {faqs.length > 0 ? <JsonLd data={spotFaqJsonLd(spot.name, faqs, canonicalUrl)} /> : null}
      <SpotGallery
        spotId={spot.id}
        spotName={spot.name}
        createdById={spot.createdById}
        photos={galleryPhotos}
      />

      <div className="relative mx-auto w-full max-w-2xl px-5 pt-4">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-[var(--sand-muted)] transition hover:text-[var(--sand)]"
        >
          <span aria-hidden className="me-1 inline-block rtl:-scale-x-100">
            ←
          </span>
          <T k="backToMap" />
        </Link>

        <h1 className="mt-4 flex flex-wrap items-center gap-2 font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--sand)] md:text-5xl">
          <span>{spot.name}</span>
          <SpotAmenityIcons
            parking={spot.parking}
            accessibility={spot.accessibility}
            labelled={false}
            className="text-[0.65em]"
          />
        </h1>
        {share ? (
          <ShareSpotButton
            title={share.title}
            text={share.text}
            url={share.url}
            whatsAppHref={whatsAppShareHref(share)}
          />
        ) : null}
        <SpotRegionLabel region={spot.region} lat={spot.lat} lng={spot.lng} />
        {spot.contributorName ? (
          <p className="mt-2 text-sm text-[var(--sand-muted)]">
            {`${dictionary.addedByPrefix} ${spot.contributorName}`}
          </p>
        ) : null}
        {showRedSunset ? (
          <RedSunsetChance lat={spot.lat} lng={spot.lng} />
        ) : null}
        {shouldShowSpotSunsetTodayLine(sunset, showRedSunset) && sunset ? (
          <SpotSunsetToday sunset={sunset} />
        ) : null}

        {spot.description.trim() ? (
          <p className="mt-6 text-lg leading-relaxed text-[var(--sand-muted)]">
            {spot.description}
          </p>
        ) : null}
        <SpotAmenityNotes spot={spot} />
        {faqs.length > 0 ? <SpotFaq items={faqs} /> : null}
        <SpotAreaGuides guides={areaGuides} />

        <SpotLocationMapClient lat={spot.lat} lng={spot.lng} name={spot.name} />

        <SpotContributorTools
          spotId={spot.id}
          slug={spot.slug}
          createdById={spot.createdById}
          photoCount={spot.photos.length}
          lat={spot.lat}
          lng={spot.lng}
          name={spot.name}
        />
      </div>
    </article>
  );
}

function SpotAreaGuides({ guides }: { guides: SpotGuideLink[] }) {
  if (guides.length === 0) return null;

  return (
    <section
      dir="rtl"
      className="mt-8 border-t border-[var(--line)] pt-6"
      aria-labelledby="spot-area-guides-heading"
    >
      <h2
        id="spot-area-guides-heading"
        className="font-[family-name:var(--font-display)] text-2xl text-[var(--sand)]"
      >
        מדריכי שקיעה באזור
      </h2>
      <ul className="mt-4 space-y-3">
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="text-[var(--sand)] underline decoration-[var(--line)] underline-offset-4 transition hover:text-[var(--ember)]"
            >
              {guide.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpotFaq({ items }: { items: SpotFaqItem[] }) {
  return (
    <section
      id="spot-faq"
      dir="rtl"
      className="mt-8 border-t border-[var(--line)] pt-6"
      aria-labelledby="spot-faq-heading"
    >
      <h2
        id="spot-faq-heading"
        className="font-[family-name:var(--font-display)] text-2xl text-[var(--sand)]"
      >
        שאלות נפוצות
      </h2>
      <dl className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-medium leading-relaxed text-[var(--sand)]">{item.question}</dt>
            <dd className="mt-2 leading-relaxed text-[var(--sand-muted)]">
              <SpotFaqAnswer item={item} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SpotFaqAnswer({ item }: { item: SpotFaqItem }) {
  return faqAnswerSegments(item).map((segment, index) =>
    segment.href ? (
      <Link
        key={index}
        href={segment.href}
        className="text-[var(--ember)] underline decoration-[var(--line)] underline-offset-4 transition hover:text-[var(--sand)]"
      >
        {segment.text}
      </Link>
    ) : (
      <span key={index}>{segment.text}</span>
    ),
  );
}

function SpotRegionLabel({
  region,
  lat,
  lng,
}: {
  region: string | null;
  lat: number;
  lng: number;
}) {
  const label = region?.trim() ?? "";
  if (label) {
    const match = matchingRegion(label);
    if (!match) {
      return <p className="mt-2 text-[var(--ember)]">{label}</p>;
    }

    return (
      <p className="mt-2">
        <Link
          href={regionPath(match.slug)}
          className="text-[var(--ember)] underline decoration-[var(--line)] underline-offset-4 transition hover:text-[var(--sand)]"
        >
          {label}
        </Link>
      </p>
    );
  }

  const fallback = regionForSpot({ region: null, lat, lng });
  if (!fallback) return null;

  return (
    <p className="mt-2">
      <Link
        href={regionPath(fallback.slug)}
        className="text-[var(--ember)] underline decoration-[var(--line)] underline-offset-4 transition hover:text-[var(--sand)]"
      >
        {fallback.name}
      </Link>
    </p>
  );
}
