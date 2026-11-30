import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yellowstone Bird Host · Snowmobile Guide Training',
  description:
    'Interactive bird identification, NW Wyoming winter lore, and guest storytelling trainer for Yellowstone National Park snowmobile tour guides.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen geyser-backdrop text-slate-100 selection:bg-amber-400/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
