import { Link } from 'react-router-dom';
import { Gem, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Gem className="w-8 h-8 text-amber-400" />
              <span className="text-xl font-serif font-bold">Elegance</span>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Discover exquisite earrings crafted with precision and passion. Each piece tells a unique story of elegance and sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/shop?category=studs" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Studs
                </Link>
              </li>
              <li>
                <Link to="/shop?category=hoops" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Hoops
                </Link>
              </li>
              <li>
                <Link to="/shop?category=drops" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Drop Earrings
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-400 hover:text-amber-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-neutral-400">
                <Mail className="w-5 h-5 text-amber-400" />
                <span>support@elegance.com</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400">
                <Phone className="w-5 h-5 text-amber-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-neutral-400">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5" />
                <span>123 Jewelry Lane<br />New York, NY 10001</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-amber-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-amber-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-amber-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Elegance Jewelry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
