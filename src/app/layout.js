import "./globals.css";

export const metadata = {
  title: "Little Coder Curriculum",
  description: "A 6-week coding adventure for 7-year-olds",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
