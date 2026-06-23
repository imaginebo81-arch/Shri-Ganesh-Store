import { Phone, Mail, ChevronDown } from "lucide-react";

export function Topbar() {
  return (
    <div className="bg-[#222222] text-gray-300 text-xs py-2.5 px-4 md:px-12 flex flex-col md:flex-row justify-between items-center hidden md:flex font-medium">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors"><Phone className="w-3.5 h-3.5" /> +91 9101366652</span>
        <span className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors"><Mail className="w-3.5 h-3.5" /> contact@homedokan.com</span>
      </div>
      <div className="flex items-center gap-6">
        <span className="cursor-pointer hover:text-white transition-colors">All Categories <ChevronDown className="inline w-3.5 h-3.5 ml-0.5"/></span>
        <span className="cursor-pointer hover:text-white transition-colors">My Account <ChevronDown className="inline w-3.5 h-3.5 ml-0.5"/></span>
        <span className="cursor-pointer hover:text-white transition-colors">USD <ChevronDown className="inline w-3.5 h-3.5 ml-0.5"/></span>
      </div>
    </div>
  );
}
