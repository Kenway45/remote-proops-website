"use client"

import type React from "react"

import { useEffect } from "react"

export function useScrollAnimation() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        }
      })
    }, observerOptions)

    const elements = document.querySelectorAll(".scroll-fade-in, .scroll-scale-in")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

export function ScrollAnimatedSection({
  children,
  className = "",
  animation = "fade",
}: {
  children: React.ReactNode
  className?: string
  animation?: "fade" | "scale"
}) {
  const animationClass = animation === "fade" ? "scroll-fade-in" : "scroll-scale-in"

  return <div className={`${animationClass} ${className}`}>{children}</div>
}
