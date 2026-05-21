import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'
import { BookOpen, GraduationCap, Menu, X } from 'lucide-react'
import { useState } from 'react'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'LearnPath — Online Learning Platform' },
      {
        name: 'description',
        content:
          'High-quality courses and interactive lessons designed to help you gain valuable skills from anywhere in the world.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-black text-xl text-indigo-600">
          <GraduationCap size={26} />
          LearnPath
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="/#features" className="hover:text-indigo-600 transition-colors">Features</a>
          <a href="/#courses" className="hover:text-indigo-600 transition-colors">Courses</a>
          <a href="/#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          <Link to="/faq" className="hover:text-indigo-600 transition-colors">FAQ</Link>
          <a
            href="#pricing"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Get Started
          </a>
        </nav>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t px-4 py-4 flex flex-col gap-4 text-sm font-medium bg-white">
          <a href="/#features" onClick={() => setOpen(false)}>Features</a>
          <a href="/#courses" onClick={() => setOpen(false)}>Courses</a>
          <a href="/#pricing" onClick={() => setOpen(false)}>Pricing</a>
          <Link to="/faq" onClick={() => setOpen(false)}>FAQ</Link>
          <a
            href="#pricing"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-center"
            onClick={() => setOpen(false)}
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Nav />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
