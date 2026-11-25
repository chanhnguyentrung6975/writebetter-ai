import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "WriteBetter AI", description: "An English writing assistant" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
