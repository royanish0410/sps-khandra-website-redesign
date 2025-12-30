"use client"

import { useState, useEffect } from "react"
import { TextAnimate } from "@/components/ui/text-animate"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    { id: 1, title: "Slide 1", image: "/event-christmas.jpg" },
    { id: 2, title: "Slide 2", image: "/hero-1.png" },
    { id: 3, title: "Slide 3", image: "/hero-2.png" },
    { id: 4, title: "Slide 4", image: "/about.jpeg" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section
      id="home"
      className="
        relative w-full overflow-hidden bg-muted
        h-[220px] sm:h-[300px]
        md:h-[650px]
      "
    >
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />
          </div>
        ))}
      </div>

      {/* Hero Text */}
      <div className="absolute inset-0 flex items-center justify-center text-center px-4 z-10">
  <div className="space-y-2 sm:space-y-3 md:space-y-4">
    
    {/* Animated School Name */}
    <TextAnimate
      key={`title-${currentSlide}`}
      animation="blurIn"
      as="h1"
      className="
        whitespace-pre-line
        text-3xl sm:text-4xl md:text-7xl
        font-extrabold
        text-white
        drop-shadow-2xl
        tracking-tight
        leading-[1.15] sm:leading-[1.2] md:leading-[1.25]
      "
    >
      {"SANSKRITI \n PUBLIC \n SCHOOL"}
    </TextAnimate>

    {/* Animated Location */}
    <TextAnimate
      key={`location-${currentSlide}`}
      animation="blurIn"
      as="p"
      className="
        text-sm sm:text-base md:text-2xl
        font-medium
        text-white
        drop-shadow-lg
        tracking-wide
      "
    >
      {"Khandra, Panipat"}
    </TextAnimate>

  </div>
</div>

    </section>
  )
}
