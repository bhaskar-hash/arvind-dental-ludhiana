import { business } from "./business";
import { doctor, clinicPhoto } from "./doctor";
import { services, type Service } from "./services";
import { ARTICLES_UPDATED, type BlogPost } from "./blog";
import { publishedDate, type Source } from "./article-meta";
import { PAGES_UPDATED } from "./seo";
import { areas } from "./areas";

export function buildDentistSchema() {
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
    ...(business.openingHoursSchema.length ? { openingHours: business.openingHoursSchema } : {}),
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
      image: `${business.siteUrl}${doctor.photo.fallback}`,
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
    medicalSpecialty: "Dentistry",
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

export function buildServiceSchemaGraph(service: Service) {
  // How the procedure is done, from the page's own steps (for answer engines).
  const howSteps = service.whatToExpect?.length ? service.whatToExpect : (service.parts?.items ?? []);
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
        // Links to the Person node inside the Dentist schema.
        reviewedBy: { "@id": `${business.siteUrl}/about#doctor` },
        lastReviewed: PAGES_UPDATED,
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
    inLanguage: "en-IN",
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
    url,
    inLanguage: "en-IN",
    datePublished: publishedDate(post),
    dateModified: ARTICLES_UPDATED,
    ...(extra.image ? { image: `${business.siteUrl}${extra.image}` } : {}),
    // The page is a medical page reviewed by Dr. Sahu (E-E-A-T for health topics).
    mainEntityOfPage: {
      "@type": "MedicalWebPage",
      "@id": url,
      lastReviewed: ARTICLES_UPDATED,
      reviewedBy: { "@id": `${business.siteUrl}/about#doctor` },
    },
    ...(service
      ? { about: { "@type": "MedicalProcedure", name: service.shortName, url: `${business.siteUrl}/services/${service.slug}` } }
      : {}),
    author: {
      "@type": "Person",
      "@id": `${business.siteUrl}/about#doctor`,
      name: doctor.name,
      jobTitle: doctor.role,
      url: `${business.siteUrl}/about`,
    },
    publisher: { "@id": `${business.siteUrl}/#dentist` },
    isPartOf: { "@id": `${business.siteUrl}/#website` },
    ...(extra.sources?.length
      ? {
          citation: extra.sources.map((s) => ({
            "@type": "WebPage",
            name: s.title,
            url: s.url,
            publisher: { "@type": "Organization", name: s.publisher },
          })),
        }
      : {}),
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

/** For pages that carry the clinic and the site, such as the home page. */
export function buildSiteSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildDentistSchema(), buildWebSiteSchema()],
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
