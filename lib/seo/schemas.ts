import { SEO } from "./config";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SEO.siteName,
    url: SEO.baseUrl,
    logo: `${SEO.baseUrl}${SEO.logo}`,
    description: "The Digital Infrastructure for Beauty Services — help beauty professionals grow their business with reliable booking and payment tools.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SEO.contact.phone,
      contactType: "customer service",
      email: SEO.contact.supportEmail,
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO.address.addressLocality,
      addressRegion: SEO.address.addressRegion,
      addressCountry: SEO.address.addressCountry,
    },
    sameAs: [
      SEO.social.facebook,
      SEO.social.instagram,
      SEO.social.x,
      SEO.social.tiktok,
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SEO.siteName,
    url: SEO.baseUrl,
    description: "Grow your beauty business with reliable booking and payment tools. Get paid before your clients even show up.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SEO.baseUrl}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SEO.siteName,
    url: SEO.baseUrl,
    logo: `${SEO.baseUrl}${SEO.logo}`,
    description: "Beauty business booking and payment platform for professionals in Nigeria.",
    telephone: SEO.contact.phone,
    email: SEO.contact.supportEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO.address.addressLocality,
      addressRegion: SEO.address.addressRegion,
      addressCountry: SEO.address.addressCountry,
    },
    priceRange: "₦₦",
    sameAs: [
      SEO.social.facebook,
      SEO.social.instagram,
      SEO.social.x,
      SEO.social.tiktok,
    ],
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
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

export function howToSchema(steps: { title: string; description: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Get Started with Beautcia for Professionals",
    description: "Start growing your beauty business with Beautcia in 3 simple steps.",
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description,
    })),
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Beautcia for Professionals",
    description: "Grow your beauty business with reliable booking and payment tools. Get paid upfront, manage appointments, and build your reputation with verified client reviews.",
    provider: {
      "@type": "Organization",
      name: SEO.siteName,
      url: SEO.baseUrl,
    },
    serviceType: "Beauty Business Platform",
    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Professional Tools",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Appointment Booking" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Secure Payments" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Client Management" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Analytics" } },
      ],
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SEO.baseUrl}${item.url}`,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  summary: string;
  image: string;
  author: string;
  date: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    image: post.image.startsWith("http") ? post.image : `${SEO.baseUrl}${post.image}`,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SEO.siteName,
      logo: {
        "@type": "ImageObject",
        url: `${SEO.baseUrl}${SEO.logo}`,
      },
    },
    datePublished: post.date,
    url: `${SEO.baseUrl}/blog/${post.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SEO.baseUrl}/blog/${post.slug}`,
    },
  };
}
