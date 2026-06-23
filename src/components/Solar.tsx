import { ArrowRight, CheckCircle, Sun } from "lucide-react";

export function Solar() {
  return (
    <section id="solar" className="max-w-7xl mx-auto px-4 md:px-12 py-6 md:py-10">
      <div className="bg-[#EAF5F0] rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row items-center relative overflow-hidden group shadow-sm border border-gray-100">
        
        <div className="w-full md:w-1/2 h-56 md:h-[600px] relative p-4 md:p-6 order-2 md:order-1">
          <img 
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782195077/ChatGPT_Image_Jun_23_2026_11_40_42_AM_yp5wdv.webp" 
            alt="Solar Installation" 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 rounded-[20px] md:rounded-[30px]" 
          />
        </div>
        
        <div className="p-6 md:p-14 lg:p-16 relative z-10 w-full md:w-1/2 flex flex-col justify-center order-1 md:order-2">
          <p className="text-secondary font-medium text-xs md:text-sm mb-2 md:mb-3 uppercase tracking-wider flex items-center gap-2">
            Solar Section
          </p>
          <h2 className="text-[24px] md:text-4xl lg:text-[40px] font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Power Your Home with <span className="text-primary">Solar Energy</span>
          </h2>
          <p className="text-gray-600 mb-4 md:mb-6 leading-relaxed max-w-md text-sm md:text-base">
            Reduce electricity bills and contribute to a greener future with professional rooftop solar solutions.
          </p>
          
          <div className="bg-white/60 p-4 md:p-4 rounded-xl mb-4 md:mb-6 border border-white">
             <h4 className="font-bold text-gray-900 mb-1.5 md:mb-2 flex items-center gap-2 text-sm md:text-base">
                 <Sun className="w-4 h-4 md:w-5 md:h-5 text-secondary" /> PM Surya Ghar Support
             </h4>
             <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                 We assist customers in understanding solar benefits and guide them through installation processes for residential solar systems.
             </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 md:mb-8">
              <div>
                  <h4 className="text-[10px] md:text-xs font-bold text-gray-800 mb-2 md:mb-3 uppercase tracking-wider">Services Include:</h4>
                  <ul className="space-y-1.5 md:space-y-2">
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> Residential Solar Installation
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> Site Assessment
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> System Design
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> Installation Support
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> Maintenance Assistance
                    </li>
                  </ul>
              </div>
              <div>
                  <h4 className="text-[10px] md:text-xs font-bold text-gray-800 mb-2 md:mb-3 uppercase tracking-wider">Benefits:</h4>
                  <ul className="space-y-1.5 md:space-y-2">
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" /> Lower Electricity Bills
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" /> Renewable Energy
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" /> Long-Term Savings
                    </li>
                    <li className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" /> Environment-Friendly Solution
                    </li>
                  </ul>
              </div>
          </div>

          <a href="https://wa.me/9101366652?text=Hi, I am interested in Solar Installation." target="_blank" rel="noopener noreferrer" className="block w-full md:w-max">
            <button className="w-full md:w-max bg-secondary text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-xs md:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-secondary/30 hover:bg-orange-500 transition-all active:scale-95 duration-200">
              Inquire <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </a>
        </div>

      </div>
    </section>
  );
}
