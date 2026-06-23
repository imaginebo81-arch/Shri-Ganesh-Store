export function Grocery() {
  return (
    <section className="py-20 lg:py-32 max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 text-center">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface mb-6 tracking-tight">Daily Essentials Delivered with Care</h2>
        <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed">
          Shop a growing range of grocery and household essentials at competitive market prices.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <span className="px-6 py-3.5 bg-surface-container border border-[#428475]/20 shadow-sm rounded-full text-on-surface font-semibold text-sm md:text-base">Rice &amp; Grains</span>
          <span className="px-6 py-3.5 bg-surface-container border border-[#428475]/20 shadow-sm rounded-full text-on-surface font-semibold text-sm md:text-base">Pulses &amp; Lentils</span>
          <span className="px-6 py-3.5 bg-surface-container border border-[#428475]/20 shadow-sm rounded-full text-on-surface font-semibold text-sm md:text-base">Flour &amp; Atta</span>
          <span className="px-6 py-3.5 bg-surface-container border border-[#428475]/20 shadow-sm rounded-full text-on-surface font-semibold text-sm md:text-base">Spices &amp; Oils</span>
        </div>
        <button className="px-8 py-4 bg-[#428475] text-[#FFF4E1] rounded-full text-sm font-semibold hover:bg-[#1A312C] focus:outline-none focus:ring-4 focus:ring-[#89D7B7]/40 transition-all shadow-xl shadow-black/10 border border-[#1A312C]/20">
          Browse Grocery Products
        </button>
      </div>
    </section>
  );
}
