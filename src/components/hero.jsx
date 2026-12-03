import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#f4efe6] w-full min-h-[calc(100vh-80px)] px-6 sm:px-10 md:px-16 py-12 md:py-16 font-mono flex items-center justify-center border-b-4 border-black scroll-mt-24"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        
        {/* KOLOM KIRI: FOTO DENGAN INDIKATOR LAMPU LIVE */}
        <div className="md:col-span-5 flex justify-center md:justify-start">
          <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
            
            {/* FRAME FOTO UTAMA */}
            <div className="relative w-full aspect-[4/4.6] border-4 border-black shadow-[10px_10px_0px_0px_#c85a32] bg-white overflow-hidden">
              <Image
                src="/nuel_fot.jpg"
                alt="Profile Nuel"
                fill
                sizes="(max-width: 768px) 90vw, 390px"
                className="object-cover object-center"
                priority
              />

              {/* LAMPU KEDAP-KEDIP DI SUDUT ATAS FOTO */}
              <div className="absolute top-3 right-3 bg-black/90 text-white border-2 border-black px-2.5 py-1 flex items-center gap-2 text-[10px] font-black tracking-widest uppercase">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                </span>
                ACTIVE
              </div>
            </div>

            {/* BAR STATUS BAWAH FOTO DENGAN LAMPU LED */}
            <div className="mt-4 bg-black text-white border-3 border-black px-4 py-2.5 flex items-center justify-between text-xs font-black tracking-wider uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00FF94] animate-pulse" />
                MAKASSAR, ID
              </span>
              <span className="text-[#FFED47]">2026 // ONLINE</span>
            </div>

          </div>
        </div>

        {/* KOLOM KANAN: KONTEN UTAMA & PANEL LAMPU LED */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          
          {/* TOP BAR: STATUS PILL + 3 LAMPU LED KEDAP-KEDIP */}
          <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-black/15">
            <div className="inline-flex items-center gap-2.5 bg-white text-black border-2 border-black font-black text-xs px-3.5 py-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase tracking-wider">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF94] opacity-90" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FF94] border border-black" />
              </span>
              Available for Projects &amp; Work
            </div>

            {/* DERETAN 3 LAMPU LED KEDAP-KEDIP */}
            <div className="flex items-center gap-2 bg-black px-3 py-1.5 border-2 border-black">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5C8D] animate-pulse" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFED47] animate-ping" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF94] animate-pulse [animation-delay:600ms]" />
            </div>
          </div>

          {/* HEADING */}
          <p className="text-sm sm:text-base font-black uppercase tracking-[0.25em] text-[#c85a32] mb-2">
            HELLO, MY NAME IS
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-black mb-5">
            NUEL
          </h1>

          {/* ROLE */}
          <div className="flex flex-wrap items-center gap-3 text-base sm:text-lg font-black text-black mb-6">
            <span>I AM A</span>
            <span className="bg-[#FFED47] text-black border-2 border-black px-3.5 py-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase tracking-wide">
              Freshgraduate
            </span>
          </div>

          {/* DESKRIPSI */}
          <p className="text-sm sm:text-base font-bold leading-relaxed text-black/80 max-w-xl mb-6">
            Menggabungkan keajaiban AI, Machine Learning, dan Desain Web Modern yang rapi sampai ke piksel terakhir.
          </p>

          {/* SPECIALIZATION TAGS DENGAN LAMPU MINI */}
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            <span className="inline-flex items-center gap-2 bg-white text-black border-2 border-black text-xs font-black px-3 py-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#4D9DE0] animate-pulse" />
              AI
            </span>
            <span className="inline-flex items-center gap-2 bg-white text-black border-2 border-black text-xs font-black px-3 py-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FFED47] border border-black animate-pulse [animation-delay:300ms]" />
              Machine Learning
            </span>
            <span className="inline-flex items-center gap-2 bg-white text-black border-2 border-black text-xs font-black px-3 py-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#c85a32] animate-pulse [animation-delay:600ms]" />
              Data Scientist
            </span>
          </div>

          {/* TOMBOL AKSI */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <a
              href="#social-media"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 bg-[#c85a32] text-white font-black text-sm md:text-base px-8 py-3.5 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:shadow-[5px_5px_0px_0px_#c85a32] transition-all uppercase tracking-wider"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF94] animate-ping" />
              LET&apos;S CONNECT &rarr;
            </a>

            <a
              href="#projects"
              className="flex-1 sm:flex-initial text-center bg-white text-black font-black text-sm md:text-base px-7 py-3.5 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFED47] transition-all uppercase tracking-wider"
            >
              VIEW WORKS
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}