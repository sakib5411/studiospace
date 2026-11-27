"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { HERO_SLIDES } from "@/lib/constants";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HomeHero() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="hero-swiper h-[540px] sm:h-[600px] lg:h-[660px]"
      >
        {HERO_SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
              <div className="container-page relative flex h-full items-center">
                <div className="max-w-2xl animate-fade-up py-16">
                  <span className="badge border border-white/20 bg-white/10 text-white backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5 text-brand-300" />
                    {slide.eyebrow}
                  </span>
                  <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={slide.primary.href} className="btn-primary">
                      {slide.primary.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={slide.secondary.href}
                      className="btn border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                    >
                      {slide.secondary.label}
                    </Link>
                  </div>
                  <div className="mt-10 flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <span>500+ Spaces</span>
                    <span className="h-1 w-1 rounded-full bg-brand-400" />
                    <span>Verified Hosts</span>
                    <span className="h-1 w-1 rounded-full bg-brand-400" />
                    <span>Instant Booking</span>
                  </div>
                </div>
              </div>
              <span className="absolute bottom-6 right-6 hidden font-display text-6xl font-black text-white/10 lg:block">
                0{index + 1}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .hero-swiper .swiper-pagination-bullet {
          width: 28px;
          height: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.45);
          opacity: 1;
          transition: width 0.3s ease;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          width: 48px;
          background: #f97316;
        }
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          color: white;
          background: rgba(15, 23, 42, 0.45);
          width: 40px;
          height: 40px;
          border-radius: 999px;
          backdrop-filter: blur(8px);
        }
        .hero-swiper .swiper-button-next:after,
        .hero-swiper .swiper-button-prev:after {
          font-size: 14px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}
