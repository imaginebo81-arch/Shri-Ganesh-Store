export function HowItWorks() {
  const steps = [
    { num: "01", title: "Browse Products & Services", desc: "Explore our wide range of products online." },
    { num: "02", title: "Submit Inquiry or Place Order", desc: "Send your requirements via WhatsApp." },
    { num: "03", title: "Receive Confirmation", desc: "Get order details and pricing quickly." },
    { num: "04", title: "Get Delivery or Service Support", desc: "Ongoing assistance for all purchases." }
  ];

  return (
    <section className="py-10 md:py-20 md:pb-24 max-w-7xl mx-auto px-4 md:px-12 bg-gray-50/50 rounded-[1.5rem] md:rounded-[3rem] my-6 md:my-10 border border-gray-100 mx-4 md:mx-auto">
      <div className="text-center mb-8 md:mb-16">
        <p className="text-secondary font-medium text-xs md:text-sm mb-1.5 md:mb-2 uppercase tracking-wider">How It Works</p>
        <h2 className="text-[24px] md:text-4xl font-bold text-gray-900 tracking-tight">Simple &amp; Convenient</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 relative">
        <div className="hidden lg:block absolute top-[40px] left-[10%] w-[80%] h-0.5 bg-gray-200 -z-10 bg-dashed"></div>
        {steps.map((step, i) => (
          <div key={i} className="text-center flex flex-col items-center group">
            <div className="w-14 h-14 md:w-20 md:h-20 bg-white text-secondary rounded-full flex items-center justify-center text-lg md:text-2xl font-bold mb-4 md:mb-6 shadow-lg shadow-gray-200/50 border border-gray-100 group-hover:bg-primary group-hover:text-white group-hover:-translate-y-2 transition-all duration-300">
              {step.num}
            </div>
            <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-2 md:mb-3">{step.title}</h3>
            <p className="text-xs md:text-sm text-gray-500 leading-relaxed max-w-[200px]">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
