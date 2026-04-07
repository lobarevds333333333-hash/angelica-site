import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/features/sidebar/components/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { GlobalModals } from "@/components/providers/GlobalModals";

export const metadata: Metadata = {
  title: "Angelica AI — юридический AI-ассистент",
  description: "B2B Legal Tech AI Assistant — интеллектуальный помощник для юристов",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning className="antialiased light">
      <body className="h-screen w-screen overflow-hidden flex">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
        <GlobalModals />
      </body>
    </html>
  );
}
