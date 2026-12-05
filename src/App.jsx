import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

// ১. প্রোডাক্টের লিস্ট (নতুন প্রোডাক্ট যোগ করতে চাইলে নিচে আরেকটা { ... } ব্লক বাড়ান)
const products = [
  {
    id: 1,
    title:
      "2-in-1 USB Starry Sky Galaxy Projector Night Light – 360° Flexible LED Projection Lamp for Bedroom & Home Decoration",
    image:
      "https://cdn.businesskoro.com/products/25b71c46-3a12-4a28-8da0-40e4fa998efd.png",
    alt: "light",
    price: 1250,
    regularPrice: 1400,
    inStock: true,
  },
  {
    id: 2,
    title: "Hoco M105 Sharp, wired gaming earphones with mic Original Base",
    image:
      "https://cdn.businesskoro.com/products/3d3fb7e0-ac09-4772-ad7a-a5c8ef4683fc.png",
    alt: "earphones",
    price: 550,
    regularPrice: 750,
    inStock: true,
  },
  {
    id: 3,
    title:
      "XG88 Pro Wireless Bluetooth Smart Sunglasses with Hands-Free Calling & Music Playback",
    image:
      "https://cdn.businesskoro.com/products/fce74c21-2b59-4dcd-845f-53b32d608427.png",
    alt: "sunglasses",
    price: 850,
    regularPrice: 1000,
    inStock: true,
  },
  {
    id: 4,
    title: "VENUM Premium – Hoodie & Drop Shoulder combo",
    image:
      "https://cdn.businesskoro.com/products/61a9200d-f5dc-4f72-829c-2c4630ec39cb.png",
    alt: "hoodie",
    price: 950,
    regularPrice: 1400,
    inStock: true,
  },
  {
    id: 5,
    title: "Mini Body Massage Gun SL-720 (original Version)",
    image:
      "https://cdn.businesskoro.com/legacy-cloudinary/backend/552e8549b59287a6835b-g5xwaxwiejvo9jplguv6.webp",
    alt: "Mini Body Massage Gun SL-720",
    price: 680,
    regularPrice: 800,
    inStock: false,
  },
];

export default function App() {
  // ২. সার্চে যা লেখা হবে তা এখানে জমা থাকবে
  const [searchQuery, setSearchQuery] = useState("");

  // ৩. আপনার WhatsApp নম্বর
  const phone = "8801343455252";

  // ৪. WhatsApp order বাটনে চাপ দিলে এই ফাংশন চলবে
  const orderOnWhatsApp = (name, price) => {
    const text = `আসসালামু আলাইকুম, আমি এই প্রোডাক্টটি নিতে চাই:\nপ্রোডাক্ট: ${name}\nদাম: ৳${price}`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  // ৫. সার্চ লেখা অনুযায়ী প্রোডাক্ট ফিল্টার করা
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-gray-50">
      {/* হেডার ও সার্চ */}
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* প্রোডাক্ট গ্রিড */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4">
        {filteredProducts.length === 0 ? (
          <p className="text-center text-sm text-gray-500 py-12">
            কোনো প্রোডাক্ট পাওয়া যায়নি।
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="w-full bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* ছবি ও স্টক ব্যাজ */}
                  <div className="relative w-full">
                    <span
                      className={`absolute top-1.5 left-1.5 text-white text-[9px] font-semibold px-2 py-[2px] rounded uppercase tracking-wide z-10 ${
                        item.inStock ? "bg-emerald-600" : "bg-red-600"
                      }`}
                    >
                      {item.inStock ? "In Stock" : "out of stock"}
                    </span>
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={`w-full aspect-square object-cover block ${
                        item.inStock ? "" : "opacity-75"
                      }`}
                    />
                  </div>

                  {/* প্রোডাক্টের নাম (h1) */}
                  <div className="p-2">
                    <h1 className="font-extrabold text-[11px] text-gray-800 line-clamp-2">
                      {item.title}
                    </h1>
                  </div>
                </div>

                {/* দাম (h2, h3) ও WhatsApp বাটন */}
                <div className="p-2 pt-0">
                  <div className="flex items-center gap-2 mt-1">
                    <h2 className="text-xs font-bold text-rose-700">
                      <i className="fa-solid fa-bangladeshi-taka-sign"></i>
                      {item.price}
                    </h2>
                    <h3 className="text-[10px] line-through text-gray-400">
                      <i className="fa-solid fa-bangladeshi-taka-sign"></i>
                      {item.regularPrice}
                    </h3>
                  </div>

                  <div className="mt-2">
                    <button
                      disabled={!item.inStock}
                      onClick={() => orderOnWhatsApp(item.title, item.price)}
                      className={`w-full text-xs font-semibold py-1.5 rounded transition ${
                        item.inStock
                          ? "cursor-pointer bg-[#0f172a] hover:bg-slate-800 text-white"
                          : "bg-slate-400 text-white/80 cursor-not-allowed"
                      }`}
                    >
                      <i className="fa-brands fa-whatsapp"></i> WhatsApp order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ফুটার */}
      <Footer />
    </div>
  );
}
