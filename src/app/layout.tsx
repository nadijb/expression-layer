import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { IXStoreProvider } from "@/components/providers/ix-store-provider";

const openSans = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IX — Healthcare Intelligence",
  description: "Healthcare Intelligence Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${openSans.className} antialiased`}>
        <IXStoreProvider>{children}</IXStoreProvider>
      </body>
    </html>
  );
}
