import React from 'react';
import Image from 'next/image';
import { getWhatsAppBookingUrl } from '@/constants/contact';

const TOUR_DESCRIPTION_PLACEHOLDER =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export default function PopularToursSection() {
  const popularTours = [
    {
      categoryTitle: 'INDONESIAN TOUR',
      title: 'Nanggulan Fresh Cycling',
      description: TOUR_DESCRIPTION_PLACEHOLDER,
      image: '/images/tours/domestic-nanggulan-fresh.jpg',
      alt: 'Nanggulan Fresh Cycling - MOANA Yogyakarta',
      href: getWhatsAppBookingUrl('Nanggulan Fresh Cycling', 'luna'),
    },
    {
      categoryTitle: 'ENGLISH TOUR',
      title: 'Menoreh Village Cycling',
      description: TOUR_DESCRIPTION_PLACEHOLDER,
      image: '/images/tours/international-menoreh-village.jpg',
      alt: 'Menoreh Village Cycling - MOANA Yogyakarta',
      href: 'https://globaltix.com/moana',
    },
    {
      categoryTitle: 'CORPORATE TOUR',
      title: 'Nanggulan Village Cycling',
      description: TOUR_DESCRIPTION_PLACEHOLDER,
      image: '/images/tours/corporate-nanggulan-village.jpg',
      alt: 'Nanggulan Village Cycling - MOANA Yogyakarta',
      href: getWhatsAppBookingUrl('Nanggulan Village Cycling', 'luna'),
    },
  ];

  return (
    <section id="tours" className="relative py-16 md:py-20 px-4 md:px-8 bg-[#197680] scroll-mt-20 overflow-hidden">
      {/* Topographic Contour Pattern Overlay (#2EACAD on #197680) */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-85 z-0"
        style={{
          backgroundImage: "url('/images/hero/topographic-contour-pattern.svg')",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="lato-black text-3xl sm:text-4xl lg:text-[42px] uppercase text-white tracking-wider">
            POPULAR TOURS
          </h2>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {popularTours.map((tour) => (
            <div key={tour.categoryTitle} className="flex flex-col">
              {/* Category Title above each Card */}
              <h3 className="lato-bold text-xl sm:text-[22px] uppercase text-[#FFF6BA] text-center mb-4 tracking-wider">
                {tour.categoryTitle}
              </h3>

              {/* Card Container: Fixed resting height, full white curtain rises to top on hover */}
              <div className="group relative bg-white rounded-none overflow-hidden flex-1 flex flex-col">
                {/* Full-Bleed Top Photo Thumbnail & Rising White Curtain Overlay */}
                <div className="relative w-full aspect-[10/7] bg-gray-100">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={tour.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Thin accent line along bottom edge of photo in resting state */}
                    <div
                      className="absolute bottom-0 inset-x-0 h-[3px] bg-[#ff6900] z-10 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Rising White Panel: starts at top-full (bottom of image), slides up to top-0 on hover */}
                  <div className="absolute left-0 right-0 top-full group-hover:top-0 z-20 bg-white min-h-[600px] transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-5 md:px-4 lg:px-6 pt-6 md:pt-5 lg:pt-7 text-center">
                    <h4 className="lato-bold text-xl md:text-lg lg:text-xl xl:text-[22px] text-[#2EACAD] tracking-tight leading-snug text-center">
                      {tour.title}
                    </h4>

                    <p className="lato-regular mt-4 md:mt-3 lg:mt-4 text-sm md:text-xs lg:text-[13px] xl:text-sm text-[#05272E]/85 leading-relaxed opacity-0 translate-y-3 transition-all duration-200 delay-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:duration-400 group-hover:delay-150 pointer-events-none group-hover:pointer-events-auto">
                      {tour.description}
                    </p>
                  </div>
                </div>

                {/* Invisible Base Spacer: preserves identical card height before & during hover */}
                <div
                  className="px-5 md:px-4 lg:px-6 pt-6 md:pt-5 lg:pt-7 pb-7 md:pb-6 lg:pb-8 flex-1 flex flex-col items-center justify-between text-center invisible pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <h4 className="lato-bold text-xl md:text-lg lg:text-xl xl:text-[22px] tracking-tight leading-snug">
                    {tour.title}
                  </h4>

                  <div className="mt-7 flex justify-center">
                    <span className="lato-bold inline-flex items-center justify-center rounded-full text-xs uppercase tracking-wider px-7 py-2.5">
                      READ MORE
                    </span>
                  </div>
                </div>

                {/* Anchored Centered Pill Button at Bottom (always crisp and clickable above white curtain) */}
                <div className="absolute bottom-0 inset-x-0 pb-7 md:pb-6 lg:pb-8 z-30 flex justify-center pointer-events-none">
                  <a
                    href={tour.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto lato-bold inline-flex items-center justify-center rounded-full bg-[#ff6900] hover:bg-[#e65e00] text-white text-xs uppercase tracking-wider px-7 py-2.5 transition-colors duration-200"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* One Day Tour Callout & CTA */}
        <div className="mt-12 sm:mt-14 flex flex-col items-center text-center gap-4">
          <p className="lato-bold text-lg sm:text-xl text-white tracking-wide">
            Looking for a One Day Tour?
          </p>
          <a
            href={getWhatsAppBookingUrl('One Day Tour', 'luna')}
            target="_blank"
            rel="noopener noreferrer"
            className="lato-bold inline-flex items-center justify-center rounded-full bg-[#ff6900] hover:bg-[#e65e00] text-white text-xs sm:text-sm uppercase tracking-wider px-7 py-3 transition-colors duration-200"
          >
            GET IN TOUCH WITH OUR TEAM!
          </a>
        </div>

      </div>
    </section>
  );
}
