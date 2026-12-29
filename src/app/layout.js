import "./globals.css";
import Providers from "@/components/common/providers";
import ServiceWorkerRegister from "@/components/common/ServiceWorkerRegister";
import siteConfig from "@/config/siteConfig";

export const viewport = {
  themeColor: "#0D47A1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.description.en,
  icons: {
    icon: [
      {
        url: siteConfig.assets.favicon16 || siteConfig.assets.favicon,
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: siteConfig.assets.favicon32 || siteConfig.assets.favicon,
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: siteConfig.assets.appleTouchIcon,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AIM Habiganj",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <head>
        <link
          rel="preload"
          href={siteConfig.assets.fonts.bornomalaRegular}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={siteConfig.assets.fonts.bornomalaBold}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={siteConfig.assets.fonts.ubuntuSans}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-surface-dark text-text-body">
        <ServiceWorkerRegister />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
