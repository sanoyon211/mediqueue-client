'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@heroui/react';
import { MdArrowForward, MdArrowBack } from 'react-icons/md';

const slides = [
  {
    id: 1,
    title: 'Find Your Perfect Tutor',
    subtitle:
      'Connect with expert tutors in Mathematics, Physics, Chemistry and more.',
    bg: 'from-blue-600 to-blue-800',
    emoji: '📚',
  },
  {
    id: 2,
    title: 'Learn At Your Own Pace',
    subtitle:
      'Book sessions that fit your schedule. Online and offline options available.',
    bg: 'from-purple-600 to-purple-800',
    emoji: '🎓',
  },
  {
    id: 3,
    title: 'Expert Tutors, Real Results',
    subtitle:
      'Our verified tutors help students achieve their academic goals effectively.',
    bg: 'from-teal-600 to-teal-800',
    emoji: '🏆',
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  const next = () => setCurrent(prev => (prev + 1) % slides.length);

  return (
    <div className="relative overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`transition-all duration-700 ${
            index === current ? 'block' : 'hidden'
          }`}
        >
          <div
            className={`bg-gradient-to-r ${slide.bg} min-h-[500px] flex items-center`}
          >
            <div className="max-w-7xl mx-auto px-4 w-full">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-white max-w-xl">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg text-white/80 mb-8">{slide.subtitle}</p>
                  <Link href="/tutors">
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 font-semibold hover:bg-gray-100"
                      endContent={<MdArrowForward />}
                    >
                      Browse Tutors
                    </Button>
                  </Link>
                </div>
                <div className="text-9xl">{slide.emoji}</div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev/Next Buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
      >
        <MdArrowBack className="text-2xl" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
      >
        <MdArrowForward className="text-2xl" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === current ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
