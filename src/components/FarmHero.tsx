import { ArrowRight, Check } from "lucide-react";

export function FarmHero() {
  return (
    <section className="relative w-full h-[auto] min-h-[600px] overflow-hidden flex items-center justify-center bg-cover bg-center py-12" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg width=\"100%\" height=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><pattern id=\"pattern-bubbles\" x=\"0\" y=\"0\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"><circle cx=\"50\" cy=\"50\" r=\"2\" fill=\"%23e2e8f0\"/></pattern><rect x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" fill=\"url(%23pattern-bubbles)\"/></svg>')" }}>
      {/* Abstract Green Shape Background */}
      <div className="absolute right-0 top-0 h-full w-[55%] pointer-events-none z-0 hidden md:block">
        <div className="w-full h-full bg-[#00B853]" style={{ borderTopLeftRadius: '350px', borderBottomLeftRadius: '50px' }}></div>
      </div>
      
      {/* Mobile Abstract Green Shape Background */}
      <div className="absolute bottom-0 left-0 right-0 h-[35%] pointer-events-none z-0 md:hidden">
        <div className="w-full h-full bg-[#00B853]" style={{ borderTopLeftRadius: '150px', borderTopRightRadius: '150px' }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto w-full px-4 md:px-12 flex flex-col md:flex-row justify-between items-center z-10 h-full gap-6 md:gap-8">
        <div className="max-w-xl md:pt-10 text-center md:text-left">
          <h1 className="text-[28px] leading-tight md:text-5xl lg:text-[54px] font-extrabold text-gray-900 mb-4 md:mb-6 md:leading-[1.15]">
            Wellness, Nutrition, Solar Solutions &amp; <span className="text-primary">Daily Essentials</span>
          </h1>
          <p className="text-gray-500 mb-6 text-xs md:text-sm leading-relaxed max-w-lg mx-auto md:mx-0">
            Empowering healthier families and smarter homes with premium wellness products, nutritious foods, solar energy solutions, and everyday grocery essentials.
          </p>
          <a href="#promos">
            <button className="bg-primary text-white px-6 md:px-8 py-3 w-full md:w-auto rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-green-600 transition-colors shadow-lg shadow-primary/30 active:scale-95 duration-200 mb-8 md:mb-10">
              Shop Collection <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </a>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs md:text-sm font-medium text-gray-700 text-left">
            <span className="flex items-center gap-2"><div className="bg-primary/10 text-primary p-1 rounded-full"><Check className="w-3 h-3" /></div> Health &amp; Wellness Products</span>
            <span className="flex items-center gap-2"><div className="bg-primary/10 text-primary p-1 rounded-full"><Check className="w-3 h-3" /></div> Nutritional Foods</span>
            <span className="flex items-center gap-2"><div className="bg-primary/10 text-primary p-1 rounded-full"><Check className="w-3 h-3" /></div> Solar Installation Services</span>
            <span className="flex items-center gap-2"><div className="bg-primary/10 text-primary p-1 rounded-full"><Check className="w-3 h-3" /></div> Grocery Essentials</span>
            <span className="flex items-center gap-2"><div className="bg-primary/10 text-primary p-1 rounded-full"><Check className="w-3 h-3" /></div> Customer Support</span>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex relative z-10 justify-center items-center mt-2 md:mt-0">
          {/* We use a placeholder image resembling the basket of vegetables */}
          <div className="relative w-full max-w-[320px] md:max-w-[500px] aspect-square flex items-center justify-center">
             <img 
               src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782197188/ChatGPT_Image_Jun_23_2026_12_16_17_PM_iqmfxf.png" 
               alt="Shri Ganesh Store Products" 
               className="w-full h-full object-contain -mb-[110px] md:mb-0"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
