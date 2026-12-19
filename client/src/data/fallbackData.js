export const BRAND_LINKS = {
  phoneDisplay: '+91 87672 38546',
  phoneHref: 'tel:+918767238546',
  whatsappHref: 'https://wa.me/message/HL4C7WJXJHOIN1',
  whatsappDirectNumber: '918767238546',
  instagramHandle: '@vaishnaviwalse_makeover',
  instagramHref: 'https://www.instagram.com/vaishnaviwalse_makeover',
  location: 'Maharashtra, India',
};

/**
 * Builds the exact WhatsApp price-inquiry link for a given service card.
 * @param {string} serviceName
 * @returns {string}
 */
export function getServicePriceWhatsAppUrl(serviceName) {
  const message = `Hi Vaishnavi, I would like to know the price for ${serviceName}`;
  return `https://wa.me/${BRAND_LINKS.whatsappDirectNumber}?text=${encodeURIComponent(message)}`;
}

export const FALLBACK_CATEGORIES = [
  'Mehndi',
  'Nail Art',
  'Wedding',
  'Bridal Makeup',
  'Party Makeup',
  'Hair',
  'Saree Draping',
];

export const SERVICE_TO_CATEGORY_MAP = {
  'makeup-artist': 'Bridal Makeup',
  'Makeup Artist': 'Bridal Makeup',
  'mehndi-artist': 'Mehndi',
  'Mehndi Artist': 'Mehndi',
  'saree-drapist': 'Saree Draping',
  'Saree Drapist': 'Saree Draping',
  beautician: 'Wedding',
  Beautician: 'Wedding',
  hairdresser: 'Hair',
  Hairdresser: 'Hair',
};

export function getGalleryCategoryForService(service) {
  return (
    service?.galleryCategory ||
    SERVICE_TO_CATEGORY_MAP[service?.slug] ||
    SERVICE_TO_CATEGORY_MAP[service?.title] ||
    'All'
  );
}

export const FALLBACK_SERVICES = [
  {
    slug: 'makeup-artist',
    title: 'Makeup Artist',
    tagline: 'Luminous Bridal & Editorial Glam',
    galleryCategory: 'Bridal Makeup',
    description:
      'Bespoke HD and airbrush bridal transformations tailored to Maharashtrian and contemporary ceremonies, engineered to stay radiant from haldi to reception.',
    highlights: ['HD & Airbrush Bridal', 'Sangeet & Engagement', 'Waterproof Skin Finish'],
    iconKey: 'sparkles',
  },
  {
    slug: 'mehndi-artist',
    title: 'Mehndi Artist',
    tagline: 'Heirloom Henna & Custom Storytelling',
    galleryCategory: 'Mehndi',
    description:
      'Intricate bridal mehndi crafted with organic Rajasthani Sojat henna—featuring royal dulha-dulhan portraits, floral mandalas, and deep mahogany stain care.',
    highlights: ['100% Organic Henna', 'Portrait & Jaal Motifs', 'Bridal & Family Looks'],
    iconKey: 'flower',
  },
  {
    slug: 'saree-drapist',
    title: 'Saree Drapist',
    tagline: 'Sculpted Nauvari & Silk Pleating',
    galleryCategory: 'Saree Draping',
    description:
      'Precision box-folding, crisp pallu pinning, and regal Maharashtrian Nauvari, Paithani, Kanjeevaram, and bridal lehenga dupatta draping.',
    highlights: ['Authentic Nauvari Drape', 'Pre-Pleating & Ironing', 'Dual Dupatta Styling'],
    iconKey: 'layers',
  },
  {
    slug: 'beautician',
    title: 'Beautician',
    tagline: 'Pre-Bridal Radiance & Skin Rituals',
    galleryCategory: 'Wedding',
    description:
      'Curated glow facials, gentle detanning, clean-ups, and pre-wedding skin prep designed to leave your complexion dewy, calm, and camera-ready.',
    highlights: ['Bridal Glow Facials', 'Pre-Wedding Skin Prep', 'Gentle Wax & Brow Craft'],
    iconKey: 'heart',
  },
  {
    slug: 'hairdresser',
    title: 'Hairdresser',
    tagline: 'Floral Juda, Braids & Soft Waves',
    galleryCategory: 'Hair',
    description:
      'Classic gajra-adorned Maharashtrian buns, textured reception waves, and traditional long-braid accessorizing secured to last through every dance.',
    highlights: ['Mogra Gajra Bridal Buns', 'Hollywood & Boho Waves', 'Jada & Matha Patti Setting'],
    iconKey: 'scissors',
  },
];

export const FALLBACK_GALLERY = [
  {
    _id: 'gal-1',
    title: 'Royal Maharashtrian Bride',
    category: 'Bridal Makeup',
    caption: 'Soft-focus berry lip, luminous bronze-gold eyes, and dewy skin finish for a Pune wedding.',
    imageUrl: '/gallery/bridal-makeup.svg',
    aspectRatio: 'tall',
  },
  {
    _id: 'gal-2',
    title: 'Heirloom Dulhan Mehndi',
    category: 'Mehndi',
    caption: 'Fine-line lotus mandalas and symmetrical wrist cuffs with rich organic stain.',
    imageUrl: '/gallery/bridal-mehndi.svg',
    aspectRatio: 'portrait',
  },
  {
    _id: 'gal-3',
    title: 'Paithani Nauvari Precision',
    category: 'Saree Draping',
    caption: 'Hand-pleated silk Paithani in traditional Kashta style with crisp border framing.',
    imageUrl: '/gallery/nauvari-drape.svg',
    aspectRatio: 'square',
  },
  {
    _id: 'gal-4',
    title: 'Mogra Gajra & Passa Bun',
    category: 'Hair',
    caption: 'Low sculpted chignon wrapped in fresh mogra buds and antique gold hairpins.',
    imageUrl: '/gallery/floral-hair.svg',
    aspectRatio: 'tall',
  },
  {
    _id: 'gal-5',
    title: 'Sangeet Rose-Gold Shimmer',
    category: 'Party Makeup',
    caption: 'Champagne cut-crease and flushed rose cheeks crafted for evening reception lights.',
    imageUrl: '/gallery/sangeet-glam.svg',
    aspectRatio: 'portrait',
  },
  {
    _id: 'gal-6',
    title: 'Pre-Bridal Rose Glow Ritual',
    category: 'Wedding',
    caption: 'Calming botanical hydration facial and luminous glass-skin prep three days prior.',
    imageUrl: '/gallery/skin-ritual.svg',
    aspectRatio: 'square',
  },
  {
    _id: 'gal-7',
    title: 'Kanjeevaram Reception Pleats',
    category: 'Saree Draping',
    caption: 'Mermaid-silhouette Kanjeevaram drape with floating pallu and waist-belt detailing.',
    imageUrl: '/gallery/silk-drape.svg',
    aspectRatio: 'tall',
  },
  {
    _id: 'gal-8',
    title: 'Minimalist Arabic Vine',
    category: 'Mehndi',
    caption: 'Graceful diagonal floral trails ideal for bridesmaids, haldi, and engagement mornings.',
    imageUrl: '/gallery/arabic-mehndi.svg',
    aspectRatio: 'portrait',
  },
  {
    _id: 'gal-9',
    title: 'Textured Reception Waves',
    category: 'Hair',
    caption: 'Glossy sculpted waves accented with pearl pins for cocktail and reception nights.',
    imageUrl: '/gallery/reception-hair.svg',
    aspectRatio: 'square',
  },
];

export const FALLBACK_REVIEWS = [
  {
    _id: 'rev-1',
    name: 'Snehal Deshmukh',
    service: 'Makeup Artist',
    rating: 5,
    location: 'Pune, Maharashtra',
    comment:
      'Vaishnavi made me look like the best version of myself on my wedding morning. My Nauvari drape, mogra bun, and base stayed flawless for 14 hours straight!',
  },
  {
    _id: 'rev-2',
    name: 'Pranjal Kulkarni',
    service: 'Mehndi Artist',
    rating: 5,
    location: 'Nashik, Maharashtra',
    comment:
      'Her mehndi detailing is unreal—tiny lotus motifs and our wedding date hidden cleanly in the pattern. The stain turned deep burgundy by the next morning.',
  },
  {
    _id: 'rev-3',
    name: 'Aishwarya Patil',
    service: 'Saree Drapist',
    rating: 5,
    location: 'Thane, Maharashtra',
    comment:
      'She pre-pleated and draped three heavy silk sarees for my wedding and reception in record time. Every fold sat neatly without feeling tight or bulky.',
  },
  {
    _id: 'rev-4',
    name: 'Rutuja Joshi',
    service: 'Hairdresser',
    rating: 5,
    location: 'Mumbai, Maharashtra',
    comment:
      'Booked Vaishnavi for my sangeet waves and bridal facial prep. Warm, punctual, and genuinely attentive to skin sensitivities and outfit colours.',
  },
];

export const FALLBACK_POSTS = [
  { _id: 'post-1', instagramUrl: 'https://www.instagram.com/p/Dbdqv24CMVL/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-2', instagramUrl: 'https://www.instagram.com/p/DQrxHoLiK8B/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-3', instagramUrl: 'https://www.instagram.com/p/Dgw1siKiKiz/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-4', instagramUrl: 'https://www.instagram.com/p/DgsGZpriDAG/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-5', instagramUrl: 'https://www.instagram.com/p/DgZEogsiJN6/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-6', instagramUrl: 'https://www.instagram.com/p/DgNK9NnCG2D/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-7', instagramUrl: 'https://www.instagram.com/p/DgIUTnxiGEM/', category: 'Bridal Makeup', caption: '' },
  { _id: 'post-8', instagramUrl: 'https://www.instagram.com/p/DfW5tE5iNG-/', category: 'Wedding', caption: '' },
  { _id: 'post-9', instagramUrl: 'https://www.instagram.com/p/Dc6PxBUCD3e/', category: 'Wedding', caption: '' },
  { _id: 'post-10', instagramUrl: 'https://www.instagram.com/p/DcYGh8KCD7O/', category: 'Wedding', caption: '' },
  { _id: 'post-11', instagramUrl: 'https://www.instagram.com/p/Db3DKHaCFHT/', category: 'Wedding', caption: '' },
  { _id: 'post-12', instagramUrl: 'https://www.instagram.com/p/Db0j7WOiHqo/', category: 'Wedding', caption: '' },
  { _id: 'post-13', instagramUrl: 'https://www.instagram.com/p/DaM9stFCH9Z/', category: 'Wedding', caption: '' },
  { _id: 'post-14', instagramUrl: 'https://www.instagram.com/p/DaCWvNdiPeW/', category: 'Party Makeup', caption: '' },
  { _id: 'post-15', instagramUrl: 'https://www.instagram.com/p/DZw4kiACL9g/', category: 'Party Makeup', caption: '' },
  { _id: 'post-16', instagramUrl: 'https://www.instagram.com/p/DZri3ESCPGp/', category: 'Party Makeup', caption: '' },
  { _id: 'post-17', instagramUrl: 'https://www.instagram.com/p/DPavWsnkQe0/', category: 'Party Makeup', caption: '' },
  { _id: 'post-18', instagramUrl: 'https://www.instagram.com/p/DQOcTOMiETW/', category: 'Party Makeup', caption: '' },
  { _id: 'post-19', instagramUrl: 'https://www.instagram.com/p/DYrsLjyCPtO/', category: 'Party Makeup', caption: '' },
  { _id: 'post-20', instagramUrl: 'https://www.instagram.com/p/DYwg_J8iFG9/', category: 'Mehndi', caption: '' },
  { _id: 'post-21', instagramUrl: 'https://www.instagram.com/p/DYHHQXaFJ2F/', category: 'Mehndi', caption: '' },
  { _id: 'post-22', instagramUrl: 'https://www.instagram.com/p/DYU-gEmiN2M/', category: 'Mehndi', caption: '' },
  { _id: 'post-23', instagramUrl: 'https://www.instagram.com/p/DX2KaFUiI4M/', category: 'Mehndi', caption: '' },
  { _id: 'post-24', instagramUrl: 'https://www.instagram.com/p/DXn6I5ACFuL/', category: 'Mehndi', caption: '' },
  { _id: 'post-25', instagramUrl: 'https://www.instagram.com/p/DXmV423CFNn/', category: 'Mehndi', caption: '' },
  { _id: 'post-26', instagramUrl: 'https://www.instagram.com/p/DXWcO5ZksA3/', category: 'Nail Art', caption: '' },
  { _id: 'post-27', instagramUrl: 'https://www.instagram.com/p/DXRxsdxCH5g/', category: 'Nail Art', caption: '' },
  { _id: 'post-28', instagramUrl: 'https://www.instagram.com/p/DWmIMW7lNyM/', category: 'Nail Art', caption: '' },
  { _id: 'post-29', instagramUrl: 'https://www.instagram.com/p/DWRgPl8iF4T/', category: 'Nail Art', caption: '' },
  { _id: 'post-30', instagramUrl: 'https://www.instagram.com/p/DWOZyQHiDFH/', category: 'Nail Art', caption: '' },
  { _id: 'post-31', instagramUrl: 'https://www.instagram.com/p/DV6bus2kiIw/', category: 'Nail Art', caption: '' },
  { _id: 'post-32', instagramUrl: 'https://www.instagram.com/p/DVwGNl0iEfb/', category: 'Hair', caption: '' },
  { _id: 'post-33', instagramUrl: 'https://www.instagram.com/p/DVa2JmDiC3-/', category: 'Hair', caption: '' },
  { _id: 'post-34', instagramUrl: 'https://www.instagram.com/p/DVJVMZwiD5-/', category: 'Hair', caption: '' },
  { _id: 'post-35', instagramUrl: 'https://www.instagram.com/p/DVBB8-cCAu-/', category: 'Hair', caption: '' },
  { _id: 'post-36', instagramUrl: 'https://www.instagram.com/p/DUzz3ZICMCD/', category: 'Hair', caption: '' },
  { _id: 'post-37', instagramUrl: 'https://www.instagram.com/p/DUvgjg5CONe/', category: 'Hair', caption: '' },
  { _id: 'post-38', instagramUrl: 'https://www.instagram.com/p/DUqXb8liDMp/', category: 'Saree Draping', caption: '' },
  { _id: 'post-39', instagramUrl: 'https://www.instagram.com/p/DUqWn-_CBcL/', category: 'Saree Draping', caption: '' },
  { _id: 'post-40', instagramUrl: 'https://www.instagram.com/p/DUa13kIiHDU/', category: 'Saree Draping', caption: '' },
  { _id: 'post-41', instagramUrl: 'https://www.instagram.com/p/DUQseVJiP4z/', category: 'Saree Draping', caption: '' },
  { _id: 'post-42', instagramUrl: 'https://www.instagram.com/p/DULL8wHCOtr/', category: 'Saree Draping', caption: '' },
  { _id: 'post-43', instagramUrl: 'https://www.instagram.com/p/DUDp_tZiE8D/', category: 'Saree Draping', caption: '' },
];
