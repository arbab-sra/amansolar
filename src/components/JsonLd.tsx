import React from 'react';

export default function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Aman Solar Energy',
    alternateName: 'Aman Solar',
    url: 'https://amansolar.in',
    logo: 'https://amansolar.in/images/hero-roof.jpg',
    image: 'https://amansolar.in/images/hero-roof.jpg',
    description:
      "Aman Solar Energy is India's premier manufacturer and installer of integrated solar roofing systems (BIPV), commercial industrial rooftop solar power plants, and PM Surya Ghar solar solutions.",
    telephone: '+91-7011709118',
    email: 'info@amansolar.in',
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Visaka Solar Tower, SP Road',
      addressLocality: 'Secunderabad',
      addressRegion: 'Telangana',
      postalCode: '500003',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 17.4399,
      longitude: 78.4983,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/amansolarenergy',
      'https://www.instagram.com/amansolarenergy',
      'https://www.linkedin.com/company/amansolar',
    ],
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Aman Integrated Solar Roof System (BIPV)',
    image: 'https://amansolar.in/images/hero-roof.jpg',
    description:
      'Dual-purpose integrated solar roofing tile system replacing conventional roofs while generating 30-40% more electricity per sq.ft. Certified for 250 km/h wind uplift resistance.',
    brand: {
      '@type': 'Brand',
      name: 'Aman Solar Energy',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: '50000',
      highPrice: '172000',
      offerCount: '3',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How much subsidy do I get on 3KW solar system under PM Surya Ghar Yojana?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Under the PM Surya Ghar Yojana subsidy, you get up to ₹1,08,000 direct government subsidy on 3KW solar systems, reducing your effective net price to just ₹72,000.',
        },
      },
      {
        '@type': 'Question',
        name: 'How is Aman Integrated Solar Roof different from conventional racked solar panels?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Aman Integrated Solar Roof replaces traditional roof sheets completely with toughened glass solar tiles. It eliminates roof drill holes, prevents leaks, withstands 250 km/h winds, and generates 30% more power per sq.ft.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the payback period for Aman Solar Energy installations?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The financial payback period is between 2.5 to 3.5 years through electricity bill elimination and accelerated 40% tax depreciation for commercial businesses.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
