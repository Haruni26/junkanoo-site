"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowHeader(window.scrollY > 50);
    const frame = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <>
      {" "}
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 
        ${
          showHeader
            ? "bg-neutral-950/95 py-4 border-b border-b-white/40"
            : "bg-transparent py-5 -translate-y-full focus-within:translate-y-0 focus-within:bg-black"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <a
            href="#"
            className="text-base sm:text-2xl font-black tracking-tighter text-white uppercase"
          >
            Junkanoo
          </a>

          <nav className="flex items-center gap-8">
            <ul className="flex gap-3 sm:gap-8 font-sans text-[10px] sm:text-xs font-bold uppercase sm:tracking-widest text-white">
              <li>
                <a
                  href="#groups"
                  className="hover:text-yellow-500 transition-colors"
                >
                  Groups
                </a>
              </li>
              <li>
                <a
                  href="#history"
                  className="hover:text-yellow-500 transition-colors"
                >
                  History
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-yellow-500 transition-colors"
                >
                  Gallery
                </a>
              </li>
              {/* <li>
                <a
                  href="#about"
                  className="hover:text-yellow-500 transition-colors"
                >
                  About
                </a>
              </li> */}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
