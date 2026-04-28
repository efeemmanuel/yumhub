import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-black text-white px-10 py-5 sticky top-0 z-50">

      <div className="flex items-center justify-between">

        <a href="#home" className="text-yellow-500 text-2xl font-bold">
          YumHub
        </a>

        <ul className="hidden lg:flex gap-8 text-sm">
          {navLinks.map(link => (
            <li key={link.label}>
              <a href={link.href} className="hover:text-yellow-400 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white text-2xl focus:outline-none cursor-pointer"
        >
          {isOpen ? '✕' : '☰'}
        </button>

      </div>

      {isOpen && (
        <ul className="lg:hidden flex flex-col gap-4 mt-6 text-sm border-t border-zinc-800 pt-6">
          {navLinks.map(link => (
            <li key={link.label}>
              
               <a href={link.href}
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

    </nav>
  )
}

export default Navbar