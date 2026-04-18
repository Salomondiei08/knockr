import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "Knockr — AI Video Leads for Tradespeople",
  description: "Generate personalized AI video pitches for property leads",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" className="dark">
        <body className="bg-slate-950 text-slate-100 font-sans antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
