// Company contact details and shared links.
// Phone is shown as plain text only: no call or WhatsApp links anywhere on the site.

export const SITE = {
  name: 'EL GHAWY MARITIME',
  email: 'elgahawye9090@gmail.com',
  phone: '+20 103 942 5110',
  location: 'Port Fouad, Egypt',
  copyright: 'Copyright 2026 EL GHAWY MARITIME',
};

export const LINKS = {
  // Plain email link (top bar)
  email: 'mailto:elgahawye9090@gmail.com',
  // "Request a Quote" button, "Get a Quote" banner and footer email
  quote: 'mailto:elgahawye9090@gmail.com?subject=Quote%20request',
  // "Request Spare Parts List" button
  sparePartsList: 'mailto:elgahawye9090@gmail.com?subject=Spare%20parts%20list%20request',
};

// Main menu (navbar) and the Quick Links column in the footer.
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
];

// No LinkedIn page URL was provided yet: this opens a LinkedIn search for the company name.
export const SOCIAL_LINKS = [
  {
    icon: 'facebook',
    href: 'https://www.facebook.com/profile.php?id=61596601170621',
    label: 'EL GHAWY MARITIME on Facebook (opens in a new tab)',
  },
  {
    icon: 'instagram',
    href: 'https://www.instagram.com/gahawye',
    label: 'EL GHAWY MARITIME on Instagram (opens in a new tab)',
  },
  {
    icon: 'linkedin',
    href: 'https://www.linkedin.com/search/results/companies/?keywords=El%20gahawye',
    label: 'EL GHAWY MARITIME on LinkedIn (opens in a new tab)',
  },
];
