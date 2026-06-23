import { Facebook, Instagram, Twitter, ShoppingCart } from "lucide-react";
import { WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 w-full py-10 md:py-16 px-4 md:px-12 mt-auto border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
        <div className="flex flex-col gap-4 md:gap-6 col-span-2 lg:col-span-1">
          <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            Shri Ganesh Store
          </span>
          <p className="text-xs md:text-sm leading-relaxed text-gray-400">Your Destination for Wellness, Nutrition, Solar Solutions &amp; Everyday Essentials.</p>
          <div className="flex items-center gap-4 md:gap-5 mt-1 md:mt-2">
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://wa.me/919101366652" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#25D366] hover:scale-110 transition-all" aria-label="WhatsApp">
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 md:gap-4">
          <span className="text-white font-semibold text-sm md:text-base mb-1 md:mb-2">Legal</span>
          <a className="text-xs md:text-sm hover:text-white hover:translate-x-1 transition-all" href="#">Privacy Policy</a>
          <a className="text-xs md:text-sm hover:text-white hover:translate-x-1 transition-all" href="#">Terms of Service</a>
        </div>
        <div className="flex flex-col gap-3 md:gap-4">
          <span className="text-white font-semibold text-sm md:text-base mb-1 md:mb-2">Contact</span>
          <a className="text-xs md:text-sm hover:text-white hover:translate-x-1 transition-all" href="https://wa.me/919101366652" target="_blank" rel="noopener noreferrer">WhatsApp Contact</a>
          <a className="text-xs md:text-sm hover:text-white hover:translate-x-1 transition-all" href="#">Inquiry Form</a>
        </div>
        <div className="flex flex-col gap-3 md:gap-4">
           <span className="text-white font-semibold text-sm md:text-base mb-1 md:mb-2">Company</span>
          <a className="text-xs md:text-sm hover:text-white hover:translate-x-1 transition-all" href="#">About Us</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 md:mt-16 pt-6 md:pt-8 border-t border-gray-800 text-center">
        <span className="text-xs md:text-sm font-medium text-gray-500">&copy; {new Date().getFullYear()} Shri Ganesh Store. All rights reserved.</span>
      </div>
    </footer>
  );
}
