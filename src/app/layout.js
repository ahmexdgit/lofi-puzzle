import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Lofi Slide | Relaxing Puzzle Game",
  description: "A calming slide puzzle game with lofi aesthetics",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {/* Noise overlay */}
          <div className="noise-overlay" />

          {/* Background decorations */}
          <div className="vinyl-decoration -bottom-40 -left-40" />
          <div
            className="vinyl-decoration -top-40 -right-40"
            style={{ animationDirection: "reverse" }}
          />

          {/* Main content */}
          <div className="min-h-screen flex flex-col items-center justify-center p-4">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
