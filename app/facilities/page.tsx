"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { BookOpen, Users, Zap, Award, Building2, CheckCircle } from "lucide-react"

export default function FacilitiesPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const facilities = [
    {
      icon: Building2,
      title: "School in 5.25 Acres of land with lush green environment",
    },
    {
      icon: Users,
      title: "Experienced, qualified & dedicated staff",
    },
    {
      icon: Zap,
      title: "CCTV cameras in all classrooms for surveillance of the students",
    },
    {
      icon: BookOpen,
      title: "A school of learners",
    },
    {
      icon: Award,
      title: "A great place to be and to learn",
    },
    {
      icon: Building2,
      title: "Well equipped labs",
    },
    {
      icon: Award,
      title: "Strive for excellence in Academic, Sports and skills",
    },
    {
      icon: Zap,
      title: "Provide the best infrastructure and technology in emerging fields of study and knowledge",
    },
    {
      icon: CheckCircle,
      title: "Affordable fee",
    },
  ]

  return (
    <main className="w-full">
      <Header />
      {isLoaded && (
        <>
          <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="mb-16 animate-fadeIn">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Facilities <span className="text-primary">Offered</span>
                </h1>
                <p className="text-lg text-foreground/70">
                  Sanskriti Public School is equipped with world-class facilities to provide an exceptional learning
                  experience for our students.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {facilities.map((facility, index) => {
                  const Icon = facility.icon
                  return (
                    <div
                      key={index}
                      className="group animate-fadeIn bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-border/20 hover:border-primary/40"
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground leading-relaxed">{facility.title}</h3>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div
                  className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-8 text-white shadow-lg animate-fadeIn"
                  style={{ animationDelay: "900ms" }}
                >
                  <h3 className="text-3xl font-bold mb-2">22</h3>
                  <p className="text-white/90">Classrooms (1087 sq mtr)</p>
                </div>

                <div
                  className="bg-gradient-to-br from-secondary to-secondary/80 rounded-xl p-8 text-white shadow-lg animate-fadeIn"
                  style={{ animationDelay: "1000ms" }}
                >
                  <h3 className="text-3xl font-bold mb-2">5</h3>
                  <p className="text-white/90">Laboratories including Computer Labs (276 sq mtr)</p>
                </div>

                <div
                  className="bg-gradient-to-br from-accent to-accent/80 rounded-xl p-8 text-white shadow-lg animate-fadeIn"
                  style={{ animationDelay: "1100ms" }}
                >
                  <h3 className="text-3xl font-bold mb-2">Yes</h3>
                  <p className="text-white/90">High-Speed Internet Facility</p>
                </div>
              </div>

              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div
                  className="text-center p-6 bg-white rounded-xl shadow-md border border-border/20 animate-fadeIn"
                  style={{ animationDelay: "1200ms" }}
                >
                  <h3 className="text-4xl font-bold text-primary mb-2">12</h3>
                  <p className="text-foreground/70">Girls Toilets</p>
                </div>

                <div
                  className="text-center p-6 bg-white rounded-xl shadow-md border border-border/20 animate-fadeIn"
                  style={{ animationDelay: "1300ms" }}
                >
                  <h3 className="text-4xl font-bold text-primary mb-2">15</h3>
                  <p className="text-foreground/70">Boys Toilets</p>
                </div>

                <div
                  className="text-center p-6 bg-white rounded-xl shadow-md border border-border/20 animate-fadeIn"
                  style={{ animationDelay: "1400ms" }}
                >
                  <h3 className="text-4xl font-bold text-primary mb-2">8</h3>
                  <p className="text-foreground/70">Staff Toilets</p>
                </div>
              </div>

              <div
                className="mt-20 p-8 bg-primary/10 rounded-xl border border-primary/20 animate-fadeIn"
                style={{ animationDelay: "1500ms" }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">School Infrastructure</h2>
                <p className="text-lg text-foreground/80 mb-4">
                  <strong>Total Campus Area:</strong> 12,473 sq meters
                </p>
                <p className="text-foreground/70">
                  Our sprawling campus provides ample space for academic learning, sports activities, and recreational
                  pursuits in a safe and nurturing environment.
                </p>
              </div>
            </div>
          </div>
          <Footer />
        </>
      )}
    </main>
  )
}
