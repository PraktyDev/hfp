import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Host Family Project | Chapel of the Resurrection, UI",
  description: "A ministry of the Women's Fellowship — connecting students with Christian host families for mentorship, guidance, and lasting bonds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-[#1e1f22]">
        <Navbar />
        <div className="flex-1 flex flex-col items-stretch">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
