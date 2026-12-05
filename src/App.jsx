import Header from "./Header";
import Footer from "./Footer";

// =========================================================================
// WHATSAPP ORDER CONFIGURATION (এটি হোয়াটসঅ্যাপ অর্ডারের কোড)
// নিচে আপনার WhatsApp নম্বর ও অর্ডারের মেসেজ ফরম্যাট দেওয়া আছে
// =========================================================================
const WHATSAPP_NUMBER = "8801343455252";

const orderOnWhatsApp = (productName, price) => {
  const message = `আসসালামু আলাইকুম, আমি এই প্রোডাক্টটি নিতে চাই:\nপ্রোডাক্ট: ${productName}\nদাম: ৳${price}`;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
};
// =========================================================================

// =========================================================================
// PRODUCTS LIST (নতুন প্রোডাক্ট যোগ করতে নিচের টেমপ্লেট কপি করে বসান)
// {
//   id: 6, // প্রতিটির জন্য আলাদা নম্বর দিন
//   title: "প্রোডাক্টের নাম",
//   image: "ছবির লিংক",
//   alt: "ছবির সংক্ষিপ্ত বর্ণনা",
//   price: 500, // অফার বা বর্তমান দাম
//   regularPrice: 700, // আগের বা রেগুলার দাম
//   inStock: true, // স্টকে থাকলে true, না থাকলে false
// }
// =========================================================================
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
    inStock: true,
  },
];

// প্রতিটি প্রোডাক্ট কার্ডকে আলাদা সহজ কম্পোনেন্টে রাখা হয়েছে যাতে প্রপস বোঝা ও এডিট করা সহজ হয়
function ProductCard({ product, onOrder }) {
  const { title, image, alt, price, regularPrice, inStock } = product;

  return (
    <div className="w-full bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden flex flex-col justify-between">
      <div>
        {/* ছবি ও স্টক ব্যাজ */}
        <div className="relative w-full">
          <span
            className={`absolute top-1.5 left-1.5 text-white text-[9px] font-semibold px-2 py-[2px] rounded uppercase tracking-wide z-10 ${
              inStock ? "bg-emerald-600" : "bg-red-600"
            }`}
          >
            {inStock ? "In Stock" : "out of stock"}
          </span>
          <img
            src={image}
            alt={alt}
            className={`w-full aspect-square object-cover block ${
              inStock ? "" : "opacity-75"
            }`}
          />
        </div>

        {/* প্রোডাক্টের নাম */}
        <div className="p-2">
          <h3 className="font-extrabold text-[11px] text-gray-800 line-clamp-2">
            {title}
          </h3>
        </div>
      </div>

      {/* দাম ও WhatsApp বাটন */}
      <div className="p-2 pt-0">
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs font-bold text-rose-700">
            <i className="fa-solid fa-bangladeshi-taka-sign"></i>
            {price}
          </span>
          <span className="text-[10px] line-through text-gray-400">
            <i className="fa-solid fa-bangladeshi-taka-sign"></i>
            {regularPrice}
          </span>
        </div>

        <div className="mt-2">
          <button
            type="button"
            disabled={!inStock}
            onClick={() => onOrder(title, price)}
            className={`w-full text-xs font-semibold py-1.5 rounded transition ${
              inStock
                ? "cursor-pointer bg-[#0f172a] hover:bg-slate-800 text-white"
                : "bg-slate-400 text-white/80 cursor-not-allowed"
            }`}
          >
            <i className="fa-brands fa-whatsapp"></i> WhatsApp order
          </button>
        </div>











<div>
  <div className="relative w-full">
    <span className="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-semibold px-2 py-[2px] rounded uppercase tracking-wide z-10">
      In Stock
    </span>
    <img
      src="https://cdn.businesskoro.com/products/25b71c46-3a12-4a28-8da0-40e4fa998efd.png"
      alt="light"
      className="w-full aspect-square object-cover block"
    />
  </div>

  <div className="p-2">
    <h3 className="font-extrabold text-[11px] text-gray-800 line-clamp-2">
      2-in-1 USB Starry Sky Galaxy Projector Night Light
    </h3>
  </div>

  <div className="p-2 pt-0">
    <div className="flex items-center gap-2 mt-1">
      <span className="text-xs font-bold text-rose-700">
        <i className="fa-solid fa-bangladeshi-taka-sign"></i>1250
      </span>
      <span className="text-[10px] line-through text-gray-400">
        <i className="fa-solid fa-bangladeshi-taka-sign"></i>1400
      </span>
    </div>

    <div className="mt-2">
      <button
        type="button"
        className="w-full text-xs font-semibold py-1.5 rounded transition cursor-pointer bg-[#0f172a] hover:bg-slate-800 text-white"
      >
        <i className="fa-brands fa-whatsapp"></i> WhatsApp order
      </button>
    </div>
  </div>
</div>





















        
      </div>
    </div>
  );
}


