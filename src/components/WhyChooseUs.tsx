import { CheckCircle2 } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    "Multiple Categories Under One Roof",
    "Quality Products",
    "Trusted Wellness Solutions",
    "Affordable Pricing",
    "Customer-Focused Service",
    "Reliable Support",
    "Easy Ordering Process",
    "Fast Response Time"
  ];

  return (
    <section className="py-10 md:py-20 max-w-7xl mx-auto px-4 md:px-12">
      <div className="text-center mb-8 md:mb-12">
        <p className="text-secondary font-medium text-xs md:text-sm mb-1.5 md:mb-2 uppercase tracking-wider">Why Choose Us</p>
        <h2 className="text-[24px] md:text-4xl font-bold text-gray-900 tracking-tight">Why Customers Trust Shri Ganesh Store</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {reasons.map((reason, i) => (
          <div key={i} className="flex flex-col md:flex-row items-center md:items-center text-center md:text-left gap-3 md:gap-4 bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
            <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-secondary flex-shrink-0" />
            <h3 className="font-semibold text-gray-800 text-xs md:text-[15px] leading-snug md:leading-tight">{reason}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

