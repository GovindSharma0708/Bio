import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Govind Portfolio",
  description: "Govind's portfolio website"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-zinc-100 antialiased`}>{children}</body>
    </html>
  );
}
