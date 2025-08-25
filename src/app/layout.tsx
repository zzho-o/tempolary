import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import ClientLayout from "@/components/layout/ClientLayout";
import { Toaster } from "sonner";
import { PermissionGuard } from "@/guard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "한양대학교 LXP 플랫폼",
  description: "한양대학교 LXP 플랫폼",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-pretendard antialiased`}>
        <Providers>
          <ClientLayout>
            <PermissionGuard>{children}</PermissionGuard>
          </ClientLayout>
        </Providers>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
