import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GLV Solutions | First Aid, Safety & Janitorial Supplies in Michigan",
  description:
    "GLV Solutions is a Michigan owned and operated first aid, safety, and janitorial supply company with 20 years of experience and a customer-service-first approach.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
