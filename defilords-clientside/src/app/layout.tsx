import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";



const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});


export const metadata: Metadata = {
  title: "Defi Lords",
  description: "Defilords offers crypto-based borrowing, high-yield investment strategies, and automated blockchain education - all with low fees and capital protection.",  
  icons: {
      icon: "/fav-icon.png"
    },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased w-full min-h-screen bg-[var(--background)] relative`}>
        {children}
      </body>
    </html>
  )
}