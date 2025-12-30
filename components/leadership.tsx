"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Quote } from "lucide-react"

export default function Leadership() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById("leadership-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="leadership-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-primary mb-4 tracking-tight">
            Our Views
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Chairperson Message */}
          <div
            className={`group transition-all duration-700 ${
              isVisible ? "animate-slideInLeft" : "opacity-0"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-primary/30">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                <Image
                  src="/chairman.jpeg"
                  alt="Chairperson Mr. Karamveer Chopra"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 500px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-1">CHAIRPERSON</h3>
                    <p className="text-sm font-semibold text-secondary">MESSAGE</p>
                  </div>
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                <p className="text-lg italic text-primary/80 mb-6 font-light">
                  "Somewhere, something incredible is waiting to be know." -Carl Sagan
                </p>

                <div className="space-y-4 text-foreground/70 leading-relaxed">
                  <p>
                    I came across this amazing quote quite suddenly when I was looking for some information in the
                    internet and realized how relevant it is for all of us: children, parents and teachers. There is
                    never any point in the life of a person when he can sit back and say. "There is nothing more to
                    learn, I can relax with the comforting thought that the universe around me is an open book. I know
                    it all."Education is not just about the subjects that are learnt and taught in school.
                  </p>
                  <p>
                    Becoming educated is not restricted to being in school and then in college, gathering certificates
                    and feeling proud for oneself. It is a lifelong exercise that can be unbelievably exciting if only
                    we wish to jump onto the train of experience and take a trip to every conceivable place on the
                    earth.
                  </p>
                  <p>
                    First, we all have to on the same page: children, teachers and parents have to understand that
                    education is not restricted to lessons taught in the classroom from text books.
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="font-bold text-primary">Mr. Karamveer Chopra</p>
                  <p className="text-sm text-muted-foreground">Chairperson</p>
                </div>
              </div>
            </div>
          </div>

          {/* Principal Message */}
          <div
            className={`group transition-all duration-700 ${
              isVisible ? "animate-slideInRight" : "opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-secondary/30">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-secondary/10 to-secondary/5">
                <Image
                  src="/principal.jpeg"
                  alt="Principal Jyoti Gehlawat"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 500px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-1">PRINCIPAL</h3>
                    <p className="text-sm font-semibold text-secondary">MESSAGE</p>
                  </div>
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                <p className="text-lg italic text-primary/80 mb-6 font-light">
                  "Children must be taught how to think, not what to think" - (Margaret Mead)
                </p>

                <div className="space-y-4 text-foreground/70 leading-relaxed">
                  <p>
                    We Believe in the perfection that exits in each individual and that can be manifested through the
                    right guidance on the part of the school.There is a spark of genius in every student which needs a
                    teacher to kindle it. We as facilitators try to imbibe in our students the value of courage, honesty,
                    curiosity along with a spirit to work hard and be an achiever which will help make the world deem even
                    better place to live in.
                  </p>
                  <p>
                    SANSKRITI PUBLIC SCHOOL aims at: Mastery in communication skills, clarity and independence in
                    thoughts,an appreciation of scientific economic, mental health and hygiene with ethical and cultural
                    values. We specially seek co-operation of community and parents in this Humans of tomorrow project towards
                    a better society. Constructive suggestions from our respected parents and well-wishers will elevate us on the
                    ladder of success.
                  </p>
                  <p className="font-semibold text-primary">
                    Let us work together towards a better and happy world!!
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="font-bold text-primary">Jyoti Gehlawat</p>
                  <p className="text-sm text-muted-foreground">Principal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
