import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chrome Extension Bloat Detector – Monitor & Alert on Unwanted Browser Changes",
  description: "Track browser modifications, extension installations, and resource usage changes. Get alerted to unauthorized or bloated additions in real time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="adc15cee-8d6d-45f2-b5c9-9271ec4cdcf1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
