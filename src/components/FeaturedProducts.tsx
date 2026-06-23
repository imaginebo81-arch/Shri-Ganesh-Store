import { ShoppingCart, Heart, Eye, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export function FeaturedProducts() {
  const sidebarData = [
    "Immune Support", "Antioxidant Defense", "Heart Health", "Hormonal Balance", "Skin Radiance", 
    "Weight Management", "Energy Boosters", "Vitality"
  ];
  
  const products = [
    { title: "iPulse", price: "₹3,100.00", oldPrice: "₹4,133.00", discount: "25% OFF", rating: 4.8, image: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675058150066-2_ddxvpf.png" },
    { title: "iCoffee", price: "₹3,100.00", oldPrice: "₹4,133.00", discount: "25% OFF", rating: 4.7, image: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675669241039-4_nmu4qs.png" },
    { title: "iGlow", price: "₹3,100.00", oldPrice: "₹4,133.00", discount: "25% OFF", rating: 4.9, image: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126052/PINC-HC-1675058431497-5_n9dn6n.png" },
    { title: "iCare", price: "₹3,100.00", oldPrice: "₹4,133.00", discount: "25% OFF", rating: 4.6, image: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126054/PINC-HC-1675058401420-1_y1svxg.png" },
  ];

  return (
    <section id="wellness" className="max-w-7xl mx-auto px-4 md:px-12 py-8 md:py-20 flex flex-col">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-10 gap-4 md:gap-6">
        <div>
          <p className="text-secondary italic text-xs md:text-sm mb-1 md:mb-2 font-medium">Premium Supplements</p>
          <h2 className="text-[24px] md:text-[28px] font-bold text-gray-900 tracking-tight">Wellness Products</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary transition-colors"><ChevronLeft className="w-4 h-4"/></button>
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md shadow-primary/30"><ChevronRight className="w-4 h-4"/></button>
          </div>
        </div>
      </div>
      
      {/* Main Grid */}
      <div className="w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-8">
          {products.map((p, i) => (
            <div key={i} className="group bg-white border border-gray-100 rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-6 text-center hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
              <div className="relative h-32 md:h-56 mb-4 md:mb-6 mt-2 md:mt-4 flex items-center justify-center">
                {p.discount && (
                  <span className="absolute top-0 left-0 bg-secondary text-white text-xs font-bold px-2 py-1 rounded-br-lg rounded-tl-xl z-20">
                    {p.discount}
                  </span>
                )}
                <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md" />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 gap-2">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:bg-primary hover:text-white hover:-translate-y-1 transition-all"><Heart className="w-4 h-4"/></button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:bg-primary hover:text-white hover:-translate-y-1 transition-all"><Eye className="w-4 h-4"/></button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:bg-primary hover:text-white hover:-translate-y-1 transition-all"><ShoppingCart className="w-4 h-4"/></button>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2 md:mb-3 hover:text-primary transition-colors cursor-pointer text-sm md:text-lg">{p.title}</h3>
                <div className="flex justify-center items-center gap-1 sm:gap-3 mb-4 md:mb-6 flex-wrap">
                  <span className="text-gray-400 line-through text-[11px] md:text-[13px] font-medium">{p.oldPrice}</span>
                  <span className="text-secondary font-bold text-sm md:text-[16px]">{p.price}</span>
                  <span className="text-yellow-400 text-[10px] md:text-sm flex items-center ml-auto md:ml-2">★ {p.rating}</span>
                </div>
                <a href={`https://wa.me/9101366652?text=Hi, I am interested in ${p.title} priced at ${p.price}.`} target="_blank" rel="noopener noreferrer" className="block mt-auto">
                  <button className={`${i === 1 ? 'bg-secondary hover:bg-orange-600 shadow-secondary/20' : 'bg-primary hover:bg-green-600 shadow-primary/20'} text-white w-full py-2.5 md:py-3.5 rounded-full text-xs md:text-sm font-semibold inline-flex items-center justify-center gap-1 md:gap-2 transition-all shadow-lg active:scale-95 duration-200`}>
                    Inquire <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-1" />
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
