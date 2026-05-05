import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Fernanda López Coach - Te acompaño en tu vuelo",
  description:
    "Acompañamiento emocional especializado en expatriación y transformación vital. Herramientas prácticas y espacio seguro para reconectar con tu identidad y bienestar.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfairDisplay.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
