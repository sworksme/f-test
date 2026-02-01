import { Zap, Phone, Mail, ArrowRight, Heart } from 'lucide-react';

const services = [
  'CCTV & Security Systems',
  'Lighting Installation',
  'Power Socket Outlets',
  'Home Smart Systems',
  'Safety Inspections',
  'General Electrical Work',
];

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Zap className="w-7 h-7 text-yellow-400" />
              </div>
              <div>
                <span className="text-xl font-bold text-white block">DENNISON</span>
                <span className="text-xs text-blue-400 font-medium tracking-widest">ELECTRICAL SERVICES</span>
              </div>
            </a>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Your local electrician providing friendly, reliable and punctual electrical installation services. 
              From CCTV to smart home systems, we're here for all your electrical needs.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="tel:+447340556353" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                <Phone className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">+44 7340 556353</span>
              </a>
              <a href="mailto:dennison.electrics@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                <Mail className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                <span>dennison.electrics@gmail.com</span>
              </a>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:scale-105 transition-all duration-300"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  Contact
                </a>
              </li>
              <li>
                <a href="tel:+447340556353" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full group-hover:bg-yellow-400 transition-colors" />
                  Call Now
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm flex items-center gap-1">
              © {new Date().getFullYear()} Dennison Electrical Services. Made with 
              <Heart className="w-4 h-4 text-red-500 fill-red-500" /> 
              for our customers.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="tel:+447340556353"
                className="text-gray-500 hover:text-yellow-400 transition-colors text-sm font-medium"
              >
                +44 7340 556353
              </a>
              <span className="text-gray-700">|</span>
              <a
                href="mailto:dennison.electrics@gmail.com"
                className="text-gray-500 hover:text-blue-400 transition-colors text-sm"
              >
                dennison.electrics@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
