interface MenuItem {
  name: string;
  description?: string;
}

interface MenuCardProps {
  borderColor: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  items: MenuItem[];
}

function BowlIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="24" cy="16" rx="18" ry="6" />
      <path d="M6,16 C6,30 18,38 24,38 C30,38 42,30 42,16" />
      <line x1="14" y1="42" x2="34" y2="42" />
    </svg>
  );
}

function ToastieIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="12" width="36" height="26" rx="3" />
      <path d="M6,22 L42,22" />
      <path d="M12,12 C12,8 36,8 36,12" />
    </svg>
  );
}

function BlendIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14,8 L34,8 L30,28 C30,33 18,33 18,28 Z" />
      <line x1="24" y1="33" x2="24" y2="40" />
      <line x1="16" y1="40" x2="32" y2="40" />
      <path d="M10,14 C6,14 6,20 10,20" />
    </svg>
  );
}

function MenuCard({ borderColor, icon, title, description, items }: MenuCardProps) {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300 flex flex-col"
      style={{ borderTop: `4px solid ${borderColor}` }}
    >
      <div style={{ color: borderColor }} className="mb-4">
        {icon}
      </div>
      <h3
        className="text-xl font-bold mb-2"
        style={{
          fontFamily: "var(--font-playfair-display), serif",
          color: "#3D2B1F",
        }}
      >
        {title}
      </h3>
      <p className="text-sm text-[#3D2B1F]/60 mb-4 leading-relaxed">
        {description}
      </p>
      <hr className="border-[#3D2B1F]/10 mb-4" />
      <ul className="flex flex-col gap-2 flex-1">
        {items.map((item) => (
          <li key={item.name} className="flex items-start gap-2 text-sm text-[#3D2B1F]/80">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8A9E7C] flex-shrink-0" />
            <span>
              <span className="font-medium">{item.name}</span>
              {item.description && (
                <span className="text-[#3D2B1F]/50"> — {item.description}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const menuCards = [
  {
    borderColor: "#7B3F2B",
    icon: <BowlIcon />,
    title: "Hoppers",
    description:
      "Crispy, bowl-shaped pancakes made from fermented rice flour and coconut milk. A Sri Lankan classic, served sweet or savoury.",
    items: [
      { name: "Plain Hopper", description: "classic & crispy" },
      { name: "Egg Hopper", description: "with a soft-set egg" },
      { name: "Milk Hopper", description: "sweet coconut cream" },
      { name: "String Hoppers", description: "steamed rice noodle discs" },
      { name: "Kottu Hopper", description: "chopped & wok-tossed" },
    ],
  },
  {
    borderColor: "#8A9E7C",
    icon: <ToastieIcon />,
    title: "Toasties",
    description:
      "Toasted sandwiches with Sri Lankan-inspired fillings, golden and crispy on the outside, loaded with flavour within.",
    items: [
      { name: "Spiced Dhal Toastie", description: "lentils & chutney" },
      { name: "Coconut Chicken", description: "slow-cooked & shredded" },
      { name: "Veggie Delight", description: "roasted veg & mint yoghurt" },
      { name: "Classic Cheese", description: "with pol sambol" },
      { name: "Prawn & Curry Leaf", description: "coastal flavours" },
    ],
  },
  {
    borderColor: "#3D2B1F",
    icon: <BlendIcon />,
    title: "Wellness Blends",
    description:
      "Nourishing drinks crafted with intention — from cold-pressed juices to aromatic teas that restore and energise.",
    items: [
      { name: "Fresh Juices", description: "seasonal & cold-pressed" },
      { name: "Smoothies", description: "coconut & tropical blends" },
      { name: "Specialty Coffee", description: "single origin beans" },
      { name: "Herbal Teas", description: "turmeric, ginger & more" },
      { name: "Ceylon Tea", description: "authentic Sri Lankan" },
    ],
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5EFE6]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#8A9E7C] text-xs font-medium uppercase tracking-widest mb-3">
            OUR MENU
          </p>
          <h2
            className="text-[#7B3F2B] text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-playfair-display), serif" }}
          >
            Something for Everyone
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuCards.map((card) => (
            <MenuCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
