// app/layout.tsx
import './globals.css'
import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import ClientWrapper from '../components/ClientWrapper'
import ClientToaster from '@/components/ui/ClientToaster'
import Script from 'next/script'

const outfit = Outfit({
  subsets: ['latin', 'latin-ext'],
})

export const metadata: Metadata = {
  title:       'Rielverse',
  description: 'Insurance Agency Management Interface',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
            <head>
        {/* PayWay modal CSS
        <link
          rel="stylesheet"
          href="https://checkout.payway.com.kh/checkout-popup.html?file=css"
        /> */}
      </head>
      <body className={`${outfit.className} antialiased`}>
 
        {/* jQuery BEFORE the plugin */}
        <Script
          id="jquery"
          src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"
          strategy="beforeInteractive"
        />
        <Script
          id="payway-plugin"
          src="https://checkout.payway.com.kh/plugins/checkout2-0.js"
          strategy="afterInteractive"
        />
        <ClientToaster />
        <ClientWrapper>
          {children}
        </ClientWrapper>
          {/* {children} */}
      </body>
    </html>
  )
}
