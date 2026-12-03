import { useEffect, useState } from "react";

export default function Header({ searchQuery, setSearchQuery }) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const formattedTime = now.toLocaleTimeString("bn-BD", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#0f172a] text-white border-b border-slate-800 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* বাম পাশে লোগো / নাম */}
          <a
            href="#top"
            className="flex items-center gap-2 shrink-0 text-white hover:opacity-90"
          >
            <span className="w-8 h-8 rounded-full bg-rose-700 flex items-center justify-center text-sm font-bold">
              <i className="fa-solid fa-store"></i>
            </span>
            <span className="font-extrabold text-sm sm:text-base tracking-wide">
              Toko Lumo BD
            </span>
          </a>

          {/* কম্পিউটারে সার্চ বক্স (সবসময় খোলা) */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="প্রোডাক্ট খুঁজুন..."
              className="w-full bg-slate-800 text-white placeholder-slate-400 text-sm rounded-full pl-4 pr-10 py-1.5 border border-slate-700 focus:outline-none focus:border-rose-600"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            ) : (
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <i className="fa-solid fa-magnifying-glass text-xs"></i>
              </span>
            )}
          </div>

          {/* কম্পিউটারে ডান পাশে তারিখ ও সময় */}
          <div className="hidden md:block text-right shrink-0 leading-tight">
            <div className="text-xs font-semibold text-slate-200">
              {formattedDate}
            </div>
            <div className="text-[11px] text-rose-400 font-bold">
              {formattedTime}
            </div>
          </div>

          {/* মোবাইলে ডান পাশে সার্চ আইকন বাটন */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-white cursor-pointer transition-transform duration-200 active:scale-90"
              aria-label="Toggle search"
            >
              <i
                className={`fa-solid ${
                  mobileSearchOpen ? "fa-xmark" : "fa-magnifying-glass"
                } text-xs`}
              ></i>
            </button>
          </div>
        </div>

        {/* মোবাইলে সার্চ আইকনে চাপ দিলে ট্রান্সফর্ম হয়ে বাম দিকে খুলে বের হবে */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out px-4 ${
            mobileSearchOpen
              ? "max-h-20 pb-3 opacity-100 translate-x-0 scale-100"
              : "max-h-0 pb-0 opacity-0 translate-x-8 scale-95 pointer-events-none"
          }`}
        >
          <div className="relative origin-right transition-transform duration-300">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="প্রোডাক্ট খুঁজুন..."
              className="w-full bg-slate-800 text-white placeholder-slate-400 text-sm rounded-full pl-4 pr-10 py-1.5 border border-slate-700 focus:outline-none focus:border-rose-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear mobile search"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* মোবাইলে নিচে ডান কোণায় তারিখ ও সময় (বট/উইজেটের মতো ছোট্ট বক্সে) */}
      <div className="md:hidden fixed bottom-3 right-3 z-40 bg-[#0f172a] text-white border border-slate-700 rounded-2xl px-3 py-2 shadow-xl leading-tight pointer-events-none">
        <div className="text-[10px] font-semibold text-slate-200">
          {formattedDate}
        </div>
        <div className="text-[10px] font-bold text-rose-400">
          {formattedTime}
        </div>
      </div>
    </>
  );
}