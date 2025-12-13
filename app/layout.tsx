import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "رائد الاتصالات والابتكار الرقمي في الكويت - روابط حيوية",
  description: "زين الكويت - رائد الاتصالات والابتكار الرقمي في الكويت. جميع روابطنا في مكان واحد.",
  keywords: "زين الكويت, Zain Kuwait, اتصالات, انترنت, باقات, خدمة العملاء",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "رائد الاتصالات والابتكار الرقمي  ",
    description: "رائد الاتصالات والابتكار الرقمي في الكويت",
    type: "website",
    locale: "ar_KW",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
      </body>
    </html>
  )
}
