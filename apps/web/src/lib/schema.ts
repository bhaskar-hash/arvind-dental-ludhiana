import { business } from "./business";
import { doctor, clinicPhoto } from "./doctor";
import { services, type Service } from "./services";
import type { BlogPost } from "./blog";
import { articleByline, publishedDate, updatedDate } from "./article-meta";
import { SOURCES, type Source } from "./sources";
import { reviewSchema } from "./doctor-review";
import { openingHoursSpecification } from "./hours";
import { pageUpdated } from "./seo";
import { areas } from "./areas";

/**
 * The clinic. `portrait` adds Dr. Sahu's photo to the Person node; use it only
 * on the home page and /about, the two pages that show the photo.
 */
export function buildDentistSchema({ portrait = false }: { portrait?: boolean } = {}) {
  return {
    "@type": "Dentist",
    "@id": `${business.siteUrl}/#dentist`,
    name: business.name,
    // Clinic photo only: the doctor's portrait is not used to promote the practice (NMC).
    image: [`${business.siteUrl}${clinicPhoto.fallback}`],
    logo: `${business.siteUrl}/redcity-logo-mark.png`,
    url: business.siteUrl,
    telephone: business.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      postalCode: business.postalCode,
      addressCountry: "IN",
    },
    // Omitted until real coordinates are known: 0,0 would place the clinic in the ocean.
    ...(business.geo.latitude && business.geo.longitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: business.geo.latitude,
            longitude: business.geo.longitude,
          },
        }
      : {}),
    openingHoursSpecification: openingHoursSpecification(),
    // No price list here: fees live on /cost-and-payment, and Dr. Sahu asked
    // that X-ray charges not be advertised.
    sameAs: [business.googleBusinessUrl],
    hasMap: business.googleBusinessUrl,
    // The one clinic is in Ludhiana; these are the towns with an /areas page.
    areaServed: areas.map((a) => ({ "@type": "City", name: a.name })),
    founder: {
      "@type": "Person",
      "@id": `${business.siteUrl}/about#doctor`,
      name: doctor.name,
      jobTitle: doctor.role,
      ...(portrait ? { image: `${business.siteUrl}${doctor.photo.fallback}` } : {}),
      url: `${business.siteUrl}/about`,
      hasCredential: doctor.education.map((e) => ({
        "@type": "EducationalOccupationalCredential",
        name: e.qualification,
        credentialCategory: "degree",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: `${e.institution}, ${e.location}`,
        },
      })),
      ...(doctor.registration
        ? {
            identifier: {
              "@type": "PropertyValue",
              propertyID: "Dental Council Registration",
              value: doctor.registration,
            },
          }
        : {}),
      alumniOf: doctor.education.map((e) => ({
        "@type": "CollegeOrUniversity",
        name: `${e.institution}, ${e.location}`,
      })),
      knowsAbout: doctor.expertise,
    },
    // Services as plain procedures (not "Offer"s, which describe things for sale).
    availableService: services.map((s) => ({
      "@type": "MedicalProcedure",
      name: s.shortName,
      url: `${business.siteUrl}/services/${s.slug}`,
    })),
    medicalSpecialty: "https://schema.org/Dentistry",
    knowsLanguage: ["en", "pa", "hi"],
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** The health authorities a page links to, for its structured data. */
function citations(sources: Source[] = []) {
  if (!sources.length) return {};
  return {
    citation: sources.map((s) => ({
      "@type": "WebPage",
      name: s.title,
      url: s.url,
      publisher: { "@type": "Organization", name: s.publisher },
    })),
  };
}

export function buildServiceSchemaGraph(service: Service) {
  // How the procedure is done, from the page's own steps (for answer engines).
  const howSteps = service.timeline?.steps ?? (service.whatToExpect.length ? service.whatToExpect : (service.parts?.items ?? []));
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildDentistSchema(),
      {
        "@type": "MedicalWebPage",
        "@id": `${business.siteUrl}/services/${service.slug}`,
        url: `${business.siteUrl}/services/${service.slug}`,
        name: service.metaTitle ?? service.name,
        description: service.metaDescription,
        about: {
          "@type": "MedicalProcedure",
          name: service.shortName,
          ...(howSteps.length ? { howPerformed: howSteps.map((st) => `${st.title}: ${st.body}`).join(" ") } : {}),
        },
        dateModified: pageUpdated(`/services/${service.slug}`),
        // Only once Dr. Sahu has read the page (lib/doctor-review.ts).
        ...reviewSchema(`/services/${service.slug}`),
        ...citations(service.sources?.map((k) => SOURCES[k])),
        publisher: { "@id": `${business.siteUrl}/#dentist` },
        isPartOf: { "@id": `${business.siteUrl}/#website` },
        inLanguage: "en-IN",
      },
      buildWebSiteSchema(),
      buildFaqSchema(service.faqs),
    ],
  };
}

/** The site as a whole; every page's graph points at it. */
export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${business.siteUrl}/#website`,
    url: business.siteUrl,
    name: business.name,
    // Shorter names Google can show as the site name in results.
    alternateName: ["RedCity Dental Care", "RedCity Dental", "redcitydental.com"],
    inLanguage: ["en-IN", "pa-IN", "hi-IN"],
    publisher: { "@id": `${business.siteUrl}/#dentist` },
  };
}

export function buildArticleSchema(post: BlogPost, extra: { image?: string; sources?: Source[] } = {}) {
  const url = `${business.siteUrl}/blog/${post.slug}`;
  const service = post.relatedService ? services.find((s) => s.slug === post.relatedService) : undefined;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    // The short answer shown at the top of the article.
    abstract: post.answer,
    url,
    inLanguage: "en-IN",
    datePublished: publishedDate(post),
    dateModified: updatedDate(post),
    ...(extra.image ? { image: `${business.siteUrl}${extra.image}` } : {}),
    mainEntityOfPage: { "@type": "MedicalWebPage", "@id": url, ...reviewSchema(`/blog/${post.slug}`) },
    ...(service
      ? { about: { "@type": "MedicalProcedure", name: service.shortName, url: `${business.siteUrl}/services/${service.slug}` } }
      : {}),
    author:
      articleByline(post) === "clinic"
        ? { "@type": "Organization", "@id": `${business.siteUrl}/#dentist`, name: business.name, url: business.siteUrl }
        : {
            "@type": "Person",
            "@id": `${business.siteUrl}/about#doctor`,
            name: doctor.name,
            jobTitle: doctor.role,
            url: `${business.siteUrl}/about`,
          },
    publisher: { "@id": `${business.siteUrl}/#dentist` },
    isPartOf: { "@id": `${business.siteUrl}/#website` },
    ...citations(extra.sources),
  };
}

export function buildBlogPostSchemaGraph(post: BlogPost, extra: { image?: string; sources?: Source[] } = {}) {
  // No FAQPage markup here: the articles are not written as visible Q&A, and
  // markup that doesn't match visible content can be treated as misleading.
  return {
    "@context": "https://schema.org",
    "@graph": [buildDentistSchema(), buildWebSiteSchema(), buildArticleSchema(post, extra)],
  };
}

/** For the home page: the clinic, with Dr. Sahu's photo, and the site. */
export function buildSiteSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildDentistSchema({ portrait: true }), buildWebSiteSchema()],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${business.siteUrl}${item.path}`,
    })),
  };
}
