import "./globals.css";

export const metadata = {
  title: "Hope Surrogacy: Monthly Marketing Report",
  description: "Monthly social, website and Google Ads report by Niche Finder Marketing",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
