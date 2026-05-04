import type { Metadata } from "next";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kanban board",
  description: "Kanban board app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-dvh flex-col font-sans"
        suppressHydrationWarning
      >
        <AntdRegistry>
          <div className="flex min-h-0 flex-1 flex-col">
            <AppProviders>
              <AppShell>{children}</AppShell>
            </AppProviders>
          </div>
        </AntdRegistry>
      </body>
    </html>
  );
}
