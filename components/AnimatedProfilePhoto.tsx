"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import fotoFahri1 from "@/assets/Foto Fahri 1.png"
import fotoFahri2 from "@/assets/Foto Fahri 2.png"

const profilePhotos = [fotoFahri1, fotoFahri2]

interface AnimatedProfilePhotoProps {
  className?: string
  sizes: string
  priority?: boolean
}

export default function AnimatedProfilePhoto({ className = "", sizes, priority = false }: AnimatedProfilePhotoProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhotoIndex((currentIndex) => (currentIndex + 1) % profilePhotos.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return profilePhotos.map((photo, photoIndex) => (
    <Image
      key={photo.src}
      src={photo}
      alt={photoIndex === activePhotoIndex ? "Muhammad Fahri" : ""}
      aria-hidden={photoIndex !== activePhotoIndex}
      fill
      sizes={sizes}
      className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 motion-reduce:transition-none ${className} ${photoIndex === activePhotoIndex ? "opacity-100" : "opacity-0"}`}
      priority={priority && photoIndex === 0}
    />
  ))
}
