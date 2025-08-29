import { Plus_Jakarta_Sans, Bebas_Neue } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Layout from "../components/layout/Layout";
import "./globals.css";
import ReduxProvider from "@/providers/ReduxProviders";
import TanStackProviders from "@/providers/TanStackProviders";
import { Suspense } from "react";
import Loader from "@/components/core/Loader";
import AOSProvider from "@/components/AOSProvider";

const plus_jakarta_sans = Plus_Jakarta_Sans({
  variable: "--plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const bebas_neue = Bebas_Neue({
  variable: "--bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  title: "iDIGITIZE4U",
  description: "Number one embroidery digitizing service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${plus_jakarta_sans.variable} ${bebas_neue.variable}`}>
        <AOSProvider />
        <TanStackProviders>
          <ReduxProvider>
            <Layout>
              <Suspense fallback={<Loader className="py-40" />}>
                {children}
              </Suspense>
              <Toaster />
            </Layout>
          </ReduxProvider>
        </TanStackProviders>
      </body>
    </html>
  );
}
