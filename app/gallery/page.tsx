"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function GalleryPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const galleryImages = [
    {
      id: 1,
      title: "Christmas Celebration",
      category: "Events",
      image: "/event-christmas.jpg",
    },
    {
      id: 2,
      title: "School Assembly",
      category: "Events",
      image: "/event-assembly.jpg",
    },
    {
      id: 3,
      title: "Mehendi Activity",
      category: "Events",
      image: "/event-mehendi.jpg",
    },
    {
      id: 4,
      title: "Art & Craft Activity",
      category: "Events",
      image: "/event-art-activity.jpg",
    },
    {
      id: 5,
      title: "Class Activity",
      category: "Events",
      image: "/event-art-activity.jpg",
    },
    {
      id: 6,
      title: "School Celebration",
      category: "Events",
      image: "/event-christmas.jpg",
    },
    {
      id: 7,
      title: "Campus Gathering",
      category: "Campus",
      image: "/event-assembly.jpg",
    },
    {
      id: 8,
      title: "Student Activity",
      category: "Events",
      image: "/event-mehendi.jpg",
    },
  ]

  return (
    <main className="w-full">
      <Header />
      {isLoaded && (
        <>
          <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="mb-16 animate-fadeIn text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Event <span className="text-primary">Gallery</span>
                </h1>
                <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                  Explore memorable moments from school events, activities, and campus life at Sanskriti Public School.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {galleryImages.map((image, index) => (
                  <div
                    key={image.id}
                    className="group animate-fadeIn relative overflow-hidden rounded-xl cursor-pointer bg-muted"
                    style={{
                      animationDelay: `${index * 75}ms`,
                    }}
                    onClick={() => setSelectedImage(image.image)}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={image.image || "/placeholder.svg"}
                        alt={image.title}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                      <p className="text-sm text-white/80">{image.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {selectedImage && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
              onClick={() => setSelectedImage(null)}
            >
              <div
                className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden animate-slideUp"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-muted transition-colors z-10"
                >
                  ✕
                </button>
                <Image
                  src={selectedImage || "/placeholder.svg"}
                  alt="Gallery preview"
                  width={1200}
                  height={800}
                  className="w-full h-auto"
                />
              </div>
            </div>
          )}

          <Footer />
        </>
      )}
    </main>
  )
}
