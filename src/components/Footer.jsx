import { Calculator } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-14 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 mb-10 md:grid  md:grid-cols-4 md:gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-3">
            <Calculator size={18} />
            <span className="font-semibold">FinExpert</span>
          </div>
          <p className="text-xs leading-relaxed">
            Professional accounting services you can trust. Helping businesses grow since 2008.
          </p>
        </div>

        {[
          { title: 'Services', links: ['Tax Planning', 'Bookkeeping', 'Audit Support', 'Payroll'] },
          { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
          { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
        ].map(({ title, links }) => (
          <div key={title}>
            <p className="text-white text-sm font-medium mb-3">{title}</p>
            <ul className="space-y-2 text-xs">
              {links.map(l => (
                <li key={l}><a href="#" className="hover:text-white transition">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800 pt-6 text-center text-xs">
        © 2026 FinExpert Accounting. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer