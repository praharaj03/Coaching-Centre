import type { Metadata, Viewport } from "next";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";
import { AuthProvider } from '../contexts/AuthContext';
import { RecordsProvider } from '../contexts/RecordsContext';

export const metadata: Metadata = {
  title: "Future Foundation - Excellence in Education",
  description: "Build strong foundations with focused teaching, personal guidance, and preparation for school, boards, JEE, and NEET at Future Foundation.",
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#101714' };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <AuthProvider>
          <RecordsProvider>{children}</RecordsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
