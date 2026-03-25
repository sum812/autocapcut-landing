import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AICoachTools — Bộ công cụ AI tự động hóa cho Content Creator",
  description:
    "Bộ công cụ AI giúp content creator Việt Nam tối ưu workflow: tự động export CapCut, tạo metadata SEO YouTube, quản lý affiliate và nhiều hơn nữa.",
  openGraph: {
    title: "AICoachTools — Bộ công cụ AI tự động hóa cho Content Creator",
    description:
      "Bộ công cụ AI giúp content creator tối ưu workflow: export CapCut, SEO YouTube, affiliate.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
