import "./globals.css";

export const metadata = {
  title: "Gigetto • Quiz & Minigames (Gemini Flash)",
  description: "Quiz e mini-giochi sempre diversi generati con Gemini Flash. Gigetto e Gigetta ti sfidano ogni giorno.",
  applicationName: "Gigetto",
  manifest: "/manifest.webmanifest",
  themeColor: "#0b1220",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Gigetto" },
  icons: {
    icon: [{ url: "/icons/icon-192.png" }, { url: "/icons/icon-512.png" }],
    apple: [{ url: "/icons/icon-192.png" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0b1220",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
