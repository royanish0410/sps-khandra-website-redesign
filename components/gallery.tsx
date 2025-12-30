"use client"

import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById("gallery-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const images = [
    {
      id: 1,
      src: "/event-assembly.jpg",
      alt: "School assembly event",
    },
    {
      id: 2,
      src: "/event-art-activity.jpg",
      alt: "Students art activity",
    },
    {
      id: 3,
      src: "/event-mehendi.jpg",
      alt: "Mehendi celebration event",
    },
    {
      id: 4,
      src: "/event-christmas.jpg",
      alt: "Christmas celebration event",
    },
  ]

  return (
    <section id="gallery-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">
            Memorable Moments
          </h2>
          <div className="h-1 w-16 bg-primary/30 mx-auto rounded-full"></div>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${
            isVisible ? "animate-fadeInUp" : "opacity-0"
          }`}
        >
          {images.map((image, i) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 aspect-square cursor-pointer"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Eye className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
