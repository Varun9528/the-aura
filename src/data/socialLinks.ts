export type SocialIconKey =
  | 'instagram'
  | 'facebook'
  | 'pinterest'
  | 'youtube'
  | 'whatsapp'
  | 'maps'
  | 'website'
  | 'snapchat'
  | 'x'
  | 'threads';

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  description: string;
  url: string;
  icon: SocialIconKey;
  enabled: boolean;
  displayOrder: number;
}

export interface BoutiqueSocialConfig {
  brandName: string;
  submark: string;
  tagline: string;
  heading: string;
  subtitle: string;
}

export const BOUTIQUE_SOCIAL_INFO: BoutiqueSocialConfig = {
  brandName: 'THE AURA',
  submark: "WOMEN'S BOUTIQUE",
  tagline: 'Where Elegance Finds Its Form.',
  heading: 'CONNECT WITH THE AURA.',
  subtitle:
    'Official social channels, seasonal lookbooks, and direct styling assistance from THE AURA boutique.',
};

/**
 * Configurable social links for THE AURA (/social).
 * Populate `url` and set `enabled: true` once an official channel is ready.
 * Disabled or empty links remain safely non-navigable.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Editorial Lookbooks & Daily Style',
    description: 'Campaign photography, styling reels, and new seasonal arrivals.',
    url: '',
    icon: 'instagram',
    enabled: false,
    displayOrder: 1,
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    label: 'Boutique Styling Concierge',
    description: 'Connect directly for silhouette guidance, sizing notes, and availability.',
    url: '',
    icon: 'whatsapp',
    enabled: false,
    displayOrder: 2,
  },
  {
    id: 'pinterest',
    platform: 'Pinterest',
    label: 'Drapes & Silhouette Moodboards',
    description: 'Curated colour palettes, saree drapes, and bridal inspiration.',
    url: '',
    icon: 'pinterest',
    enabled: false,
    displayOrder: 3,
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    label: 'Boutique Community & Previews',
    description: 'Seasonal edits, trunk show notices, and festive announcements.',
    url: '',
    icon: 'facebook',
    enabled: false,
    displayOrder: 4,
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    label: 'Campaign Films & Fabric Studies',
    description: 'Movement studies in silk, organza, linen, and handloom weaves.',
    url: '',
    icon: 'youtube',
    enabled: false,
    displayOrder: 5,
  },
  {
    id: 'maps',
    platform: 'Google Maps / Store Location',
    label: 'Visit THE AURA Boutique',
    description: 'Directions and boutique visiting hours once address is published.',
    url: '',
    icon: 'maps',
    enabled: false,
    displayOrder: 6,
  },
  {
    id: 'website',
    platform: 'Official Website',
    label: 'Digital Boutique Showroom',
    description: 'Browse our complete womenswear collections and editorial edits.',
    url: '',
    icon: 'website',
    enabled: false,
    displayOrder: 7,
  },
  {
    id: 'snapchat',
    platform: 'Snapchat',
    label: 'Atelier Moments',
    description: 'Behind-the-scenes styling previews and fitting notes.',
    url: '',
    icon: 'snapchat',
    enabled: false,
    displayOrder: 8,
  },
  {
    id: 'threads',
    platform: 'Threads',
    label: 'Style Journal Notes',
    description: 'Short notes on seasonal textures and contemporary silhouettes.',
    url: '',
    icon: 'threads',
    enabled: false,
    displayOrder: 9,
  },
  {
    id: 'x',
    platform: 'X / Twitter',
    label: 'Boutique Dispatches',
    description: 'Announcements for new capsule releases and private previews.',
    url: '',
    icon: 'x',
    enabled: false,
    displayOrder: 10,
  },
];
