export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ConstructionCompany",
    "name": "M.K.W. HOME",
    "image": "https://mkwhome.pl/logo.png",
    "@id": "https://mkwhome.pl",
    "url": "https://mkwhome.pl",
    "telephone": "+48000000000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ul. Przykładowa 1",
      "addressLocality": "Kraków",
      "postalCode": "30-001",
      "addressCountry": "PL"
    },
    "priceRange": "$$",
    "description": "Profesjonalna firma budowlana i usługi remontowe. M.K.W. HOME specjalizuje się w wykończeniach wnętrz i budowie domów.",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "17:00"
    }
  };
}
