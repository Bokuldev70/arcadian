import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck, Leaf, FlaskConical } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Pet & Animal Wellness', path: '/pet-wellness' },
    { name: 'Health & Wellness', path: '/health-wellness' },
    { name: 'Facilities & Quality', path: '/facilities' },
    { name: 'For Distributors', path: '/distributors' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-brand-blue text-white px-4 py-2 z-50 rounded">
        Skip to main content
      </a>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex flex-col items-start group" aria-label="Arcadian Secret Home">
                <div className="text-2xl font-bold tracking-tight text-brand-blue flex items-center gap-2">
                  <span className="text-brand-light-blue">A</span>RCADIAN SECRET
                </div>
                <div className="text-xs font-medium text-gray-500 tracking-wider uppercase mt-0.5 group-hover:text-brand-blue transition-colors">
                  by ALEXPANT Ltd.
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-blue ${
                    location.pathname === link.path ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-gray-600'
                  }`}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-blue"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    location.pathname === link.path
                      ? 'bg-brand-sand text-brand-blue'
                      : 'text-gray-700 hover:text-brand-blue hover:bg-gray-50'
                  }`}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-grow bg-white">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="flex flex-col items-start mb-6">
                <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  <span className="text-brand-light-blue">A</span>RCADIAN SECRET
                </div>
                <div className="text-xs font-medium text-gray-400 tracking-wider uppercase mt-0.5">
                  by ALEXPANT Ltd.
                </div>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Quality-driven formulations from plantation to production. Developed in Greece, adhering to strict EU compliance standards.
              </p>
              <div className="flex space-x-4">
                {/* Social placeholders */}
                <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Products</h3>
              <ul className="space-y-3">
                <li><Link to="/pet-wellness" className="text-gray-400 hover:text-white text-sm">Pet & Animal Wellness</Link></li>
                <li><Link to="/health-wellness" className="text-gray-400 hover:text-white text-sm">Essential Oils</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white text-sm">Aroma Mists</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Company</h3>
              <ul className="space-y-3">
                <li><Link to="/facilities" className="text-gray-400 hover:text-white text-sm">Facilities & Quality</Link></li>
                <li><Link to="/distributors" className="text-gray-400 hover:text-white text-sm">For Distributors</Link></li>
                <li><a href="https://alexpant.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm flex items-center gap-1">Alexpant.com <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Legal & Compliance</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-gray-400 hover:text-white text-sm">About Arcadian Secret</Link></li>
                <li><Link to="/privacy" className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-gray-400 hover:text-white text-sm">Terms & Cookies</Link></li>
                <li><Link to="/accessibility" className="text-gray-400 hover:text-white text-sm">Accessibility Statement</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Alexpant Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> EU Compliant</span>
              <span className="flex items-center gap-1"><Leaf className="w-4 h-4" /> Natural Origins</span>
              <span className="flex items-center gap-1"><FlaskConical className="w-4 h-4" /> Lab Tested</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
