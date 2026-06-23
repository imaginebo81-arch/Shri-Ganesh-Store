import { ShieldPlus, Utensils, Sun, ShoppingCart } from "lucide-react";

export function FeaturedServices() {
  return (
    <section className="py-12 md:py-16 max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16">
      <div className="flex flex-col items-center mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4 tracking-tight">Everything You Need in One Place</h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Explore our wide range of categories tailored for your healthy lifestyle.</p>
      </div>
      
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
        <div className="flex items-center gap-4 px-6 md:px-8 py-4 bg-white rounded-full border border-[#428475]/20 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#428475]/30 transition-all cursor-pointer group">
          <div className="bg-blue-50 text-blue-600 p-2.5 rounded-full group-hover:bg-blue-100 transition-colors">
            <ShieldPlus className="w-6 h-6" />
          </div>
          <span className="font-semibold text-[#1A312C] text-lg">Health & Wellness</span>
        </div>

        <div className="flex items-center gap-4 px-6 md:px-8 py-4 bg-white rounded-full border border-[#428475]/20 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#428475]/30 transition-all cursor-pointer group">
          <div className="bg-orange-50 text-orange-600 p-2.5 rounded-full group-hover:bg-orange-100 transition-colors">
            <Utensils className="w-6 h-6" />
          </div>
          <span className="font-semibold text-[#1A312C] text-lg">Talbeena Nutrition</span>
        </div>

        <div className="flex items-center gap-4 px-6 md:px-8 py-4 bg-white rounded-full border border-[#428475]/20 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#428475]/30 transition-all cursor-pointer group">
          <div className="bg-yellow-50 text-yellow-500 p-2.5 rounded-full group-hover:bg-yellow-100 transition-colors">
            <Sun className="w-6 h-6" />
          </div>
          <span className="font-semibold text-[#1A312C] text-lg">Solar Installation</span>
        </div>

        <div className="flex items-center gap-4 px-6 md:px-8 py-4 bg-white rounded-full border border-[#428475]/20 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#428475]/30 transition-all cursor-pointer group">
          <div className="bg-green-50 text-green-600 p-2.5 rounded-full group-hover:bg-green-100 transition-colors">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <span className="font-semibold text-[#1A312C] text-lg">Grocery Essentials</span>
        </div>
      </div>
    </section>
  );
}

