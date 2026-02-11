import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Braide Paul Kobina | Full-Stack Developer",
  description:
    "Building reliable, scalable, and user-focused web & mobile applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}

