import type { Metadata } from 'next';
import './globals.css';

/**
 * Metadata - Cài đặt SEO và thông tin trang web
 * Được sử dụng cho head tag, Open Graph, v.v.
 */
export const metadata: Metadata = {
  title: 'Hello World - Next.js App',
  description: 'A simple Hello World website built with Next.js 14 and pure CSS',
  keywords: ['Next.js', 'React', 'Hello World', 'CSS'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Hello World - Next.js App',
    description: 'A simple Hello World website built with Next.js 14 and pure CSS',
    type: 'website',
    locale: 'vi_VN',
  },
};

/**
 * Root Layout Component
 * 
 * Layout này bao bọc tất cả các trang trong ứng dụng.
 * - Khởi tạo HTML và body
 * - Import globals.css để áp dụng stylesheet toàn cục
 * - Render children (các page/component khác)
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        {/* Meta tag cho character encoding */}
        <meta charSet="utf-8" />
        {/* Viewport meta tag để responsive design */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Favicon (optional) */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {/* Render nội dung trang */}
        {children}
      </body>
    </html>
  );
}
