import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold mb-4">
              <span className="gradient-text">HUCO</span>
              <span className="text-gray-900 ml-2">STUDIO</span>
            </div>
            <p className="text-gray-600 max-w-sm">
              Elevating businesses through premium digital solutions. 
              Design, automation, and marketing excellence.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#services" className="hover:text-orange-600 transition-colors">Web Design</a></li>
              <li><a href="#services" className="hover:text-orange-600 transition-colors">Automation</a></li>
              <li><a href="#services" className="hover:text-orange-600 transition-colors">SEO</a></li>
              <li><a href="#services" className="hover:text-orange-600 transition-colors">Advertising</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#about" className="hover:text-orange-600 transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
          <p>© 2024 HUCO Studio. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-4 h-4 text-orange-600 fill-orange-600" /> for digital excellence
          </p>
        </div>
      </div>
    </footer>
  );
}

