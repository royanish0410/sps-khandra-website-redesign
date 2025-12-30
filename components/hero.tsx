"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const slides = [
    { id: 1, title: "Slide 1", image: "/school-student-learning-classroom.jpg" },
    { id: 2, title: "Slide 2", image: "/school-kids-playing-sports-activity.jpg" },
    { id: 3, title: "Slide 3", image: "/school-building-architecture.jpg" },
    { id: 4, title: "Slide 4", image: "/student-group-photo-graduation.jpg" },
  ]

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isAutoPlay, slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  return (
    <section id="home" className="relative w-full h-[500px] md:h-[650px] overflow-hidden bg-muted">
      {/* Slides with improved transitions */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1200 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/40"></div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/15 hover:bg-white/30 backdrop-blur-sm p-3 rounded-lg transition-all duration-300 group border border-white/20 hover:border-white/40"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/15 hover:bg-white/30 backdrop-blur-sm p-3 rounded-lg transition-all duration-300 group border border-white/20 hover:border-white/40"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index)
              setIsAutoPlay(false)
            }}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-10 h-2.5 shadow-lg" : "bg-white/40 w-2.5 h-2.5 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        <div className="animate-fadeInUp space-y-4">
          <h2 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl leading-tight tracking-tight">
            SANSKRITI
            <br />
            PUBLIC SCHOOL
          </h2>
          <p className="text-lg md:text-2xl text-white/95 drop-shadow-lg font-light">Khandra, Panipat</p>
        </div>
      </div>
    </section>
  )
}
