import { Leaf, Coffee, Drumstick, Milk, Apple, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

export function TopCategories() {
  const categories = [
    { name: "Vegetable", icon: <Leaf className="w-8 h-8"/>, items: "11 Items", active: false, bg: "bg-[#F3F6F5]" },
    { name: "Meat", icon: <Drumstick className="w-8 h-8"/>, items: "11 Items", active: true, bg: "bg-secondary" },
    { name: "Fresh Fruits", icon: <Apple className="w-8 h-8"/>, items: "11 Items", active: false, bg: "bg-[#F3F6F5]" },
  ];

  return (
    <section id="products" className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <div className="flex justify-between items-end mb-12 relative">
        <h2 className="text-8xl font-black text-gray-50 absolute -top-12 left-0 -z-10 select-none tracking-widest hidden md:block">SUPREO</h2>
        <div className="mt-6 md:mt-0">
          <p className="text-secondary italic text-[15px] mb-2 font-medium">Categories</p>
          <h2 className="text-[32px] font-bold text-gray-900 tracking-tight">Top Categories</h2>
        </div>
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors"><ChevronLeft className="w-4 h-4"/></button>
          <button className="w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center shadow-md shadow-secondary/30 hover:bg-orange-500 transition-colors"><ChevronRight className="w-4 h-4"/></button>
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-10">
        {categories.map((c, i) => (
          <div key={i} className={`${c.active ? c.bg + ' text-white shadow-xl shadow-secondary/20 scale-105' : c.bg + ' text-gray-700 hover:bg-white hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-gray-100'} w-40 md:w-48 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer aspect-square`}>
            <div className={`mb-4 transition-transform duration-300 ${c.active ? 'text-white' : 'text-gray-800'}`}>
              {c.icon}
            </div>
            <h4 className={`font-semibold text-sm mb-1 ${c.active ? 'text-white' : 'text-gray-900'}`}>{c.name}</h4>
            <span className={`text-xs ${c.active ? 'text-white/80' : 'text-gray-400'}`}>{c.items}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
