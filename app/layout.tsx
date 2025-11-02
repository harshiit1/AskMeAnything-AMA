import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export const metadata: Metadata = {
  title: "AMA",
  description: "Ask About Me",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
