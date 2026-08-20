import { Link } from 'react-router-dom';
import { Store, Github, Twitter, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-sand-400 bg-sand-200 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <Store className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sand-900 text-lg">ShopNest</span>
          </div>
          <p className="text-sand-700 text-sm leading-relaxed">
            Premium products, delivered with care. Your one-stop shop for everything you need.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-sand-900 font-semibold text-sm mb-4">Shop</h3>
          <ul className="space-y-2">
            {['Products', 'Electronics', 'Clothing', 'Books'].map((item) => (
              <li key={item}>
                <Link to="/products" className="text-sand-700 hover:text-primary-500 text-sm transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-sand-900 font-semibold text-sm mb-4">Account</h3>
          <ul className="space-y-2">
            {[['My Orders', '/orders'], ['Profile', '/profile'], ['Cart', '/cart'], ['Dashboard', '/dashboard']].map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="text-sand-700 hover:text-primary-500 text-sm transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sand-900 font-semibold text-sm mb-4">Connect</h3>
          <div className="flex gap-3">
            {[Github, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-xl bg-sand-300 border border-sand-400 flex items-center justify-center text-sand-800 hover:text-primary-500 hover:border-primary-500 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-sand-700 text-xs mt-4">Built with ❤️ as a portfolio project</p>
        </div>
      </div>

      <div className="border-t border-sand-400 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sand-700 text-xs">© {new Date().getFullYear()} ShopNest. All rights reserved.</p>
        <p className="text-sand-700 text-xs">React · Node.js · MongoDB · Express</p>
      </div>
    </div>
  </footer>
);

export default Footer;
