
export const metadata = {
  title: "Next Login App",
  description: "Simple login app"
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
