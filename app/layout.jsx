import "./globals.css";
import "./desktop.css";
export const metadata = {
  title: "RE:MOVE — רפידות ליום ארוך",
  robots: { index: false, follow: false },
};
export default function Layout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
