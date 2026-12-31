import "./globals.css";

export const metadata = { title: "ঐক্যের বন্ধন জগদ্ধাত্রী পুজো কমিটি" };

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        {/* FONTS (same as the original page) */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tiro+Bangla:ital@0;1&family=Noto+Serif+Bengali:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
