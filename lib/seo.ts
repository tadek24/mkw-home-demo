export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ConstructionCompany",
    "name": "M.K.W. HOME",
    "image": "https://mkwhome.pl/image.webp",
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
    "priceRange": "$$$",
    "description": "Firma budowlana specjalizująca się w ciężkim budownictwie: wznoszeniu budynków (domy i budynki usługiowe), wykonywaniu elewacji i ociepleń oraz budowie murów oporowych.",
    "knowsAbout": [
      "Wznoszenie budynków",
      "Budowa domów jednorodzinnych",
      "Budowa budynków usługowych",
      "Elewacje budynków",
      "Ocieplenia budynków",
      "Termomodernizacja",
      "Budowa murów oporowych",
      "Prace żelbetowe",
      "Niwelacja terenu"
    ],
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
