import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="bg-chart-card border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" data-testid="logo-link">
              <h1 className="text-3xl font-display font-bold text-chart-accent">Vlasje24</h1>
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <Link 
              href="/" 
              className={`transition-colors ${
                isActive("/") ? "text-chart-accent" : "text-gray-400 hover:text-chart-accent"
              }`}
              data-testid="nav-current"
            >
              Current Chart
            </Link>
            <Link 
              href="/all-songs" 
              className={`transition-colors ${
                isActive("/all-songs") ? "text-chart-accent" : "text-gray-400 hover:text-chart-accent"
              }`}
              data-testid="nav-all-songs"
            >
              All Songs
            </Link>
            <Link 
              href="/all-artists" 
              className={`transition-colors ${
                isActive("/all-artists") ? "text-chart-accent" : "text-gray-400 hover:text-chart-accent"
              }`}
              data-testid="nav-all-artists"
            >
              All Artists
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                isActive("/about") ? "text-chart-accent" : "text-gray-400 hover:text-chart-accent"
              }`}
              data-testid="nav-about"
            >
              About
            </Link>
          </nav>
          
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <div className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className={`transition-colors ${
                  isActive("/") ? "text-chart-accent" : "text-gray-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-current"
              >
                Current Chart
              </Link>
              <Link 
                href="/all-songs" 
                className={`transition-colors ${
                  isActive("/all-songs") ? "text-chart-accent" : "text-gray-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-all-songs"
              >
                All Songs
              </Link>
              <Link 
                href="/all-artists" 
                className={`transition-colors ${
                  isActive("/all-artists") ? "text-chart-accent" : "text-gray-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-all-artists"
              >
                All Artists
              </Link>
              <Link 
                href="/about" 
                className={`transition-colors ${
                  isActive("/about") ? "text-chart-accent" : "text-gray-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-about"
              >
                About
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
