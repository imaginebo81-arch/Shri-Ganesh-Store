import { Check } from "lucide-react";
import { WhatsAppIcon } from "./Icons";

export function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] py-20 lg:py-32 bg-[#1A312C] overflow-hidden flex items-center">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A312C] via-[#10201D] to-black"></div>
      
      {/* Dotted Texture */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(rgba(255, 244, 225, 0.25) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      ></div>

      <div className="relative max-w-[1500px] mx-auto w-full px-6 md:px-12 lg:px-16 flex flex-col justify-center items-start">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-[#FFF4E1] max-w-4xl mb-6 leading-tight tracking-tight">
          Wellness, Nutrition &amp; Smarter Homes.
        </h1>
        <p className="text-lg md:text-xl text-[#89D7B7] max-w-2xl mb-10 leading-relaxed">
          Empowering healthier families and smarter homes with premium wellness products, nutritious foods, solar energy solutions, and everyday grocery essentials.
        </p>
        <div className="flex flex-wrap gap-4 mb-10 w-full max-w-3xl">
          <button onClick={() => window.open('https://wa.me/919101366652', '_blank')} className="flex items-center gap-2 px-8 py-4 bg-[#89D7B7] text-[#1A312C] rounded-full text-sm font-semibold hover:bg-[#FFF4E1] transition-all focus:outline-none focus:ring-4 focus:ring-[#428475] shadow-xl shadow-black/10">
            <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
            WhatsApp Us
          </button>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:text-base font-medium text-[#FFF4E1] max-w-3xl">
          <span className="flex items-center gap-2"><div className="text-[#1A312C] bg-[#89D7B7] rounded-full p-0.5 shadow-sm border border-[#428475] w-5 h-5 flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div> Health &amp; Wellness Products</span>
          <span className="flex items-center gap-2"><div className="text-[#1A312C] bg-[#89D7B7] rounded-full p-0.5 shadow-sm border border-[#428475] w-5 h-5 flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div> Nutritional Foods</span>
          <span className="flex items-center gap-2"><div className="text-[#1A312C] bg-[#89D7B7] rounded-full p-0.5 shadow-sm border border-[#428475] w-5 h-5 flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div> Solar Installation</span>
          <span className="flex items-center gap-2"><div className="text-[#1A312C] bg-[#89D7B7] rounded-full p-0.5 shadow-sm border border-[#428475] w-5 h-5 flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div> Grocery Essentials</span>
        </div>
      </div>
    </section>
  );
}
