import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { createClient } from "@/utils/supabase/server";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXUS | Developer Hub",
  description: "Where Code Connects Developers",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Bypass auth for now
  // const supabase = await createClient();
  // const { data: { user } } = await supabase.auth.getUser();
  const mockUser = {
    id: "mock-123",
    email: "test@example.com",
    user_metadata: { username: "demo_user", full_name: "Demo User" },
  } as any;

  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar user={mockUser} />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
