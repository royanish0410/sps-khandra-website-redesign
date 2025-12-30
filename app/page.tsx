"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import WhyChooseUs from "@/components/why-choose-us"
import Leadership from "@/components/leadership"
import Circulars from "@/components/circulars"
import Gallery from "@/components/gallery"
import Footer from "@/components/footer"

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="w-full">
      <Header />
      {isLoaded && (
        <>
          <Hero />
          <About />
          <WhyChooseUs />
          <Leadership />
          <Circulars />
          <Gallery />
          <Footer />
        </>
      )}
    </main>
  )
}
