import { ShoppingCart, Heart, Eye, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export function DealOfTheWeek() {
  const products = [
    { title: "Papaya", price: "$100.00", oldPrice: "$160.00", rating: 4.5, image: "https://images.unsplash.com/photo-1617112848923-cc2234394a8a?auto=format&fit=crop&q=80&w=300" },
    { title: "Green Peas", price: "$100.00", oldPrice: "$160.00", rating: 4.5, image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=300" },
    { title: "Tomato Sause", price: "$100.00", oldPrice: "$160.00", rating: 4.5, image: "https://images.unsplash.com/photo-1596647228811-9a91d24c08e5?auto=format&fit=crop&q=80&w=300" },
    { title: "Tea Bag", price: "$100.00", oldPrice: "$160.00", rating: 4.5, image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=300" }, 
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
      <div className="mb-12 relative flex flex-col items-center">
        <p className="text-secondary italic text-[15px] font-medium mb-2">Best Deal</p>
        <h2 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">Deal Of The Week</h2>
        
        {/* Navigation arrows */}
        <div className="absolute right-0 bottom-0 md:-bottom-2 flex gap-2">
            <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary transition-colors"><ChevronLeft className="w-4 h-4"/></button>
            <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md shadow-primary/30"><ChevronRight className="w-4 h-4"/></button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div key={i} className="group bg-white border border-gray-100 rounded-[2rem] p-6 text-center hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden">
            <div className="relative h-48 mb-6 mt-4 flex items-center justify-center">
              <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-sm mix-blend-multiply" />
              
              {/* Hover Actions */}
              <div className="absolute inset-0 flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 gap-2">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:bg-primary hover:text-white hover:-translate-y-1 transition-all"><Heart className="w-4 h-4"/></button>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:bg-primary hover:text-white hover:-translate-y-1 transition-all"><Eye className="w-4 h-4"/></button>
              </div>
            </div>
            
            <h3 className="font-bold text-gray-900 mb-3 hover:text-primary transition-colors cursor-pointer">{p.title}</h3>
            <div className="flex justify-center items-center gap-3 mb-6">
              <span className="text-gray-400 line-through text-[13px] font-medium">{p.oldPrice}</span>
              <span className="text-secondary font-bold text-[15px]">{p.price}</span>
              <span className="text-yellow-400 text-xs flex items-center ml-2">★ 4.5</span>
            </div>
            <button className={`${i === 1 ? 'bg-secondary hover:bg-orange-600 shadow-secondary/20' : 'bg-primary hover:bg-green-600 shadow-primary/20'} text-white w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 duration-200`}>
              Shop Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
