import "./globals.css";

const metadata = {
  title: "School Dashboard",
  description: "Admission System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}