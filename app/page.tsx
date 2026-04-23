"use client";

import content from "@/data/content.json";
import Image from "next/image";
import { useState } from "react";
import { SmokeBackground } from "./components/SmokeBackground";

export default function Home() {
  const [showPopup, setShowPopup] = useState(false);

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <div className="relative min-h-screen selection:bg-accent/30 selection:text-ash overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Coming Soon Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          />
          <div className="glass relative p-12 overflow-hidden rounded-3xl max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="absolute inset-0 fog-gradient opacity-50" />
            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl font-serif text-ash italic">
                Coming Soon
              </h3>
              <p className="text-sm font-sans tracking-widest uppercase opacity-50">
                This ritual is still being refined.
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="mt-4 px-8 py-3 rounded-full border border-ash/10 text-[10px] tracking-[0.3em] uppercase hover:bg-ash hover:text-background transition-all duration-500"
              >
                Return
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-10 mix-blend-difference text-ash">
        <span className="text-xl font-serif tracking-widest uppercase">
          {content.brand.name}
        </span>
        <div className="hidden md:flex gap-12 font-sans text-[10px] tracking-[0.3em] uppercase opacity-60">
          {content.footer.links.map((link) => (
            <a
              key={link}
              href="#"
              onClick={handleComingSoon}
              className="hover:opacity-100 transition-opacity"
            >
              {link}
            </a>
          ))}
        </div>
        <button
          onClick={handleComingSoon}
          className="text-[10px] tracking-[0.3em] uppercase border-b border-ash/20 pb-1 hover:border-ash transition-all"
        >
          Shop
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0 bg-background overflow-hidden">
          {/* Deep animated glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] max-w-[1000px] max-h-[1000px] bg-accent/5 rounded-full blur-[120px] animate-pulse mix-blend-screen" />
          <div className="absolute top-1/4 right-1/4 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-ash/5 rounded-full blur-[100px] animate-slow-pan mix-blend-screen" />
          
          {/* Interactive Smoke Physics */}
          <SmokeBackground />
          
          {/* Vignette and smooth base fade */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)] pointer-events-none z-10 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none z-10" />
        </div>

        <div className="relative z-10 text-center space-y-8 px-4">
          <h1 className="text-6xl md:text-[10rem] font-serif italic text-ash tracking-tighter leading-none">
            {content.brand.motto}
          </h1>
          <p className="text-xs md:text-sm font-sans tracking-[0.4em] uppercase opacity-40">
            {content.brand.tagline}
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20 animate-bounce">
          <div className="w-[1px] h-12 bg-ash" />
        </div>
      </section>

      {/* Backstory */}
      <section className="py-40 px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.5em] uppercase opacity-30">
                Our Origin
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-ash leading-tight">
                {content.backstory.title}
              </h2>
            </div>
            <p className="text-xl leading-relaxed font-sans opacity-60 font-light">
              {content.backstory.content}
            </p>
            <div className="pt-6 border-t border-ash/10 w-fit">
              <p className="text-[10px] tracking-[0.3em] uppercase opacity-30 font-medium">
                Founder & Creative Director — {content.backstory.founder}
              </p>
            </div>
          </div>
          <div className="aspect-[4/5] glass rounded-[2rem] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-ash/5 flex items-center justify-center">
              <Image
                src="/assets/a.jpg"
                alt="Backstory"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
              <div className="w-[120%] h-[1px] bg-ash/10 rotate-45 group-hover:rotate-12 transition-transform duration-[2s] ease-out" />
              <div className="w-[120%] h-[1px] bg-ash/10 -rotate-45 group-hover:-rotate-12 transition-transform duration-[2s] ease-out" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-12 flex justify-between items-end">
              <span className="text-[10px] tracking-[0.5em] uppercase opacity-20">
                Volume 01
              </span>
              <button
                onClick={handleComingSoon}
                className="w-12 h-12 border border-ash/10 rounded-full flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity focus:outline-none"
              >
                <span className="text-ash">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-40 px-8 bg-ash/[0.01]">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <span className="text-[10px] tracking-[0.5em] uppercase opacity-30">
              Collection
            </span>
            <h2 className="text-3xl font-serif italic text-ash">
              The Ritual Essentials
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {content.products.map((product: any) => (
              <div
                key={product.id}
                className="glass p-1px rounded-[2.5rem] overflow-hidden group"
              >
                <div className="bg-background/40 hover:bg-background/20 transition-colors duration-500 p-10 h-full flex flex-col space-y-10">
                  <div className="aspect-square relative flex items-center justify-center overflow-hidden rounded-2xl bg-ash/[0.03]">
                    <div className="absolute inset-0 fog-gradient opacity-30 scale-150 group-hover:scale-100 transition-transform duration-[3s] ease-out" />
                    {product.assets ? (
                      <Image
                        src={product.assets}
                        alt={product.name}
                        width={500}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="relative z-10 text-6xl font-serif italic opacity-10 group-hover:opacity-30 transition-opacity duration-1000">
                        {product.name[0]}
                      </div>
                    )}
                  </div>
                  <div className="space-y-6 flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-serif text-ash">
                          {product.name}
                        </h3>
                        <p className="text-[9px] tracking-[0.3em] uppercase opacity-30 font-medium">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="font-sans text-xs tracking-widest opacity-40">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed opacity-50 font-light">
                      {product.description}
                    </p>
                  </div>
                  <button
                    onClick={handleComingSoon}
                    className="w-full py-5 rounded-full border border-ash/10 text-[10px] tracking-[0.3em] uppercase hover:bg-ash hover:text-background transition-all duration-500 font-medium"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-8 border-t border-ash/5">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-serif tracking-[0.2em] uppercase text-ash">
                {content.brand.name}
              </h2>
              <p className="max-w-xs text-sm leading-relaxed opacity-40 font-light italic">
                Crafted for the quiet hours, for the architects of the night.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-24 gap-y-10">
              <div className="space-y-6">
                <span className="text-[10px] tracking-[0.3em] uppercase opacity-20">
                  Aether
                </span>
                <ul className="space-y-4">
                  {content.footer.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        onClick={handleComingSoon}
                        className="text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <span className="text-[10px] tracking-[0.3em] uppercase opacity-20">
                  Connect
                </span>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="#"
                      onClick={handleComingSoon}
                      className="text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={handleComingSoon}
                      className="text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
                    >
                      Archive
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-ash/5 flex flex-col md:flex-row justify-between gap-6">
            <p className="text-[10px] tracking-[0.2em] uppercase opacity-20">
              {content.footer.copyright}
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase opacity-20 italic">
              Silence, distilled.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
