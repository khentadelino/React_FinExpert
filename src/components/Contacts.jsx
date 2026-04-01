import { Phone, Mail, MapPin } from 'lucide-react'

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Let's Discuss Your Finances</h2>
          <p className="text-gray-500 text-sm mb-8">
            Ready to take the first step towards financial clarity? Fill out the form and
            our team will reach out within 24 hours.
          </p>
          <div className="space-y-5">
            {[
              { icon: <Phone size={18} className="text-blue-600" />, label: 'Phone', value: '+1 (555) 123-4567' },
              { icon: <Mail size={18} className="text-blue-600" />, label: 'Email', value: 'contact@finexpert.com' },
              { icon: <MapPin size={18} className="text-blue-600" />, label: 'Office', value: '100 Financial District, Suite 400\nNew York, NY 10005' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="bg-blue-50 p-2.5 rounded-lg shrink-0">{icon}</div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                  <p className="text-sm font-medium whitespace-pre-line">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-7 border border-gray-100">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-500 block mb-1">First Name</label>
              <input type="text" placeholder="John" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Last Name</label>
              <input type="text" placeholder="Doe" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>
          </div>
          <div className="mb-4">
            <label className="text-xs text-gray-500 block mb-1">Email Address</label>
            <input type="email" placeholder="john@company.com" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" />
          </div>
          <div className="mb-4">
            <label className="text-xs text-gray-500 block mb-1">Service Interest</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white">
              <option>Tax Preparation</option>
              <option>Financial Analysis</option>
              <option>Audit Defense</option>
              <option>Bookkeeping</option>
              <option>CFO Services</option>
            </select>
          </div>
          <div className="mb-5">
            <label className="text-xs text-gray-500 block mb-1">Message</label>
            <textarea rows={4} placeholder="How can we help you?" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none" />
          </div>
          <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer">
            Send Message
          </button>
        </div>
      </div>
    </section>
  )
}

export default Contact