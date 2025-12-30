"use client"

import { useEffect, useState } from "react"
import { Bell } from "lucide-react"

export default function Circulars() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById("circulars-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const circulars = [
    {
      title: "Admission Open For Session 2025-26",
      description: "New admissions are open for all classes. Apply now to be part of our community!",
      icon: "primary",
      bgGradient: "from-primary/5 to-accent/5",
    },
  ]

  return (
    <section id="circulars-section" className="py-20 md:py-32 bg-gradient-to-b from-white via-white/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Latest Circulars</h2>
          <div className="h-1 w-16 bg-primary/30 mx-auto rounded-full"></div>
        </div>

        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
        >
          {circulars.map((item, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${item.bgGradient} p-6 hover:shadow-md transition-all duration-300 border border-border/60 cursor-pointer`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br ${
                    item.icon === "primary"
                      ? "from-primary to-primary/70"
                      : item.icon === "secondary"
                        ? "from-secondary to-orange-500"
                        : "from-accent to-cyan-400"
                  } flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}
                >
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/70 line-clamp-2">{item.description}</p>
                </div>
              </div>

              {/* Animated accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
