import Image from "next/image";
import Link from "next/link";
import { FaBoxOpen, FaMoneyBillWave, FaUndoAlt } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const benefits = [
  { title: "Cash on Delivery", description: "Pay at your doorstep. Simple and trusted for first-time buyers.", icon: FaMoneyBillWave },
  { title: "EasyPaisa", description: "Upload your payment screenshot at checkout for verification.", icon: FaMoneyBillWave },
  { title: "Returns support", description: "Straightforward communication for exchanges and returns.", icon: FaUndoAlt },
];

export function Hero() {
  return (
    <section className="store-hero overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-950 via-slate-800 to-slate-500 text-white sm:rounded-3xl">
      <div className="store-hero-grid grid items-center gap-7 p-5 sm:gap-10 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:p-12">
        <div className="store-hero-copy min-w-0 text-center lg:text-left">
          <p className="store-hero-badge inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold leading-relaxed text-white/80">
            <HiOutlineShoppingBag className="h-4 w-4 shrink-0 text-stone-200" />
            <span>COD & EasyPaisa · Across Pakistan</span>
          </p>
          <h1 className="store-hero-title mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Fashionable outfits for your <span className="text-stone-200">everyday style.</span>
          </h1>
          <p className="store-hero-description mx-auto mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base lg:mx-0">
            <span className="store-hero-description-full">Complete your everyday look with a comfortable shirt, easy-to-style trousers, and a practical bag. Great for casual outings, travel, or daily wear.</span>
            <span className="store-hero-description-compact">Comfortable, easy-to-style outfits for everyday wear.</span>
          </p>
          <div className="store-hero-actions mt-6 flex flex-col justify-center gap-3 min-[400px]:flex-row lg:justify-start">
            <Link href="/products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-stone-200">
              <FaBoxOpen className="h-4 w-4 shrink-0" /> Start shopping
            </Link>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">How it works</a>
          </div>
        </div>
        <div className="store-hero-image mx-auto w-full max-w-[280px] sm:max-w-sm lg:max-w-md">
          <div className="store-hero-image-frame relative aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-white/70 shadow-sm sm:aspect-square sm:rounded-3xl">
            <Image src="/store-home.jpg" alt="Clothing collection with a jacket and trousers" fill priority sizes="(min-width: 1024px) 40vw, (min-width: 600px) and (max-height: 600px) and (orientation: landscape) 32vw, (min-width: 640px) 384px, 280px" className="object-contain p-4 sm:p-6" />
          </div>
        </div>
      </div>
      <div className="store-hero-benefits grid gap-4 border-t border-slate-200/80 bg-stone-100 p-5 text-slate-900 sm:grid-cols-3 sm:p-6 lg:px-12">
        {benefits.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-4 w-4" /></span>
            <div><h2 className="text-sm font-semibold text-slate-900">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-600">{description}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
