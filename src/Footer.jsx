import { useState } from "react";

export default function Footer() {
  const [comingSoonAlert, setComingSoonAlert] = useState(false);

  const whatsappNumber = "8801343455252";
  const phoneDisplay = "০১৩৪৩৪৫৫২৫২";
  const phoneLink = "01343455252";

  const handleYoutubeClick = (e) => {
    e.preventDefault();
    setComingSoonAlert(true);
    setTimeout(() => {
      setComingSoonAlert(false);
    }, 3000);
  };

  return (
    <footer className="bg-[#0f172a] text-slate-200 border-t border-slate-800 mt-10 relative">
      {/* YouTube-এ ক্লিক করলে মাঝখানে উপর থেকে আসা অ্যালার্ট/ব্যানার */}
      {comingSoonAlert && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-slate-900 text-white border border-rose-600/70 shadow-2xl rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all duration-300">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <span className="w-7 h-7 rounded-full bg-rose-700/20 text-rose-400 flex items-center justify-center shrink-0">
              <i className="fa-solid fa-wrench"></i>
            </span>
            <span>এই ফিচারটার এখনো কাজ চলতেছে</span>
          </div>
          <button
            type="button"
            onClick={() => setComingSoonAlert(false)}
            className="text-slate-400 hover:text-white text-xs cursor-pointer"
            aria-label="Close alert"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-7 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* বাম পাশ: লোগো, ছোট্ট দাগ ও আইকনসমূহ */}
        <div className="w-full md:w-1/2">
          {/* লোগো */}
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-white hover:opacity-90"
          >
            <span className="w-8 h-8 rounded-full bg-rose-700 flex items-center justify-center text-sm font-bold">
              <i className="fa-solid fa-store"></i>
            </span>
            <span className="font-extrabold text-base tracking-wide">
              Toko Lumo BD
            </span>
          </a>

          {/* লোগোর নিচে দুই পাশে প্যাডিংসহ ছোট্ট দাগ */}
          <div className="px-2 my-3">
            <div className="h-[2px] w-24 rounded-full bg-gradient-to-r from-rose-600 to-slate-700"></div>
          </div>

          {/* আইকন লিস্ট */}
          <div className="flex flex-col gap-2.5 mt-3">
            {/* ১. Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-all duration-200 hover:translate-x-1.5 w-fit"
            >
              <span className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-blue-600 text-white flex items-center justify-center transition-colors">
                <i className="fa-brands fa-facebook-f text-xs"></i>
              </span>
              <span>Toko Lumo BD</span>
            </a>

            {/* ২. YouTube (ক্লিক করলে অ্যালার্ট দেখাবে) */}
            <button
              type="button"
              onClick={handleYoutubeClick}
              className="group inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-all duration-200 hover:translate-x-1.5 w-fit cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-red-600 text-white flex items-center justify-center transition-colors">
                <i className="fa-brands fa-youtube text-xs"></i>
              </span>
              <span>YouTube</span>
            </button>

            {/* ৩. WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-all duration-200 hover:translate-x-1.5 w-fit"
            >
              <span className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-emerald-600 text-white flex items-center justify-center transition-colors">
                <i className="fa-brands fa-whatsapp text-sm"></i>
              </span>
              <span>Toko Lumo BD</span>
            </a>

            {/* ৪. কল / কল করুন + নম্বর */}
            <a
              href={`tel:${phoneLink}`}
              className="group inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-all duration-200 hover:translate-x-1.5 w-fit"
            >
              <span className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-rose-700 text-white flex items-center justify-center transition-colors">
                <i className="fa-solid fa-phone text-xs"></i>
              </span>
              <span>কল করুন — {phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* ডান পাশ (শুধু কম্পিউটার স্ক্রিনে): সুন্দর ফিচারের লেখা */}
        <div className="hidden md:block w-1/2 bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-sm font-extrabold text-white mb-3">
            কেন আমাদের কাছ থেকে অর্ডার করবেন?
          </h2>
          <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i>
              <span>
                পছন্দের প্রোডাক্টে চাপ দিয়ে সরাসরি WhatsApp-এ মেসেজ পাঠিয়ে ঝামেলাহীনভাবে অর্ডার করতে পারবেন।
              </span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i>
              <span>
                প্রোডাক্টের সঠিক দাম ও স্টক দেখে সাথে সাথে আমাদের সাথে কথা বলার সুযোগ রয়েছে।
              </span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i>
              <span>
                যেকোনো প্রশ্ন বা সহায়তার জন্য সরাসরি কল বা WhatsApp-এ যোগাযোগ করতে পারবেন।
              </span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}