import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://ryhar.my.id"),
  title: {
    default: "Muhammad Fahri | Portfolio",
    template: "%s | Muhammad Fahri",
  },
  description: "Personal portfolio of Muhammad Fahri. Back-End Developer & UI/UX Designer, Informatics undergraduate at Diponegoro University.",
  keywords: ["Muhammad Fahri", "Fahri", "Portfolio", "Back-End Developer", "UI/UX Designer", "Web Development", "Golang", "Laravel", "Vue.js", "Node.js"],
  authors: [{ name: "Muhammad Fahri" }],
  creator: "Muhammad Fahri",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: "Muhammad Fahri | Portfolio",
    description: "Personal portfolio of Muhammad Fahri. Back-End Developer & UI/UX Designer, Informatics undergraduate at Diponegoro University.",
    siteName: "Muhammad Fahri Portfolio",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Fahri Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Fahri | Portfolio",
    description: "Personal portfolio of Muhammad Fahri. Back-End Developer & UI/UX Designer, Informatics undergraduate at Diponegoro University.",
    images: ["/images/hero.jpg"],
    creator: "@Fahrimuh21",
  },
  icons: {
    icon: "/images/hero.jpg",
    shortcut: "/images/hero.jpg",
    apple: "/images/hero.jpg",
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ZbLhiilDbtLDyIx5eH6Jeoe1jPkXNKId-LhXG1HhLWA",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}

