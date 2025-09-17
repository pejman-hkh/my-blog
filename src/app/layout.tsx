import type { Metadata } from "next";
import "./globals.css";
import { BaseUrl } from "@/utils/constants";


export const metadata: Metadata = {
  title: {
    default: 'وبلاگ شخصی پژمان خالقی',
    template: '%s | PEJI'
  },
  description: 'وبلاگ شخصی پژمان خالقی',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png'
  },
  openGraph: {
    siteName: 'AYAFLIX',
    locale: 'fa_IR',
    type: 'website',
    url: BaseUrl,
  },
  twitter: {
    card: 'summary_large_image'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body dir="rtl" className="bg-gray-100 text-gray-800">
        {children}
      </body>
    </html>
  );
}
