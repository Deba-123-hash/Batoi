import { Link, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-dark-700 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-primary-500">
            <BookOpen className="h-6 w-6" />
            <span className="font-display font-bold text-lg text-dark-900 dark:text-white tracking-tight">
              Batoi SIP Hub
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "transition-colors hover:text-primary-500",
                  location.pathname === link.path ? "text-primary-500" : "text-dark-700 dark:text-gray-300"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-dark-700 dark:text-gray-300 hover:text-primary-500 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/login" className="text-sm font-medium text-dark-700 dark:text-gray-300 hover:text-primary-500 transition-colors">
              Log in
            </Link>
            <Link to="/booking" className="text-sm font-medium bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Book Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-dark-700 dark:text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 dark:border-dark-700 bg-white dark:bg-dark-900 px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-sm font-medium text-dark-700 dark:text-gray-300 hover:text-primary-500"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3 border-t border-gray-100 dark:border-dark-700">
               <div className="flex items-center justify-between px-4 py-2">
                 <span className="text-sm font-medium text-dark-700 dark:text-gray-300">Theme</span>
                 <button
                   onClick={toggleTheme}
                   className="p-2 text-dark-700 dark:text-gray-300 hover:text-primary-500 transition-colors rounded-lg border border-gray-200 dark:border-dark-700"
                   aria-label="Toggle theme"
                 >
                   {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                 </button>
               </div>
               <Link to="/login" className="text-center text-sm font-medium text-dark-700 dark:text-gray-300 border border-gray-200 dark:border-dark-700 px-4 py-2 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                Log in
              </Link>
              <Link to="/booking" className="text-center text-sm font-medium bg-primary-500 text-white px-4 py-2 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                Book Demo
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
             <Link to="/" className="flex items-center gap-2 text-primary-500 mb-4">
              <BookOpen className="h-6 w-6" />
              <span className="font-display font-bold text-lg text-dark-900 dark:text-white tracking-tight">
                Batoi SIP Hub
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Track Learning. Manage Content. Deliver Programs. A centralized digital workflow system.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-dark-900 dark:text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/services" className="hover:text-primary-500">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-primary-500">Pricing</Link></li>
              <li><Link to="/about" className="hover:text-primary-500">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-dark-900 dark:text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/faq" className="hover:text-primary-500">FAQ</Link></li>
              <li><Link to="/testimonials" className="hover:text-primary-500">Testimonials</Link></li>
              <li><Link to="/contact" className="hover:text-primary-500">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-dark-900 dark:text-white mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/booking" className="hover:text-primary-500">Book Demo</Link></li>
              <li><Link to="/contact" className="hover:text-primary-500">Contact Sales</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-100 dark:border-dark-700 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Batoi SIP Assignment Catalog Workflow Hub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
