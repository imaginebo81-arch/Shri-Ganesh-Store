import { ArrowRight } from "lucide-react";

export function PromoBanners() {
  const promos = [
    { 
      bg: "bg-[#EBF7F2]", 
      img: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126054/PINC-HC-1675058401420-1_y1svxg.png",
      subtitle: "Premium Care",
      title: "Wellness Products",
      btnText: "Shop Wellness",
      discount: "10%",
      link: "#wellness"
    },
    { 
      bg: "bg-[#FFF2E9]", 
      img: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782126354/WhatsApp_Image_2026-06-20_at_12.42.49_PM_vr8bmh.jpg",
      subtitle: "Nutritious Food",
      title: "Talbeena",
      btnText: "Order Talbeena",
      discount: "15%",
      link: "#talbeena"
    },
    { 
      bg: "bg-[#F3F6F5]", 
      img: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782195077/ChatGPT_Image_Jun_23_2026_11_40_42_AM_yp5wdv.webp",
      subtitle: "Clean Energy",
      title: "Solar Installation",
      btnText: "Get Quote",
      discount: "60%",
      link: "#solar"
    }
  ];

  return (
    <section id="promos" className="max-w-7xl mx-auto px-4 md:px-12 py-8 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
      {promos.map((promo, i) => (
        <a key={i} href={promo.link} className={`relative rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 overflow-hidden h-36 md:h-44 flex items-center ${promo.bg} group cursor-pointer transition-transform hover:-translate-y-1 duration-300 block`}>
           <div className="relative z-10 max-w-[60%]">
             <p className="text-gray-500 italic text-[10px] sm:text-[13px] mb-1 md:mb-2 font-medium">{promo.subtitle}</p>
             <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 md:mb-5 tracking-wide leading-tight">{promo.title}</h3>
             <button className="bg-gray-900 text-white px-3 py-1.5 md:px-5 md:py-2 rounded-full text-[9px] sm:text-xs font-semibold inline-flex items-center gap-1 hover:bg-primary transition-colors group-hover:bg-primary shadow-md">
               {promo.btnText} <ArrowRight className="w-3 h-3 ml-1" />
             </button>
           </div>
           
           <div className="absolute top-4 right-4 w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full text-white flex flex-col items-center justify-center font-bold text-[9px] sm:text-xs shadow-md z-20 leading-none">
             <span>{promo.discount}</span>
             <span className="text-[6px] sm:text-[8px] font-normal uppercase mt-0.5">Off</span>
           </div>
           
           <img 
             src={promo.img} 
             alt={promo.title} 
             className="absolute right-0 bottom-0 w-28 h-28 sm:w-44 sm:h-44 object-cover object-center translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 group-hover:scale-110 transition-transform duration-500 rounded-2xl md:rounded-[2rem]" 
           />
        </a>
      ))}
    </section>
  );
}
