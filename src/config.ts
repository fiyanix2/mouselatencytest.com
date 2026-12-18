export const site = {
  name: 'Mouse Latency Test',
  domain: 'mouselatencytest.com',
  url: 'https://mouselatencytest.com',
  email: 'support@mouselatencytest.com',
  tagline: 'Measure your mouse click latency, polling rate, and responsiveness in milliseconds — free, instant, and 100% in your browser.',
  lastUpdated: 'December 7, 2026',
};

export interface NavLink {
  label: string;
  href: string;
  /** Hidden from the desktop bar on medium screens where the row gets tight. */
  wide?: boolean;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Tools', href: '/tools' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy', wide: true },
  { label: 'Disclaimer', href: '/disclaimer', wide: true },
];
