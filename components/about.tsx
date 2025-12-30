"use client"

import { useEffect, useState } from "react"
import { Award, Users, BookOpen, Zap } from "lucide-react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById("about-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: Award, label: "Confidence Building", color: "from-primary" },
    { icon: Users, label: "Fluency", color: "from-secondary" },
    { icon: BookOpen, label: "Leadership", color: "from-accent" },
    { icon: Zap, label: "Physical Development", color: "from-primary" },
  ]

  return (
    <section id="about-section" className="py-20 md:py-32 bg-gradient-to-b from-white via-white/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-24">
          <div className={`transition-all duration-700 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-4 tracking-tight">About Us</h2>
            <div className="h-1 w-16 bg-primary/30 mx-auto mb-12 rounded-full"></div>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="text-lg md:text-xl text-foreground/80 italic mb-8 leading-relaxed font-light">
                  "Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, Knowledge makes
                  you great."
                </p>
                <p className="text-foreground/70 mb-8 leading-relaxed">
                  The Sanskriti Public School is devoted towards character building and all-round personality
                  development covering area of -
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {features.map((item, i) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={i}
                        className={`bg-gradient-to-br ${item.color} to-transparent/5 p-4 rounded-xl hover:shadow-md transition-all duration-300 border border-white/30 group cursor-pointer`}
                      >
                        <Icon className="w-6 h-6 text-white/80 mb-2 group-hover:scale-110 transition-transform" />
                        <p className="font-semibold text-white text-sm">{item.label}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-2xl"></div>
                <img
                  src="/about.jpeg"
                  alt="School Campus"
                  className="relative rounded-2xl shadow-lg object-cover w-full h-96 group-hover:shadow-xl transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`transition-all duration-700 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
          style={{ transitionDelay: "150ms" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-4 tracking-tight">Why Choose Us</h2>
          <div className="h-1 w-16 bg-primary/30 mx-auto mb-12 rounded-full"></div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative group order-2 md:order-1">
              <div className="absolute -inset-4 bg-secondary/5 rounded-2xl"></div>
              <img
                src="/school-students-classroom-learning.jpg"
                alt="Why Choose Us"
                className="relative rounded-2xl shadow-lg object-cover w-full h-96 group-hover:shadow-xl transition-all duration-300"
              />
            </div>

            <div className="order-1 md:order-2">
              <p className="text-base md:text-lg text-foreground/75 mb-6 leading-relaxed">
                The school comes with an uncompromising commitment. It aims to achieve specific, measurable, observable
                and quantifiable results among all aspirants/students. Because the School has a vision to provide value
                based education to young minds and provide a dynamic learning environment.
              </p>
              <p className="text-base md:text-lg text-foreground/75 mb-8 leading-relaxed">
                Our committed faculty has come from accomplished backgrounds with vast experience. We strive for
                excellence through active learning and education, creating an environment where every student can
                thrive.
              </p>
              <div className="space-y-4">
                {[
                  "Excellence through Active Learning",
                  "Experienced & Dedicated Faculty",
                  "Holistic Student Development",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/30 transition-colors">
                      <span className="text-sm font-bold text-secondary">✓</span>
                    </div>
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
