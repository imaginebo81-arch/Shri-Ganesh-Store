import { ArrowRight, CheckCircle } from "lucide-react";

export function OfferBanners() {
  return (
    <section id="talbeena" className="max-w-7xl mx-auto px-4 md:px-12 py-6 md:py-10">
      <div className="bg-[#FFF2E9] rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row items-center relative overflow-hidden group cursor-pointer shadow-sm border border-gray-100">
        
        <div className="p-6 md:p-14 lg:p-16 relative z-10 w-full md:w-1/2 flex flex-col justify-center">
          <p className="text-secondary font-medium text-xs md:text-sm mb-2 md:mb-3 uppercase tracking-wider flex items-center gap-2">
            Jami Talbeena
          </p>
          <h2 className="text-[24px] md:text-4xl lg:text-[40px] font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Traditional Nutrition for <span className="text-secondary">Modern Families</span>
          </h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base leading-relaxed max-w-md">
            Jami Talbeena is a wholesome nutritional food inspired by traditional wisdom and prepared for today's lifestyle. Rich in natural goodness and suitable for daily consumption.
          </p>
          
          <ul className="space-y-1.5 md:space-y-2 mb-6">
            <li className="flex items-center gap-2 md:gap-3 text-gray-700 text-xs md:text-base font-medium">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" /> Nutritious & Delicious
            </li>
            <li className="flex items-center gap-2 md:gap-3 text-gray-700 text-xs md:text-base font-medium">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" /> Easy to Prepare
            </li>
            <li className="flex items-center gap-2 md:gap-3 text-gray-700 text-xs md:text-base font-medium">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" /> Suitable for All Age Groups
            </li>
            <li className="flex items-center gap-2 md:gap-3 text-gray-700 text-xs md:text-base font-medium">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" /> Ideal for Breakfast & Healthy Snacking
            </li>
            <li className="flex items-center gap-2 md:gap-3 text-gray-700 text-xs md:text-base font-medium">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" /> Traditional Goodness
            </li>
          </ul>

          <div className="mb-6 md:mb-8">
             <h4 className="text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3 uppercase tracking-wider">Available Flavours</h4>
             <div className="flex flex-wrap gap-2">
                 <span className="px-3 py-1.5 md:px-4 md:py-2 bg-white/70 border border-white rounded-full text-xs md:text-sm font-semibold shadow-sm text-gray-800">Classic</span>
                 <span className="px-3 py-1.5 md:px-4 md:py-2 bg-white/70 border border-white rounded-full text-xs md:text-sm font-semibold shadow-sm text-gray-800">Mawa</span>
                 <span className="px-3 py-1.5 md:px-4 md:py-2 bg-white/70 border border-white rounded-full text-xs md:text-sm font-semibold shadow-sm text-gray-800">Premium Variants</span>
             </div>
          </div>

          <a href="https://wa.me/9101366652?text=Hi, I am interested in Jami Talbeena." target="_blank" rel="noopener noreferrer" className="block w-full md:w-max">
            <button className="w-full md:w-max bg-secondary text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-xs md:text-sm font-semibold inline-flex justify-center items-center gap-2 shadow-lg shadow-secondary/30 hover:bg-orange-500 transition-all active:scale-95 duration-200">
              Inquire <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </a>
        </div>

        <div className="w-full md:w-1/2 h-56 sm:h-80 md:h-[500px] relative p-4 md:p-6">
          <img 
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126354/WhatsApp_Image_2026-06-20_at_12.42.49_PM_vr8bmh.jpg" 
            alt="Talbeena Product" 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 mix-blend-multiply rounded-[20px] md:rounded-[30px]" 
          />
        </div>
      </div>
    </section>
  );
}
