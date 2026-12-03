"use client";

import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isManualScrolling = useRef(false);
  const scrollTimer = useRef(null);

  // Pemetaan warna khusus untuk tiap section
  const sectionColors = {
    home: { bg: "#FFED47", text: "#111111", border: "#000000", shadow: "#000000" },
    about: { bg: "#4D9DE0", text: "#FFFFFF", border: "#000000", shadow: "#000000" },
    projects: { bg: "#00FF94", text: "#111111", border: "#000000", shadow: "#000000" },
    "social-media": { bg: "#FF5C8D", text: "#FFFFFF", border: "#000000", shadow: "#000000" },
  };

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "social-media"];

    const observerCallback = (entries) => {
      if (isManualScrolling.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -40% 0px",
      threshold: 0.15,
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const handleScroll = () => {
      // 1. Deteksi posisi scroll untuk menampilkan tombol (> 300px)
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
        setIsMenuOpen(false);
      }

      // 2. Sembunyikan tombol saat pergerakan scroll sedang aktif
      setIsScrolling(true);
      setIsMenuOpen(false);

      if (scrollTimer.current !== null) {
        clearTimeout(scrollTimer.current);
      }

      // 3. Tampilkan kembali setelah scroll berhenti selama 200ms
      scrollTimer.current = setTimeout(() => {
        setIsScrolling(false);
      }, 200);

      if (isManualScrolling.current) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;
      if (isAtBottom) {
        setActiveSection("social-media");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    
    isManualScrolling.current = true;

    const resetManualScrollFlag = () => {
      setTimeout(() => {
        isManualScrolling.current = false;
      }, 800);
    };

    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      resetManualScrollFlag();
      return;
    }

    if (sectionId === "social-media") {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      resetManualScrollFlag();
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 50;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    resetManualScrollFlag();
  };

  const getMenuClass = (sectionName) => {
    const isActive = activeSection === sectionName;
    const shadowColor = sectionName === "social-media" ? "#FF5C8D" : "black";

    return `px-2.5 py-1 text-[11px] sm:px-3 sm:py-1 text-xs md:text-sm rounded transition-all duration-150 border-2 whitespace-nowrap ${
      isActive
        ? `border-black bg-white -translate-y-0.5 text-black font-black shadow-[2.5px_2.5px_0px_0px_${shadowColor}]`
        : `border-transparent text-black font-bold hover:border-black hover:bg-white hover:-translate-y-0.5 hover:shadow-[2.5px_2.5px_0px_0px_${shadowColor}]`
    }`;
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "social-media", label: "Socials" },
  ];

  // Ambil skema warna aktif berdasarkan section yang sedang dilihat
  const currentColor = sectionColors[activeSection] || sectionColors.home;

  return (
    <>
      <div className="w-full flex justify-center">
        <nav className="w-full px-3 py-1.5 bg-[#fef08a] border-b-2 sm:border-b-3 border-black flex justify-center items-center font-mono">
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 font-extrabold uppercase tracking-tight max-w-full overflow-x-auto no-scrollbar py-2 px-1 justify-center">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={getMenuClass(item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* TOMBOL & MENU FLOATING DI POJOK KANAN BAWAH */}
      {showBackToTop && (
        <div 
          className={`fixed bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-300 ${
            isScrolling ? "opacity-0 pointer-events-none translate-y-6 scale-90" : "opacity-100 translate-y-0 scale-100"
          }`}
        >
          {/* MENU KECIL POPUP */}
          {isMenuOpen && (
            <div className="mb-3 bg-[#f4efe6] border-3 border-black p-2.5 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-1.5 min-w-[150px] font-mono animate-in fade-in slide-in-from-bottom-2 duration-150">
              <div className="text-[10px] font-black text-gray-500 uppercase px-2 py-0.5 border-b border-black/20 mb-1">
                Quick Nav
              </div>
              {navItems.map((item) => {
                const itemColor = sectionColors[item.id];
                const isCurrent = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="text-left text-xs font-black px-3 py-1.5 rounded-lg border-2 transition-all flex items-center justify-between"
                    style={{
                      backgroundColor: isCurrent ? itemColor.bg : "transparent",
                      color: isCurrent ? itemColor.text : "#000000",
                      borderColor: isCurrent ? "#000000" : "transparent",
                      boxShadow: isCurrent ? "2px 2px 0px 0px rgba(0,0,0,1)" : "none",
                    }}
                  >
                    <span>{item.label}</span>
                    {isCurrent && <span className="text-[10px]">●</span>}
                  </button>
                );
              })}
            </div>
          )}

          {/* TOMBOL UTAMA DENGAN WARNA DINAMIS & ANIMASI AUTOMATIS */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Quick Navigation"
            className="border-3 border-black p-3 rounded-xl font-mono font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 cursor-pointer flex items-center justify-center group animate-bounce"
            style={{
              backgroundColor: currentColor.bg,
              color: currentColor.text,
            }}
          >
            <span className={`transition-transform duration-200 ${isMenuOpen ? "rotate-180" : "group-hover:-translate-y-0.5"}`}>
              {isMenuOpen ? "✕" : "▲"}
            </span>
          </button>
        </div>
      )}
    </>
  );
}