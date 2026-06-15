import type { Metadata } from "next";
import { Inter, Public_Sans } from "next/font/google";
import "./globals.css";
import QueryProvider from "./providers/QueryProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/core/auth/AuthProvider";
import SessionTimeout from "@/components/SessionTimeout";
import SessionEnforcement from "@/components/SessionEnforcement";
import { SignalRProvider } from "@/core/realtime/SignalRProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-public-sans",
});
// ... metadata ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${publicSans.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider>
            <AuthProvider>
                <SignalRProvider>
                    <SessionTimeout />
                    <SessionEnforcement />
                    <QueryProvider>
                        {children}
                    </QueryProvider>
                </SignalRProvider>
            </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "EDC Solve - Clinical Trial Data Management",
  description: "The next-generation EDC platform that makes clinical trial management feel like magic.",
};

