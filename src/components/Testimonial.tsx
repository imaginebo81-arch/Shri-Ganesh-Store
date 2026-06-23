import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      text: "The wellness products have become part of our daily routine. Great quality and service.",
      author: "Priya S.",
      role: "Regular Customer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      text: "The solar consultation process was smooth and informative.",
      author: "Rahul M.",
      role: "Homeowner",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150"
    },
    {
      text: "Talbeena is nutritious and loved by our entire family.",
      author: "Fatima A.",
      role: "Healthy Parent",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section className="py-10 md:py-20 max-w-7xl mx-auto px-4 md:px-12">
      <div className="text-center mb-8 md:mb-16">
        <p className="text-secondary font-medium text-xs md:text-sm mb-1.5 md:mb-2 uppercase tracking-wider">Testimonials</p>
        <h2 className="text-[24px] md:text-4xl font-bold text-gray-900 tracking-tight">What Our Customers Say</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {testimonials.map((testimonial, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 relative group">
            <Quote className="w-8 h-8 md:w-10 md:h-10 text-primary/20 absolute top-6 left-6 md:top-8 md:left-8 group-hover:text-primary/40 transition-colors" />
            <div className="relative z-10 pt-6 md:pt-8">
              <p className="text-gray-600 italic text-xs md:text-[15px] mb-6 md:mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-primary/10">
                  <img src={testimonial.image} alt={testimonial.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                  <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
