export default function AboutSection() {
  const featurePills = [
    { emoji: "🌾", label: "Fermented Rice Flour" },
    { emoji: "🥥", label: "Coconut Milk Base" },
    { emoji: "✨", label: "Naturally GF-Friendly" },
  ];

  return (
    <section id="about" className="bg-[#FAF7F2] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            <p className="text-[#8A9E7C] text-xs font-medium uppercase tracking-widest mb-4">
              OUR STORY
            </p>
            <h2
              className="text-[#7B3F2B] text-3xl md:text-4xl font-bold leading-snug mb-6"
              style={{ fontFamily: "var(--font-playfair-display), serif" }}
            >
              Born in Sri Lanka,
              <br />
              Brewed in Geelong
            </h2>
            <p className="text-[#3D2B1F]/75 leading-relaxed mb-8 text-base">
              The hopper is Sri Lanka&apos;s most beloved street food — a
              crispy, bowl-shaped pancake made from fermented rice flour and
              coconut milk, cooked in a small wok over an open flame. Naturally
              gluten-friendly and full of flavour, hoppers have been enjoyed for
              generations. At Coco Loco, we bring this tradition to Geelong with
              both classic preparations and creative modern twists.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3">
              {featurePills.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: "rgba(138,158,124,0.12)",
                    color: "#8A9E7C",
                  }}
                >
                  <span>{pill.emoji}</span>
                  {pill.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Image placeholder */}
          <div className="flex justify-center md:justify-end">
            <div
              className="w-full max-w-md aspect-square rounded-2xl flex items-center justify-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #7B3F2B 0%, #3D2B1F 100%)",
                boxShadow:
                  "0 0 0 4px #FAF7F2, 0 0 0 8px rgba(138,158,124,0.4), 0 20px 60px rgba(61,43,31,0.3)",
              }}
            >
              {/* Decorative wavy lines */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((y) => (
                  <path
                    key={y}
                    d={`M0,${y} C50,${y - 20} 100,${y + 20} 150,${y} C200,${y - 20} 250,${y + 20} 300,${y} C350,${y - 20} 380,${y + 10} 400,${y}`}
                    fill="none"
                    stroke="#FAF7F2"
                    strokeWidth="1"
                  />
                ))}
              </svg>
              <span className="text-[#FAF7F2]/50 text-sm relative z-10">
                [ Hopper Photo ]
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
