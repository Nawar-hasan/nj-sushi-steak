import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'),
  title: { default: 'N&J Sushi & Steak', template: '%s | N&J Sushi & Steak' },
  description: 'N&J Sushi & Steak — premium casual sushi, steak, signature shrimp and coffee in Safita.',
  applicationName: 'N&J Sushi & Steak',
  category: 'restaurant',
  creator: 'N&J',
  publisher: 'N&J Sushi & Steak',
  formatDetection: { email:false, address:false, telephone:false }
};

export const viewport: Viewport = { themeColor:'#0d0d0f', colorScheme:'dark' };

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="ar" suppressHydrationWarning><body>{children}<Analytics/></body></html>;
}
