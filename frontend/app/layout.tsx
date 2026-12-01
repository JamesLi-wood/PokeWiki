import type { Metadata } from "next";
import { Asap } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ReactQueryProvider from "@/providers/reactQueryProvider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "./globals.css";

const lato = Asap({
  variable: "--font-asap",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "PokeWiki",
  description:
    "A comprehensive Pokémon encyclopedia. Browse National and Regional Pokédexes across multiple game generations, or explore the complete collection of 1,025+ Pokémon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} h-full antialiased`}>
      <body className="flex flex-col gap-4">
        <Analytics />
        <ReactQueryProvider>
          <MantineProvider>
            <Header />
            <Notifications />
            <main className="flex-1">{children}</main>
            <Footer />
          </MantineProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
