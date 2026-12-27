import "./globals.css"
import { roboto } from "@/lib/fonts"
import Navbar from "@/components/MainLayout/Navbar"
import { ThemeProvider } from "next-themes"

export const metadata = {
  title: "Bracia Bien",
  description: "bielizna skarpetki pizamy",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // scroll-pt keeps "/#about" from hiding under the sticky navbar
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      className="scroll-smooth scroll-pt-(--nav-height)"
      suppressHydrationWarning
    >
      <body className={roboto.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
