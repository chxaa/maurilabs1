import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold text-white">MauriLabs</span>
            </div>
            <p className="text-slate-400 text-sm">
              Professional websites built fast with modern design. Helping businesses grow online.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-slate-400 text-sm">Website Design</li>
              <li className="text-slate-400 text-sm">Business Websites</li>
              <li className="text-slate-400 text-sm">E-commerce</li>
              <li className="text-slate-400 text-sm">Landing Pages</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-blue-400" />
                <a href="tel:+23059167630" className="hover:text-blue-400 transition-colors">
                  +230 59167630
                </a>
              </li>
              <li className="flex items-center space-x-2 text-slate-400 text-sm">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href="mailto:chagen.moorghen01@gmail.com" className="hover:text-blue-400 transition-colors break-all">
                  chagen.moorghen01@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} MauriLabs Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}