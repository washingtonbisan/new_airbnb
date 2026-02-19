import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "../context/ThemeContext";
import { UserProvider } from "../context/UserContext";
import { WishlistProvider } from "../context/WishlistContext";
import { BookingProvider } from "../context/BookingContext";
import { ToastProvider } from "../context/ToastContext";
import Navigation from "../components/Layout/Navigation";
import Footer from "../components/Layout/Footer";
import Toast from "../components/shared/Toast";
import ErrorBoundary from "../components/shared/ErrorBoundary";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Airbnb Experience Platform",
  description: "Find the perfect place to stay, anywhere in the world",
  keywords: "airbnb, vacation rental, travel, booking, accommodation",
  authors: [{ name: "Airbnb Experience Team" }],
  openGraph: {
    title: "Airbnb Experience Platform",
    description: "Find the perfect place to stay, anywhere in the world",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ErrorBoundary>
          <ThemeProvider>
            <UserProvider>
              <WishlistProvider>
                <BookingProvider>
                  <ToastProvider>
                    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                      <Navigation />
                      <main className="flex-grow">{children}</main>
                      <Footer />
                      <Toast />
                    </div>
                  </ToastProvider>
                </BookingProvider>
              </WishlistProvider>
            </UserProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
