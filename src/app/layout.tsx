import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './globals.css';

// Inter for body text, Source Serif 4 for headings: a quiet, readable
// pairing. next/font self-hosts both at build time.
const inter = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-sans', display: 'swap' });
const serif = Source_Serif_4({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const SITE_URL = 'https://kyle-thoughts.vercel.app';
const SITE_TITLE = 'Kyle Dang';
const SITE_DESCRIPTION =
  'Kyle Dang, Computer Engineering student at Drexel University: digital hardware in Verilog and competitive programming.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    images: ['/profile.jpg'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION, images: ['/profile.jpg'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1216' },
  ],
};

// Runs before first paint: marks that JS is on (so content only hides for
// the scroll-in animation when the script that reveals it can run) and
// applies the saved theme, or the system one, so dark mode never flashes.
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
