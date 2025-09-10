import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Akif Ullah - Fullstack Developer',
  description: 'Motivated and skilled Junior Full-Stack Developer creating innovative web applications with modern technologies.',
  keywords: 'fullstack developer, web developer, React, Laravel, JavaScript, HTML, CSS, Bootstrap',
  author: 'Akif Ullah',
  openGraph: {
    title: 'Akif Ullah - Fullstack Developer',
    description: 'Motivated and skilled Junior Full-Stack Developer creating innovative web applications.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}