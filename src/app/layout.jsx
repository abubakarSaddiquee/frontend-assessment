import ThemeRegistry from './ThemeRegistry';
import Navbar from '@/components/layout/Navbar';

export const metadata = {
  title: 'ShopVerse | Discover Amazing Products',
  description: 'A beautiful product listing app built with Next.js and Material UI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, background: '#F0F2FF' }}>
        <ThemeRegistry>
          <Navbar />
          <main style={{ paddingTop: '72px', minHeight: '100vh' }}>
            {children}
          </main>
        </ThemeRegistry>
      </body>
    </html>
  );
}
