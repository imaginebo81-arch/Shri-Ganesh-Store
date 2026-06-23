import { Search, Menu } from "lucide-react";
import { WhatsAppIcon } from "./Icons";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-8 lg:px-12 py-3 md:py-4 bg-[#1A312C] text-[#FFF4E1] shadow-sm border-b border-[#428475]/30">
      <div className="flex items-center gap-8">
        <a className="text-xl md:text-2xl font-bold text-[#FFF4E1] tracking-tight" href="#">
          Shri Ganesh Store
        </a>
        <div className="hidden lg:flex items-center gap-2">
          <a
            className="text-[#89D7B7] hover:text-[#FFF4E1] transition-all text-sm font-semibold hover:bg-[#428475]/30 active:scale-95 duration-150 ease-in-out px-4 py-2 rounded-full"
            href="#"
          >
            Home
          </a>
          <a
            className="text-[#89D7B7] hover:text-[#FFF4E1] transition-all text-sm font-semibold hover:bg-[#428475]/30 active:scale-95 duration-150 ease-in-out px-4 py-2 rounded-full"
            href="#"
          >
            IndusViva
          </a>
          <a
            className="text-[#89D7B7] hover:text-[#FFF4E1] transition-all text-sm font-semibold hover:bg-[#428475]/30 active:scale-95 duration-150 ease-in-out px-4 py-2 rounded-full"
            href="#"
          >
            Talbeena
          </a>
          <a
            className="text-[#89D7B7] hover:text-[#FFF4E1] transition-all text-sm font-semibold hover:bg-[#428475]/30 active:scale-95 duration-150 ease-in-out px-4 py-2 rounded-full"
            href="#"
          >
            Solar
          </a>
          <a
            className="text-[#89D7B7] hover:text-[#FFF4E1] transition-all text-sm font-semibold hover:bg-[#428475]/30 active:scale-95 duration-150 ease-in-out px-4 py-2 rounded-full"
            href="#"
          >
            Grocery
          </a>
        </div>
      </div>
      <div className="flex items-center gap-3 md:gap-4">
        <div className="hidden xl:flex relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89D7B7]/70 w-4 h-4" />
          <input
            className="pl-11 pr-4 py-2.5 bg-[#428475]/30 text-[#FFF4E1] placeholder-[#89D7B7]/50 rounded-full border border-[#428475] focus:outline-none focus:ring-2 focus:ring-[#89D7B7]/30 focus:border-[#89D7B7] text-sm w-64 transition-all"
            placeholder="Search products..."
            type="text"
          />
        </div>
        <button className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-[#428475] text-[#FFF4E1] border border-[#89D7B7]/20 rounded-full text-sm font-semibold hover:bg-[#428475]/80 transition-colors">
          Inquiry
        </button>
        <button onClick={() => window.open('https://wa.me/919101366652', '_blank')} className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-[#428475] text-[#FFF4E1] border border-[#89D7B7]/20 rounded-full text-sm font-semibold hover:bg-[#428475]/80 transition-colors shadow-sm">
          <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
          WhatsApp
        </button>
        <button className="lg:hidden text-[#89D7B7] hover:bg-[#428475]/30 p-2 rounded-full transition-colors">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
