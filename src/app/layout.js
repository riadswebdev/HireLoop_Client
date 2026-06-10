import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import AppNavbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

const InterFont = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Hireloop",
    template: "%s | Hireloop",
  },
  description:
    "Hireloop — Hire and hire smarter. A starter template for Next.js projects.",
  openGraph: {
    siteName: "Hireloop",
    title: "Hireloop — Hire and hire smarter",
    description: "A starter template for Next.js projects.",
    url: "https://hireloop.example",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hireloop — hire smarter",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      data-theme="dark"
      lang="en"
      className={`${InterFont.className} dark h-full antialiased`}
    >
      <body className="min-h-full flex  flex-col">
        <AppNavbar />
        {children}
        <Footer />
        <Toaster/>
      </body>
    </html>
  );
}
