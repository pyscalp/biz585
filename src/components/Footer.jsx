import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

/**
 * Footer component for displaying copyright, navigation links, and contact info.
 */
function Footer() {
  return (
    <footer className="bg-textDark text-white py-8 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold text-secondary mb-4">Baju Pramuka</h3>
          <p className="text-gray-300 text-sm">
            Kualitas terbaik untuk setiap petualangan. Kami menyediakan seragam pramuka yang nyaman dan tahan lama untuk semua tingkatan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-secondary transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/about" className="hover:text-secondary transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-secondary transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-secondary transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <Mail size={18} className="text-secondary" />
              <span>info@bajupramuka.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={18} className="text-secondary" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin size={18} className="text-secondary" />
              <span>Jl. Pramuka No. 123, Jakarta</span>
            </li>
            <li className="flex items-center space-x-2">
              <Globe size={18} className="text-secondary" />
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300">
                Sosial Media
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Baju Pramuka. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;