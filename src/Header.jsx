import { useEffect, useState } from "react";

export default function Header() {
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
            tashin
              
            </span>
          </a>

          {/* কম্পিউটারে ডান পাশে তারিখ ও সময় */}
          <div className="hidden md:block text-right shrink-0 leading-tight">
            <div className="text-xs font-semibold text-slate-200">
              {formattedDate}
            </div>
            <div className="text-[11px] text-rose-400 font-bold">
              {formattedTime}
            </div>
          </div>
        </div>
      </header>

      {/* মোবাইলে নিচে ডান কোণায় তারিখ ও সময় (বট/উইজেটের মতো ছোট্ট বক্সে) */}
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
