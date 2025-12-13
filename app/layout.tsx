import type { Metadata } from "next";
import "./globals.css";
import StickyFooter from "../components/StickyFooter";



export const metadata: Metadata = {
  title: "STEFAN T | Web Design & Development",
  description: "Developed by Stefan Traciu",
  icons: {
    icon: "/logo2.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased`}>
        {children}
        <StickyFooter />
      </body>
    </html>
  );
}
