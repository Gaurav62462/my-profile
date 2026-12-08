'use client'
import "./globals.css";
import MetadataLayout from "./metaDataLayout";
import Providers from "@/components/Providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <MetadataLayout>
      <Providers>
        {children}
      </Providers>
      </MetadataLayout>
  );
}