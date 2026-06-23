import { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white py-3 md:py-5 px-4 md:px-12 flex justify-between items-center border-b border-gray-100 sticky top-0 z-50">
      <div className="flex items-center justify-between w-full lg:w-auto">
        <div className="text-primary font-extrabold text-xl md:text-2xl tracking-tighter flex items-center gap-2">
          <ShoppingCart className="w-6 h-6 md:w-8 md:h-8" />
          <span><span className="text-secondary mr-1">Shri</span> Ganesh Store</span>
        </div>
        <button 
          className="lg:hidden p-2 text-gray-600 hover:text-primary transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      
      <nav className={`absolute lg:relative top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none border-b lg:border-none border-gray-100 items-center gap-8 font-semibold text-sm text-gray-800 transition-all duration-300 ease-in-out ${isMenuOpen ? 'flex flex-col py-6 px-4 gap-6 opacity-100 visible' : 'hidden lg:flex opacity-0 invisible lg:opacity-100 lg:visible'}`}>
        <a href="#products" className="hover:text-primary transition-colors w-full lg:w-auto text-center" onClick={() => setIsMenuOpen(false)}>All Products</a>
        <a href="#wellness" className="hover:text-primary transition-colors w-full lg:w-auto text-center" onClick={() => setIsMenuOpen(false)}>Wellness</a>
        <a href="#talbeena" className="hover:text-primary transition-colors w-full lg:w-auto text-center" onClick={() => setIsMenuOpen(false)}>Talbeena</a>
        <a href="#solar" className="hover:text-primary transition-colors w-full lg:w-auto text-center" onClick={() => setIsMenuOpen(false)}>Solar</a>
      </nav>

      <div className="hidden lg:flex items-center gap-6 text-gray-500">
        {/* Icons removed as requested */}
      </div>
    </header>
  );
}
