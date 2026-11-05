import { faqs } from "@/data/faqs";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { text } from "@/lib/i18n";
import { Locale, ServicePage } from "@/lib/types";

type BreadcrumbItem = {
  name: string;
  path: string;
};

function organizationName(locale: Locale) {
  return locale === "ar" ? siteConfig.nameAr : siteConfig.name;
}

function languageTag(locale: Locale) {
  return locale === "ar" ? "ar-EG" : "en";
}

function organizationId() {
  return `${absoluteUrl("/")}#organization`;
}

function localizedPath(locale: Locale, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function getSiteSchema(locale: Locale) {
  const name = organizationName(locale);
  const organizationUrl = absoluteUrl("/");
  const sameAs = Object.values(siteConfig.socialLinks).filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId(),
        name,
        alternateName: locale === "ar" ? siteConfig.name : siteConfig.nameAr,
        url: organizationUrl,
        logo: absoluteUrl(siteConfig.logoPath),
        email: siteConfig.email,
        telephone: siteConfig.phoneInternational,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: siteConfig.phoneInternational,
            email: siteConfig.email,
            availableLanguage: ["Arabic", "English"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${organizationUrl}#professional-service`,
        name,
        url: organizationUrl,
        image: absoluteUrl(siteConfig.logoPath),
        description: siteConfig.defaultDescription[locale],
        knowsAbout: siteConfig.businessServices.map((service) => service[locale]),
        email: siteConfig.email,
        telephone: siteConfig.phoneInternational,
        parentOrganization: { "@id": organizationId() },
        address: {
          "@type": "PostalAddress",
          streetAddress: "28 Makram Ebeid Street",
          addressLocality: "Nasr City",
          addressRegion: "Cairo",
          addressCountry: "EG",
        },
        // Egypt is the operating location; Saudi/UAE projects are delivered remotely.
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl(`/${locale}`)}#website`,
        name,
        url: absoluteUrl(`/${locale}`),
        inLanguage: languageTag(locale),
        publisher: { "@id": organizationId() },
      },
    ],
  };
}

export function getBreadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}

export function getServiceSchema(locale: Locale, service: ServicePage) {
  const title = text(service.title, locale);
  const description = text(service.body, locale);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: title,
    description,
    url: absoluteUrl(`/${locale}${service.href}`),
    inLanguage: languageTag(locale),
    provider: { "@id": organizationId() },
    areaServed: {
      "@type": "Country",
      name: "Egypt",
    },
  };
}

export function getFaqPageSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: text(faq.question, locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: text(faq.answer, locale),
      },
    })),
  };
}
