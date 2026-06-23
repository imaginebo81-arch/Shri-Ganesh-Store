import { FlaskConical, Heart, Coffee, Leaf } from "lucide-react";

export function IndusViva() {
  return (
    <section className="py-20 lg:py-24 max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16">
      <div className="bg-surface-container border border-[#428475]/20 rounded-[2.5rem] md:rounded-[3.5rem] p-6 sm:p-10 lg:p-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface mb-4 tracking-tight">Premium Wellness Collection</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Discover scientifically designed wellness products that support your daily health journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 flex flex-col h-full border border-[#428475]/20 transition-all duration-300">
            <div className="min-h-[16rem] lg:min-h-[24rem] rounded-[1.5rem] overflow-hidden mb-8 bg-[#89D7B7]/20 flex items-center justify-center flex-grow">
              <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675058150066-2_ddxvpf.png" alt="iPulse" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col mt-auto">
              <h3 className="text-2xl font-bold text-on-surface mb-3">iPulse</h3>
              <p className="text-base text-on-surface-variant mb-6 leading-relaxed">Antioxidant-rich fruit juice blend designed to support immune function and overall vitality.</p>
              <ul className="text-sm text-[#428475] mb-8 space-y-3 font-medium">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Immune support</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Antioxidant defense</li>
              </ul>
              <button className="w-full py-4 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] transition-colors shadow-md border border-[#1A312C]/20 focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40">Learn More</button>
            </div>
          </div>
          
          <div className="md:col-span-2 lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 flex flex-col md:flex-row gap-8 h-full border border-[#428475]/20 transition-all duration-300">
            <div className="h-48 md:h-auto md:flex-1 rounded-[1.5rem] overflow-hidden bg-[#89D7B7]/20 flex items-center justify-center shrink-0">
              <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126054/PINC-HC-1675058401420-1_y1svxg.png" alt="iCare" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col flex-1 justify-center relative py-2">
              <h3 className="text-xl font-bold text-on-surface mb-2">iCare</h3>
              <p className="text-sm md:text-base text-on-surface-variant mb-5 flex-grow leading-relaxed">Comprehensive wellness supplement formulated specifically for women's hormonal health.</p>
              <ul className="text-sm text-[#428475] mb-6 space-y-2 font-medium">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Hormonal balance</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Women's wellness</li>
              </ul>
              <button className="w-full py-3.5 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] transition-colors mt-auto shadow-md border border-[#1A312C]/20 focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40">Learn More</button>
            </div>
          </div>

          <div className="col-span-1 bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 flex flex-col h-full border border-[#428475]/20 transition-all duration-300">
            <div className="h-40 rounded-[1.5rem] overflow-hidden mb-6 bg-[#89D7B7]/20 flex items-center justify-center shrink-0">
              <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675669241039-4_nmu4qs.png" alt="iCoffee" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">iCoffee</h3>
            <p className="text-sm text-on-surface-variant mb-5 flex-grow leading-relaxed">Premium coffee blend infused with Salacia reticulata to help manage healthy blood sugar levels.</p>
            <ul className="text-sm text-[#428475] mb-6 space-y-2 font-medium">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Blood sugar management</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Premium taste</li>
            </ul>
            <button className="w-full py-3.5 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] transition-colors mt-auto shadow-md border border-[#1A312C]/20 focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40">Learn More</button>
          </div>

          <div className="col-span-1 bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 flex flex-col h-full border border-[#428475]/20 transition-all duration-300">
            <div className="h-40 rounded-[1.5rem] overflow-hidden mb-6 bg-[#89D7B7]/20 flex items-center justify-center shrink-0">
              <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675058431497-5_n9dn6n.png" alt="iGlow" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">iGlow</h3>
            <p className="text-sm text-on-surface-variant mb-5 flex-grow leading-relaxed">Advanced skin wellness formulation for a radiant complexion from within.</p>
            <ul className="text-sm text-[#428475] mb-6 space-y-2 font-medium">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Skin radiance</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#428475]"></div> Anti-aging support</li>
            </ul>
            <button className="w-full py-3.5 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] transition-colors mt-auto shadow-md border border-[#1A312C]/20 focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
