import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ISP Complaint System",
  description: "ISP Complaint System is a platform for submitting and managing complaints related to Internet Service Providers. Users can file complaints, track their status, and receive updates on resolutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} min-h-screen flex flex-col bg-gray-900 text-white antialiased`}>
        <Navbar />
        <div className="flex-1 flex flex-col pt-24">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
