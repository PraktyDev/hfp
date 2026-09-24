"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  {
    src: "/IMG-20260909-WA0026.jpg",
    alt: "Host father mentoring young female university student with study materials",
    caption: "Academic & Spiritual Mentorship",
  },
  {
    src: "/IMG-20260909-WA0027.jpg",
    alt: "Host mother advising young male university student with open Bible and textbooks",
    caption: "Christian Guidance & Home Hospitality",
  },
  {
    src: "/IMG-20260909-WA0029.jpg",
    alt: "Host father and student sharing advice on University of Ibadan campus",
    caption: "Campus Mentorship & Fellowship",
  },
  {
    src: "/IMG-20260909-WA0032.jpg",
    alt: "Warm host family counseling and maternal encouragement",
    caption: "Maternal Care & Moral Support",
  },
  {
    src: "/images/host-dad-daughter-campus.jpg",
    alt: "Inspiring student growth and community connection",
    caption: "University of Ibadan Fellowship",
  },
    {
    src: "/IMG-20260909-WA0033.jpg",
    alt: "Host parent guiding student through academic excellence",
    caption: "Lifelong Mentorship & Friendship",
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-24 px-4 md:px-10 overflow-hidden bg-[var(--bg-main)] text-slate-900 dark:text-[#f4f5f6] transition-colors duration-300"
    >
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-black/[0.02] dark:bg-white/1 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full theme-badge text-[12px] uppercase tracking-[0.04em] font-medium">
            Moments of Fellowship
          </div>
          <h2 className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4 heading-gradient">
            Photo Gallery
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-[#9ea3aa] font-light max-w-2xl mx-auto leading-relaxed">
            Glimpses of fellowship, mentorship, warmth, and lifelong connections
            formed across our Chapel family.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative aspect-4/3 rounded-2xl md:rounded-[28px] overflow-hidden cursor-pointer group bg-black/[0.03] dark:bg-white/5 border border-black/8 dark:border-white/8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <span className="text-white text-sm font-medium tracking-wide">
                  {img.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      <div
        className={`fixed inset-0 z-200 flex items-center justify-center bg-black/80 dark:bg-[#111111]/90 backdrop-blur-xl transition-all duration-300 ${
          selectedImage ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSelectedImage(null)}
      >
        <div
          className={`relative max-w-4xl max-h-[85vh] p-4 flex items-center justify-center transition-transform duration-300 ${
            selectedImage ? "scale-100" : "scale-95"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="absolute top-6 right-6 md:top-2 md:right-2 w-10 h-10 bg-white/20 hover:bg-white/30 border border-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10 cursor-pointer"
            onClick={() => setSelectedImage(null)}
            aria-label="Close modal"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {selectedImage && (
            <img
              src={selectedImage}
              alt="Enlarged gallery view"
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
          )}
        </div>
      </div>
    </section>
  );
}
