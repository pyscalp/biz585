import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Home, Info, Package, Image, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Navbar component for site navigation.
 * Includes a responsive design with a mobile menu.
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Beranda', path: '/', icon: Home },
    { name: 'Tentang Kami', path: '/about', icon: Info },
    { name: 'Layanan', path: '/services', icon: Package },
    { name: 'Galeri', path: '/gallery', icon: Image },
    { name: 'Kontak', path: '/contact', icon: Mail },
  ];

  return (
    <nav className="bg-primary text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-secondary">
          Baju Pramuka
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `hover:text-secondary transition-colors duration-300 ${
                  isActive ? 'nav-link-active' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={toggleMenu} aria-label="Toggle navigation menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-primary absolute top-full left-0 w-full shadow-lg pb-4"
        >
          <div className="flex flex-col items-center space-y-4 pt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-2 text-lg hover:text-secondary transition-colors duration-300 ${
                    isActive ? 'nav-link-active' : ''
                  }`
                }
              >
                <link.icon size={20} />
                <span>{link.name}</span>
              </NavLink>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;