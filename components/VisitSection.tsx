"use client";

import { useState } from "react";

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 inline-block mr-1.5 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 inline-block mr-1.5 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 inline-block mr-1.5 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function InstagramSmallIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 inline-block mr-1.5 flex-shrink-0"
      fill="currentColor"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export default function VisitSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section id="visit" className="bg-[#3D2B1F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column — info */}
          <div>
            {/* Logo mark */}
            <div className="mb-6">
              <span
                className="text-[#FAF7F2] font-bold text-2xl"
                style={{ fontFamily: "var(--font-playfair-display), serif" }}
              >
                COCO LOCO
              </span>
              <svg
                viewBox="0 0 80 8"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "80px", height: "6px", display: "block" }}
              >
                <path
                  d="M0,4 C10,8 20,0 30,4 C40,8 50,0 60,4 C70,8 76,2 80,4"
                  fill="none"
                  stroke="#8A9E7C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-[#8A9E7C] text-sm mt-1">Geelong | Est. 2026</p>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-3 text-[#FAF7F2]/70 text-sm">
              <p className="flex items-center">
                <PinIcon />
                Geelong, VIC, Australia
              </p>
              <p className="flex items-center">
                <ClockIcon />
                Mon–Fri: 7am – 3pm
              </p>
              <p className="flex items-center">
                <ClockIcon />
                Sat–Sun: 8am – 4pm
              </p>
              <a
                href="mailto:hello@cocoloco.com.au"
                className="flex items-center text-[#8A9E7C] hover:text-[#FAF7F2] transition-colors duration-200"
              >
                <MailIcon />
                hello@cocoloco.com.au
              </a>
              <a
                href="https://instagram.com/cocoloco_geelong"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-[#8A9E7C] hover:text-[#FAF7F2] transition-colors duration-200"
              >
                <InstagramSmallIcon />
                @cocoloco_geelong
              </a>
            </div>
          </div>

          {/* Right column — newsletter + map */}
          <div>
            <h3
              className="text-[#FAF7F2] text-2xl font-bold mb-2"
              style={{ fontFamily: "var(--font-playfair-display), serif" }}
            >
              Stay in the Loop
            </h3>
            <p className="text-[#FAF7F2]/60 text-sm mb-5">
              Get updates on our grand opening.
            </p>

            {submitted ? (
              <div className="rounded-lg bg-[#8A9E7C]/20 border border-[#8A9E7C]/30 px-4 py-3 text-[#8A9E7C] text-sm mb-6">
                Thanks! We&apos;ll keep you posted on our opening.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 mb-6"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-white/10 border border-white/20 text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8A9E7C]/50 focus:border-[#8A9E7C]/50"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#8A9E7C] text-white text-sm font-medium hover:bg-[#7a8f6d] transition-colors duration-200 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}

            {/* Map placeholder */}
            <div className="rounded-xl bg-white/5 border border-white/10 h-48 flex items-center justify-center text-[#FAF7F2]/30 text-sm">
              [ Google Maps ]
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-[#FAF7F2]/40 text-sm">
          © 2026 Coco Loco. Geelong&apos;s 1st Hopper Bar.
        </div>
      </div>
    </section>
  );
}
