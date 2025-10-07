import "./globals.css";

export const metadata = {
  title: "Asialive88",
  description: "Landing Page Asialive88",
  robots: { index: false } // noindex untuk SEO safety
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
