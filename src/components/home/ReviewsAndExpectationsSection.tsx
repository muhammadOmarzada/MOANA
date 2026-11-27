'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { TRIPADVISOR_REVIEWS, TRIPADVISOR_SUMMARY } from '@/data/reviews';
import { useDirectionalScrollReveal } from '@/hooks/useDirectionalScrollReveal';

const subscribeToDesktopQuery = (callback: () => void) => {
  const mql = window.matchMedia('(min-width: 640px)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
};

const getIsDesktopSnapshot = () => window.matchMedia('(min-width: 640px)').matches;
const getIsDesktopServerSnapshot = () => true;

export default function ReviewsAndExpectationsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const { ref: reviewsRef, getTransitionClass: getReviewsTransition } =
    useDirectionalScrollReveal<HTMLDivElement>(0.85, 100);
  const { ref: expectationsRef, getTransitionClass: getExpectationsTransition } =
    useDirectionalScrollReveal<HTMLDivElement>(0.85, 100);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot
  );

  const cardsPerView = isDesktop ? 3 : 1;
  const maxStartIndex = Math.max(0, TRIPADVISOR_REVIEWS.length - cardsPerView);
  const clampedStartIndex = Math.min(startIndex, maxStartIndex);
  const canGoPrev = clampedStartIndex > 0;
  const canGoNext = clampedStartIndex < maxStartIndex;
  const expectations = [
    {
      title: 'Authenticity',
      image: '/images/expectations/authenticity.png',
      description: 'Explore the true essence of Yogyakarta, from bustling markets to serene village paths, all guided by locals who share their deep knowledge and love for the city.'
    },
    {
      title: 'Adventure',
      image: '/images/expectations/adventure.png',
      description: 'Experience Yogyakarta like never before, as you cycle through its diverse landscapes and uncover its rich cultural heritage.'
    },
    {
      title: 'Local Expertise',
      image: '/images/expectations/local-expertise.png',
      description: 'Our friendly and knowledgeable local guides will lead you on a journey filled with stories and insights that bring the city’s history and traditions to life.'
    },
    {
      title: 'Sustainability',
      image: '/images/expectations/sustainability.png',
      description: 'By choosing MOANA, you’re supporting sustainable tourism that benefits the environment and the local community.'
    }
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* ================= PART 1: TRIPADVISOR REVIEWS ================= */}
        <div ref={reviewsRef}>
          {/* Header */}
          <div className="text-center mb-10">
            <h2
              className={`mansalva-regular text-3xl sm:text-4xl lg:text-5xl text-[#2EACAD] tracking-wide transform transition-all ease-out ${getReviewsTransition(
                0,
                3
              )}`}
            >
              TripAdvisor Travellers&apos; Choice 2023–2025
            </h2>
            <p
              className={`mansalva-regular mt-1.5 text-base sm:text-lg md:text-xl text-[#2EACAD] tracking-wide transform transition-all ease-out ${getReviewsTransition(
                1,
                2
              )}`}
            >
              Top #1 Outdoor Activities in Yogyakarta
            </p>
          </div>

          {/* Review Grid: Aggregator + Review Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 items-stretch">
            
            {/* Left Summary (Borderless Text & Logo) */}
            <div
              className={`flex flex-col justify-center items-center text-center py-2 transform transition-all ease-out ${getReviewsTransition(
                2,
                1
              )}`}
            >
              <span className="text-2xl font-bold text-black tracking-normal leading-tight">
                {TRIPADVISOR_SUMMARY.label}
              </span>
              {/* 5 Solid Green TripAdvisor Rating Circles */}
              <div
                className="flex items-center justify-center gap-1 my-2"
                aria-label={`${TRIPADVISOR_SUMMARY.rating} out of 5 rating`}
              >
                {Array.from({ length: TRIPADVISOR_SUMMARY.rating }, (_, i) => (
                  <span key={i} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#00852f]" />
                ))}
              </div>
              <p className="text-sm text-black leading-snug">
                Based on <strong className="font-bold">{TRIPADVISOR_SUMMARY.totalReviews} reviews</strong>
              </p>
              <Image
                src="/images/logo/tripadvisor-logo.png"
                alt="Tripadvisor"
                width={284}
                height={60}
                className="h-7 w-auto mt-3"
              />
            </div>

            {/* Right 3 Testimonial Cards Carousel */}
            <div
              className={`relative min-w-0 transform transition-all ease-out ${getReviewsTransition(
                3,
                0,
                true
              )}`}
            >
              {canGoPrev && (
                <button
                  type="button"
                  onClick={() => setStartIndex(Math.max(0, clampedStartIndex - 1))}
                  aria-label="Previous TripAdvisor reviews"
                  className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#e0e0e0] shadow-sm text-gray-600 hover:text-[#05272E] hover:border-gray-300 flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
              )}

              <div className="overflow-hidden py-1 -my-1">
                <div
                  style={{ '--slide-index': clampedStartIndex } as React.CSSProperties}
                  className="w-full flex gap-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] -translate-x-[calc(var(--slide-index)*(100%+20px))] sm:-translate-x-[calc(var(--slide-index)*((100%+20px)/3))]"
                >
                  {TRIPADVISOR_REVIEWS.map((r) => (
                    <div
                      key={r.id}
                      className="w-full sm:w-[calc((100%-40px)/3)] shrink-0 bg-white rounded-2xl px-7 py-6 sm:p-6 shadow-xs border border-[#e0e0e0] min-h-[260px] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3.5 mb-3.5">
                          {r.avatar ? (
                            <Image
                              src={r.avatar}
                              alt={r.author}
                              width={44}
                              height={44}
                              className="w-11 h-11 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <div
                              className="w-11 h-11 rounded-full overflow-hidden bg-[#E8ECEF] text-[#7D8C93] border border-[#DCE2E6] shrink-0"
                              aria-hidden="true"
                            >
                              <svg className="w-full h-full" viewBox="0 0 36 36" fill="currentColor">
                                <circle cx="18" cy="13.5" r="5.5" />
                                <path d="M5 36a13 13 0 0 1 26 0z" />
                              </svg>
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-bold text-[#05272E] truncate" title={r.author}>{r.author}</h4>
                            <span className="text-xs text-gray-500 block">{r.date}</span>
                          </div>
                        </div>
                        {/* Rating Circles */}
                        <div
                          className="flex items-center gap-1.5 mb-3"
                          aria-label={`${r.rating} out of 5 rating`}
                        >
                          {Array.from({ length: r.rating }, (_, idx) => (
                            <span key={idx} className="w-4 h-4 rounded-full bg-[#00852f]" />
                          ))}
                        </div>
                        <p className="text-sm font-bold text-[#05272E] mb-1.5">{r.title}</p>
                        <p className="text-[13px] sm:text-sm text-gray-600 line-clamp-4 leading-relaxed">{r.content}</p>
                      </div>
                      {r.reviewUrl ? (
                        <a
                          href={r.reviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#2EACAD] font-semibold mt-4 inline-block w-fit hover:underline"
                        >
                          Read more
                        </a>
                      ) : (
                        <span className="text-xs text-[#2EACAD] font-semibold mt-4">
                          Read more
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {canGoNext && (
                <button
                  type="button"
                  onClick={() => setStartIndex(Math.min(maxStartIndex, clampedStartIndex + 1))}
                  aria-label="Next TripAdvisor reviews"
                  className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#e0e0e0] shadow-sm text-gray-600 hover:text-[#05272E] hover:border-gray-300 flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* ================= PART 2: WHAT YOU CAN EXPECT ================= */}
        <div ref={expectationsRef}>
          {/* Header */}
          <div className="text-center mb-12">
            <h2
              className={`mansalva-regular text-3xl sm:text-4xl lg:text-5xl text-[#2EACAD] tracking-wide transform transition-all ease-out ${getExpectationsTransition(
                0,
                5
              )}`}
            >
              What you can expect from the tour
            </h2>
            <p
              className={`mansalva-regular mt-1.5 text-base sm:text-lg md:text-xl text-[#2EACAD] tracking-wide transform transition-all ease-out ${getExpectationsTransition(
                1,
                4
              )}`}
            >
              Even if you are locals!
            </p>
          </div>

          {/* 4 Circular Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {expectations.map((item, idx) => (
              <div
                key={item.title}
                className={`flex flex-col items-center transform transition-all ease-out ${getExpectationsTransition(
                  2 + idx,
                  3 - idx,
                  true
                )}`}
              >
                {/* Circular image with built-in orange ring */}
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
                </div>

                <h3 className="text-lg font-bold text-[#2EACAD] mb-2 font-sans">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed max-w-[240px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p
            className={`text-center text-xs text-gray-500 italic mt-10 transform transition-all ease-out ${getExpectationsTransition(
              5,
              0
            )}`}
          >
            ...plus other interesting experiences and more!
          </p>
        </div>

      </div>
    </section>
  );
}
