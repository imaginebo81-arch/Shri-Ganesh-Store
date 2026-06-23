import { Phone, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "./Icons";

export function Contact() {
  return (
    <section className="py-10 md:py-24 bg-primary/5 rounded-[1.5rem] md:rounded-[3rem] border border-primary/10 mt-6 mb-8 md:mt-12 md:mb-12 mx-4 md:mx-12 lg:mx-auto max-w-7xl shadow-sm">
      <div className="px-4 md:px-10 lg:px-16 text-center max-w-4xl mx-auto">
        <p className="text-secondary font-medium text-xs md:text-sm mb-1.5 md:mb-2 uppercase tracking-wider">Contact Section</p>
        <h2 className="text-[24px] md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 md:mb-6 tracking-tight">Get in Touch Today</h2>
        <p className="text-gray-600 mb-6 md:mb-10 text-xs md:text-base max-w-2xl mx-auto leading-relaxed">
          Need product information, wellness guidance, solar consultation, or grocery assistance?<br/>
          Contact Shri Ganesh Store today and let us help you find the right solution for your needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="flex flex-col items-center gap-2 md:gap-3 p-4 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
            <div className="bg-primary/10 p-3 md:p-4 rounded-[1rem] md:rounded-[1.5rem]">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary" />
            </div>
            <span className="text-xs md:text-base font-semibold text-gray-800">+91 9101366652</span>
          </div>
          <div className="flex flex-col items-center gap-2 md:gap-3 p-4 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
            <div className="bg-primary/10 p-3 md:p-4 rounded-[1rem] md:rounded-[1.5rem]">
               <Mail className="w-5 h-5 md:w-6 md:h-6 text-primary" />
            </div>
            <span className="text-xs md:text-base font-semibold text-gray-800">info@shriganeshstore.com</span>
          </div>
          <div className="flex flex-col items-center gap-2 md:gap-3 p-4 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
            <div className="bg-primary/10 p-3 md:p-4 rounded-[1rem] md:rounded-[1.5rem]">
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary" />
            </div>
            <span className="text-xs md:text-base font-semibold text-gray-800">Your Business Address</span>
          </div>
        </div>
        <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
          <button className="px-6 md:px-8 py-2.5 md:py-3.5 bg-gray-900 text-white rounded-full text-xs md:text-sm font-semibold hover:bg-gray-800 transition-colors shadow-lg active:scale-95 duration-200">
            Shop Now
          </button>
          <button className="px-6 md:px-8 py-2.5 md:py-3.5 bg-white text-gray-900 rounded-full text-xs md:text-sm font-semibold hover:bg-gray-50 border border-gray-200 transition-colors shadow-sm active:scale-95 duration-200">
            Contact Us
          </button>
          <button onClick={() => window.open('https://wa.me/919101366652', '_blank')} className="flex items-center justify-center gap-1.5 md:gap-2 px-6 md:px-8 py-2.5 md:py-3.5 bg-[#25D366] text-white rounded-full text-xs md:text-sm font-semibold hover:bg-[#20b858] transition-colors shadow-lg active:scale-95 duration-200 w-full md:w-auto">
            <WhatsAppIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
            WhatsApp Now
          </button>
        </div>
      </div>
    </section>
  );
}
