export const defaultServices = [
  {
    slug: 'makeup-artist',
    title: 'Makeup Artist',
    tagline: 'Luminous Bridal & Editorial Glam',
    description:
      'Bespoke HD and airbrush bridal transformations tailored to Maharashtrian and contemporary ceremonies, engineered to stay radiant from haldi to reception.',
    highlights: ['HD & Airbrush Bridal', 'Sangeet & Engagement', 'Waterproof Skin Finish'],
    iconKey: 'sparkles',
    order: 1,
  },
  {
    slug: 'mehndi-artist',
    title: 'Mehndi Artist',
    tagline: 'Heirloom Henna & Custom Storytelling',
    description:
      'Intricate bridal mehndi crafted with organic Rajasthani Sojat henna—featuring royal dulha-dulhan portraits, floral mandalas, and deep mahogany stain care.',
    highlights: ['100% Organic Henna', 'Portrait & Jaal Motifs', 'Bridal & Family Packages'],
    iconKey: 'flower',
    order: 2,
  },
  {
    slug: 'saree-drapist',
    title: 'Saree Drapist',
    tagline: 'Sculpted Nauvari & Silk Pleating',
    description:
      'Precision box-folding, crisp pallu pinning, and regal Maharashtrian Nauvari, Paithani, Kanjeevaram, and bridal lehenga dupatta draping.',
    highlights: ['Authentic Nauvari Drape', 'Pre-Pleating & Ironing', 'Dual Dupatta Styling'],
    iconKey: 'layers',
    order: 3,
  },
  {
    slug: 'beautician',
    title: 'Beautician',
    tagline: 'Pre-Bridal Radiance & Skin Rituals',
    description:
      'Curated glow facials, gentle detanning, clean-ups, and pre-wedding skin prep designed to leave your complexion dewy, calm, and camera-ready.',
    highlights: ['Bridal Glow Facials', 'Pre-Wedding Skin Prep', 'Gentle Wax & Brow Craft'],
    iconKey: 'heart',
    order: 4,
  },
  {
    slug: 'hairdresser',
    title: 'Hairdresser',
    tagline: 'Floral Juda, Braids & Soft Waves',
    description:
      'Classic gajra-adorned Maharashtrian buns, textured reception waves, and traditional long-braid accessorizing secured to last through every dance.',
    highlights: ['Mogra Gajra Bridal Buns', 'Hollywood & Boho Waves', 'Jada & Matha Patti Setting'],
    iconKey: 'scissors',
    order: 5,
  },
];

export const defaultGallery = [
  {
    title: 'Royal Maharashtrian Bride',
    category: 'Makeup',
    caption: 'Soft-focus berry lip, luminous bronze-gold eyes, and dewy skin finish for a Pune wedding.',
    imageUrl: '/gallery/bridal-makeup.svg',
    aspectRatio: 'tall',
    order: 1,
  },
  {
    title: 'Heirloom Dulhan Mehndi',
    category: 'Mehndi',
    caption: 'Fine-line lotus mandalas and symmetrical wrist cuffs with rich organic stain.',
    imageUrl: '/gallery/bridal-mehndi.svg',
    aspectRatio: 'portrait',
    order: 2,
  },
  {
    title: 'Paithani Nauvari Precision',
    category: 'Saree Draping',
    caption: 'Hand-pleated silk Paithani in traditional Kashta style with crisp border framing.',
    imageUrl: '/gallery/nauvari-drape.svg',
    aspectRatio: 'square',
    order: 3,
  },
  {
    title: 'Mogra Gajra & Passa Bun',
    category: 'Hairstyling',
    caption: 'Low sculpted chignon wrapped in fresh mogra buds and antique gold hairpins.',
    imageUrl: '/gallery/floral-hair.svg',
    aspectRatio: 'tall',
    order: 4,
  },
  {
    title: 'Sangeet Rose-Gold Shimmer',
    category: 'Makeup',
    caption: 'Champagne cut-crease and flushed rose cheeks crafted for evening reception lights.',
    imageUrl: '/gallery/sangeet-glam.svg',
    aspectRatio: 'portrait',
    order: 5,
  },
  {
    title: 'Pre-Bridal Rose Glow Ritual',
    category: 'Beauty & Skin',
    caption: 'Calming botanical hydration facial and luminous glass-skin prep three days prior.',
    imageUrl: '/gallery/skin-ritual.svg',
    aspectRatio: 'square',
    order: 6,
  },
  {
    title: 'Kanjeevaram Reception Pleats',
    category: 'Saree Draping',
    caption: 'Mermaid-silhouette Kanjeevaram drape with floating pallu and waist-belt detailing.',
    imageUrl: '/gallery/silk-drape.svg',
    aspectRatio: 'tall',
    order: 7,
  },
  {
    title: 'Minimalist Arabic Vine',
    category: 'Mehndi',
    caption: 'Graceful diagonal floral trails ideal for bridesmaids, haldi, and engagement mornings.',
    imageUrl: '/gallery/arabic-mehndi.svg',
    aspectRatio: 'portrait',
    order: 8,
  },
  {
    title: 'Textured Reception Waves',
    category: 'Hairstyling',
    caption: 'Glossy sculpted waves accented with pearl pins for cocktail and reception nights.',
    imageUrl: '/gallery/reception-hair.svg',
    aspectRatio: 'square',
    order: 9,
  },
];

export const defaultReviews = [
  {
    name: 'Snehal Deshmukh',
    service: 'Makeup Artist',
    rating: 5,
    location: 'Pune, Maharashtra',
    comment:
      'Vaishnavi made me look like the best version of myself on my wedding morning. My Nauvari drape, mogra bun, and base stayed flawless for 14 hours straight!',
  },
  {
    name: 'Pranjal Kulkarni',
    service: 'Mehndi Artist',
    rating: 5,
    location: 'Nashik, Maharashtra',
    comment:
      'Her mehndi detailing is unreal—tiny lotus motifs and our wedding date hidden cleanly in the pattern. The stain turned deep burgundy by the next morning.',
  },
  {
    name: 'Aishwarya Patil',
    service: 'Saree Drapist',
    rating: 5,
    location: 'Thane, Maharashtra',
    comment:
      'She pre-pleated and draped three heavy silk sarees for my wedding and reception in record time. Every fold sat neatly without feeling tight or bulky.',
  },
  {
    name: 'Rutuja Joshi',
    service: 'Hairdresser',
    rating: 5,
    location: 'Mumbai, Maharashtra',
    comment:
      'Booked Vaishnavi for my sangeet waves and bridal facial prep. Warm, punctual, and genuinely attentive to skin sensitivities and outfit colours.',
  },
];
