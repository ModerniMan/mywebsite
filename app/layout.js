import './globals.css';

export const metadata = {
  title: 'Lipaz Nussen | CV',
  description: 'Lipaz Nussen — Operations, Technology & Management Resume / CV',
  openGraph: {
    title: 'Lipaz Nussen | CV',
    description: 'Operations, Technology & Management — Resume & Technical Projects',
    type: 'profile',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
