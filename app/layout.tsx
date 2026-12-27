import "./globals.css"
import { roboto } from "@/lib/fonts"
import Navbar from "@/components/MainLayout/Navbar"
import { ThemeProvider } from "@/components/MainLayout/ThemeProvider"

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
      className="scroll-smooth scroll-pt-22 md:scroll-pt-13"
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
