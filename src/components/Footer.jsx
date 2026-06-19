import { Mail, Github, Linkedin, Twitter } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    Product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Security', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
    Company: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'GDPR', href: '#' },
    ],
    Resources: [
      { label: 'Documentation', href: '#' },
      { label: 'API Docs', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Support', href: '#' },
    ],
  }

  return (
    <footer className="relative border-t border-slate-800 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Footer Grid */}
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Logo Section */}
          <div className="md:col-span-1">
            <Logo />
            <p className="text-slate-400 text-sm mt-4 leading-relaxed">
              Your AI companion for peak productivity and deep work mastery.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:hello@focusflow.app" className="text-slate-400 hover:text-slate-200 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Link Sections */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-bold mb-4">{category}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-slate-200 transition-colors text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} FocusFlow. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Made with ❤️ for the productivity-obsessed.
          </p>
        </div>
      </div>
    </footer>
  )
}
