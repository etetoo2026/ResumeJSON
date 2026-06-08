import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ResumeJSON",
  description: "JSON-driven resume renderer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
