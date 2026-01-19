"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const workshopImages = [
  {
    id: 1,
    url: "/10.jpeg",
    alt: "Workshop Session 1",
    caption: "Opening Remarks"
  },
  {
    id: 2,
    url: "/2.jpeg",
    alt: "Workshop Session 2",
    caption: "Tax Planning Discussion"
  },
  {
    id: 3,
    url: "/3.jpeg",
    alt: "Workshop Session 3",
    caption: "Networking Break"
  },
  {
    id: 4,
    url: "/6.jpeg",
    alt: "Workshop Session 4",
    caption: "Lunch Break"
  },
  {
    id: 5,
    url: "/7.jpeg",
    alt: "Workshop Session 5",
    caption: "Interactive Session"
  },
  {
    id: 6,
    url: "/8.jpeg",
    alt: "Workshop Session 6",
    caption: "Group Discussion"
  },
  {
    id: 7,
    url: "/10.jpeg",
    alt: "Workshop Session 7",
    caption: "Presentations"
  },
  {
    id: 8,
    url: "/11.jpeg",
    alt: "Workshop Session 8",
    caption: "Team   Photo"
  },
  {
    id: 9,
    url: "/12.jpeg",
    alt: "Workshop Session 9",
    caption: "Coffee Break"
  },
  {
    id: 10,
    url: "/14.jpeg",
    alt: "Workshop Session 10",
    caption: "Closing Remarks"
  }
]

export function WorkshopSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % workshopImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + workshopImages.length) % workshopImages.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-white mb-8 drop-shadow-lg">
        October 2025 Workshop Highlights
      </h2>
      
      <div className="relative">
        <Card className="relative overflow-hidden backdrop-blur-lg bg-slate-900/30 border-white/30 shadow-2xl">
          <div className="relative h-64 md:h-96">
            {/* Main Image */}
            <div className="relative w-full h-full">
              <img
                src={workshopImages[currentIndex].url}
                alt={workshopImages[currentIndex].alt}
                className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
              />
              
              {/* Fade overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="text-lg font-semibold drop-shadow-lg">
                  {workshopImages[currentIndex].caption}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-300"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-300"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </Card>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {workshopImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-purple-400 w-8"
                  : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
