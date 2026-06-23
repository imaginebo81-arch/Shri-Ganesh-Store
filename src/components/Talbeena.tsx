import { CheckCircle } from "lucide-react";

export function Talbeena() {
  return (
    <section className="py-20 lg:py-32 max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full lg:w-1/2 aspect-square max-h-[600px] overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl shadow-black/5">
          <img
            alt="Bowl of Talbeena"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126354/WhatsApp_Image_2026-06-20_at_12.42.49_PM_vr8bmh.jpg"
          />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface mb-6 tracking-tight">Traditional Nutrition for Modern Families</h2>
          <p className="text-lg md:text-xl text-on-surface-variant mb-8 leading-relaxed">
            Jami Talbeena is a sunnah-inspired, wholesome barley porridge mix designed to provide comforting nutrition for all ages. It's a natural way to boost energy and support digestion.
          </p>
          <div className="bg-surface-container rounded-[2rem] p-8 mb-10 border border-[#428475]/20">
            <h3 className="text-xl font-bold text-on-surface mb-6">Why Choose Talbeena?</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-4">
                <div className="bg-[#89D7B7]/30 p-2 rounded-full">
                  <CheckCircle className="text-[#1A312C] w-5 h-5 flex-shrink-0" />
                </div>
                <span className="text-base font-medium text-[#1A312C]">Nutritious &amp; Delicious</span>
              </li>
              <li className="flex items-center gap-4">
               <div className="bg-[#89D7B7]/30 p-2 rounded-full">
                  <CheckCircle className="text-[#1A312C] w-5 h-5 flex-shrink-0" />
                </div>
                <span className="text-base font-medium text-[#1A312C]">Easy to Prepare</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-[#89D7B7]/30 p-2 rounded-full">
                  <CheckCircle className="text-[#1A312C] w-5 h-5 flex-shrink-0" />
                </div>
                <span className="text-base font-medium text-[#1A312C]">Great for Digestion &amp; Immunity</span>
              </li>
            </ul>
            <div>
              <h4 className="text-sm font-bold text-[#428475] mb-3 uppercase tracking-wider">Available Flavours</h4>
              <div className="flex gap-2 flex-wrap">
                <span className="px-4 py-2 bg-white border border-[#428475]/20 rounded-full text-sm font-semibold shadow-sm">Classic</span>
                <span className="px-4 py-2 bg-white border border-[#428475]/20 rounded-full text-sm font-semibold shadow-sm">Mawa</span>
                <span className="px-4 py-2 bg-white border border-[#428475]/20 rounded-full text-sm font-semibold shadow-sm">Premium Variants</span>
              </div>
            </div>
          </div>
          <div>
            <button className="px-8 py-4 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] transition-all shadow-xl shadow-black/10 border border-[#1A312C]/20 focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40">
              Order Talbeena Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
