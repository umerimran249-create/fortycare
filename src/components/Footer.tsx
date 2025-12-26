import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-warm-100 border-t border-warm-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img
              src="/logo.png"
              alt="First Forty Care Logo"
              className="h-16 md:h-20 w-auto object-contain mb-4"
            />
            <p className="text-warm-700 text-sm leading-relaxed">
              Rooted in tradition. Guided by care.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-semibold text-warm-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-warm-700 hover:text-terracotta-600 text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-warm-700 hover:text-terracotta-600 text-sm transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-warm-700 hover:text-terracotta-600 text-sm transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-warm-700 hover:text-terracotta-600 text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/account" className="text-warm-700 hover:text-terracotta-600 text-sm transition-colors">
                  My Account
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-semibold text-warm-900 mb-4">About</h4>
            <p className="text-warm-700 text-sm leading-relaxed">
              Supporting new mothers during the first 40 days after childbirth. 
              Honoring mothers, not just celebrating babies.
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-warm-200 text-center">
          <p className="text-warm-600 text-sm flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-terracotta-600 fill-terracotta-600" />
            <span>for new mothers</span>
          </p>
          <p className="text-warm-500 text-xs mt-2">
            © {new Date().getFullYear()} First Forty Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

