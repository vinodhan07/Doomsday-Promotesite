import type { Metadata } from "next";
import "./globals.css";
import Toast from "./components/Toast";

export const metadata: Metadata = {
  title: "Avengers: Doomsday — Now In Cinemas | VHX Showcase",
  description:
    "Doctor Doom, Captain America, Thor, Scarlet Witch, Fantastic Four, and X-Men collide in the final incursion. Designed by VHX.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">
        {children}
        <Toast />
      </body>
    </html>
  );
}
