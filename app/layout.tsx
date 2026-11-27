import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AuthProvider } from "../components/AuthContext";

const ORIGIN = "https://codesleeps.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(`${ORIGIN}/BurkinaFasoHub`),
  title: "Burkina Faso Diaspora",
  description:
    "Networking, information, culture, education, technology, news, and a small shop for the Burkina Faso diaspora.",
  alternates: { canonical: `${ORIGIN}/BurkinaFasoHub/` },
  icons: {
    icon: [
      { url: "/BurkinaFasoHub/favicon.ico" },
      { url: "/BurkinaFasoHub/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/BurkinaFasoHub/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/BurkinaFasoHub/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    title: "Burkinabè Diaspora Hub",
    description:
      "Networking, culture, education, technology & a small shop for the Burkina Faso diaspora.",
    url: `${ORIGIN}/BurkinaFasoHub/`,
    siteName: "Burkina Faso Diaspora",
    locale: "en_GB",
    images: [
      {
        url: `${ORIGIN}/BurkinaFasoHub/og-share.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Burkinabè Diaspora Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Burkinabè Diaspora Hub",
    description:
      "Networking, culture, education, technology & a small shop for the Burkina Faso diaspora.",
    images: [`${ORIGIN}/BurkinaFasoHub/og-share.jpg`],
  },
  other: {
    "og:image:secure_url": `${ORIGIN}/BurkinaFasoHub/og-share.jpg`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 container-responsive py-8">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
