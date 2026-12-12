export const etsyUrl = 'https://designedbynodo.etsy.com';

// Both pages read this catalogue. Add future products here, with real photographs.
export const products = [
  {
    id: 'rotating-organizer',
    name: 'Rotating Organizer',
    category: 'A little order, every day.',
    description: 'Two trays. One thoughtful twist. A rotating organizer with an integrated holder for pens, brushes and the little things you reach for every day.',
    detail: 'Two tiers · Rotating top tray · Integrated pen holder',
    image: 'rotating-organizer',
    alt: 'Nōdo two-tier organizer with a pink rotating tray, cream base and central brush holder, shown with everyday accessories.',
    secondaryImage: 'rotating-organizer-yellow',
    secondaryAlt: 'The Nōdo rotating organizer in yellow and cream, holding stationery.',
    secondaryCaption: 'A different colour. The same thoughtful design.',
    sourceUrl: 'https://www.etsy.com/listing/4585095307/rotating-2-tier-desk-organizer-with-pen',
    shopUrl: 'https://www.etsy.com/it/listing/4585095307/rotating-2-tier-desk-organizer-with-pen',
  },
  {
    id: 'pages-dreams',
    name: 'Pages & Dreams',
    category: 'For your next chapter.',
    description: 'A bookend with a place for your bookmarks. Three small compartments, a supportive base and a little floral detail for your reading corner.',
    detail: 'Bookend · Three bookmark compartments · Floral detail',
    image: 'pages-dreams',
    alt: 'Nōdo Pages & Dreams cream and pink bookend holding books and decorative bookmarks.',
    secondaryImage: 'pages-dreams-detail',
    secondaryAlt: 'The empty Pages & Dreams bookend, showing three ribbed compartments and pink floral details.',
    secondaryCaption: 'A small place for the things between the pages.',
    sourceUrl: 'https://www.etsy.com/listing/4593932689/bookends-and-bookmark-holders',
    shopUrl: 'https://www.etsy.com/it/listing/4593932689/ferma-libri-e-porta-segnalibri',
  },
  {
    id: 'cime-prezione',
    name: 'Cime Preziose',
    featured: false,
    preorder: true,
    description: 'A little landscape for your everyday treasures. A mountain-shaped jewellery holder with sculpted peaks for rings and bracelets, and a tray for the pieces you love.',
    detail: 'Mountain-inspired silhouette · Jewellery tray · Available to pre-order',
    image: 'cime-prezione',
    alt: 'Brown mountain-shaped jewellery holder with faceted peaks and an integrated tray.',
    secondaryImage: 'cime-prezione-styled',
    secondaryAlt: 'Brown and grey mountain jewellery holders displaying rings, bracelets and accessories.',
    secondaryCaption: 'A place for your everyday treasures. Accessories not included.',
    gallery: [
      { image: 'cime-prezione-colours', alt: 'Close-up of the faceted mountain shapes in brown, peach and grey.' },
      { image: 'cime-prezione-detail', alt: 'Detail of the brown mountain peaks and their geometric surfaces.' },
    ],
  },
];

export const featuredProducts = products.filter(product => product.featured !== false);

export const christmasProducts = [
  {
    id: 'clicko', name: 'Clicko', image: 'clicko',
    alt: 'Gift-box-shaped clickers in red and white and green and red, with bows and small chains.',
    description: 'A little gift with a satisfying click. A gift-box-shaped clicker, finished with a festive bow.',
    detailImage: 'clicko-detail',
    detailAlt: 'An open green Clicko showing its mechanical switch beside the red-bow lid.',
  },
  {
    id: 'nevo', name: 'Nevo', image: 'nevo',
    alt: 'Layered white snowflake ornaments with red and green details and ribbons for hanging on the Christmas tree.',
    description: 'A little winter for your tree. A snowflake ornament to hang among the lights and bring a festive touch to your home.',
  },
];
