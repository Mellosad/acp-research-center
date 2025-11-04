import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Layout from '@/components/layout/Layout'
import { GA_TRACKING_ID } from '@/lib/gtag'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'ACP 비영리단체',
    template: '%s | ACP 비영리단체'
  },
  description: 'ACP 비영리단체 공식 웹사이트. 더 나은 세상을 위한 변화의 시작.',
  keywords: ['비영리', '단체', 'ACP', '사회공헌', '자원봉사', '교육', '지원'],
  authors: [{ name: 'ACP 비영리단체' }],
  creator: 'ACP 비영리단체',
  publisher: 'ACP 비영리단체',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://acp.org',
    siteName: 'ACP 비영리단체',
    title: 'ACP 비영리단체',
    description: '더 나은 세상을 위한 변화의 시작',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@acp_nonprofit',
    creator: '@acp_nonprofit',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://acp.org',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        {/* Google Analytics */}
        {GA_TRACKING_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <Script
              id="gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_TRACKING_ID}', {
                    page_location: window.location.href,
                    page_title: document.title
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={inter.className}>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}
