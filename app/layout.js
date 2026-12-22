import './globals.css';

export const metadata = {
  title: 'Lipaz Nussen | Portfolio',
  description: 'Operations, Technology & Management — Portfolio',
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
