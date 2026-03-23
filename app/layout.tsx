import type { Metadata } from "next"
import "./globals.css"
import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: { default: "QuickCalc — Free UK Financial Calculators", template: "%s | QuickCalc" },
  description: "Free UK financial calculators. Take-home pay, mortgage, stamp duty, loan, savings. No sign-up needed.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main style={{ minHeight: "100vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
