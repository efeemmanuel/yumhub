const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'TikTok', href: '#' },
]

function Footer() {
  return (
    <footer className="bg-zinc-900 text-white px-6 md:px-10 py-12">

      {/* Top divider with logo */}
      <div className="border-t border-zinc-800 pt-12 flex flex-col items-center gap-8">

        {/* Giant logo */}
        <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
          Yum<span className="text-yellow-500">Hub</span>
        </h2>

        {/* Social links */}
        <div className="flex items-center gap-8">
          {socialLinks.map(link => (
            
            <a
              key={link.label}
              href={link.href}
              className="text-gray-500 text-sm uppercase tracking-widest hover:text-yellow-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full border-t border-zinc-800"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            © 2026 YumHub. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            Crafted with passion in Lagos, Nigeria.
          </p>
        </div>

      </div>

    </footer>
  )
}

export default Footer