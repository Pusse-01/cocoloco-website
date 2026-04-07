import WaveDivider from "./WaveDivider";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background gradient with subtle dot pattern */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #3D2B1F 0%, #7B3F2B 100%)",
        }}
      />
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='%23FAF7F2'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 pb-20">
        {/* Eyebrow */}
        <p
          className="text-[#8A9E7C] text-xs mb-6"
          style={{ letterSpacing: "0.3em" }}
        >
          GEELONG | EST. 2026
        </p>

        {/* H1 */}
        <h1
          className="text-[#FAF7F2] font-bold text-5xl md:text-7xl leading-tight mb-6"
          style={{ fontFamily: "var(--font-playfair-display), serif" }}
        >
          Geelong&apos;s 1st
          <br />
          Hopper Bar
        </h1>

        {/* Subtitle */}
        <p className="text-[#FAF7F2]/70 text-lg md:text-xl mb-10">
          Hoppers · Toasties · Wellness Blends
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="#menu"
            className="px-8 py-3 rounded-full bg-[#8A9E7C] text-white font-medium text-sm tracking-wide hover:bg-[#7a8f6d] transition-colors duration-200 shadow-lg"
          >
            View Menu
          </a>
          <a
            href="#visit"
            className="px-8 py-3 rounded-full border border-[#FAF7F2] text-[#FAF7F2] font-medium text-sm tracking-wide hover:bg-[#FAF7F2] hover:text-[#7B3F2B] transition-colors duration-200"
          >
            Visit Us
          </a>
        </div>
      </div>

      {/* Wave divider at bottom */}
      <div className="relative">
        <WaveDivider fillColor="#FAF7F2" flip={false} />
      </div>
    </section>
  );
}
