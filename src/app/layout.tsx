import type { Metadata, Viewport } from 'next';
import './globals.css';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import ServiceWorkerRegistrar from '@/components/ServiceWorkerRegistrar';

export const viewport: Viewport = {
  themeColor: '#090d14',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Yellowstone Bird Host · Field Guide & Snowmobile Guide Training',
  description:
    'Offline-ready Yellowstone National Park winter bird field guide, 3-photo species plates, bird calls, and guest storytelling trainer.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'YNP Birds',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var t = localStorage.getItem('ynp-bird-theme-v2');
    if (t === '1990s-blue' || t === '1990s-purple' || t === 'modern') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.setAttribute('data-theme', 'modern');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'modern');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="modern" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen text-slate-100">
        {children}
        <ServiceWorkerRegistrar />
        <ThemeSwitcher />
      </body>
    </html>
  );
}
