import type { Metadata } from 'next';
import './globals.css';
import ThemeSwitcher from '@/components/ThemeSwitcher';

export const metadata: Metadata = {
  title: 'Yellowstone Bird Host · Snowmobile Guide Training',
  description:
    'Interactive bird identification, NW Wyoming winter lore, and guest storytelling trainer for Yellowstone National Park snowmobile tour guides.',
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var t = localStorage.getItem('ynp-bird-theme-v1');
    if (t === '1990s-blue' || t === '1990s-purple' || t === 'modern') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.setAttribute('data-theme', '1990s-blue');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', '1990s-blue');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="1990s-blue" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen text-slate-100">
        {children}
        <ThemeSwitcher />
      </body>
    </html>
  );
}
