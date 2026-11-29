import React, { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import faviconImg from "@/Img/logo/Favicon.webp"

const LETTERS = ["V", "a", "y", "a", "l", "C", "o", "d", "e"]

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof window === "undefined") return

    let cancelled = false
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const finish = () => {
      document.body.style.overflow = prevOverflow
      setDone(true)
    }

    // Hard safety net so the splash can never trap the page
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        cancelled = true
        finish()
      }
    }, 4200)

    const lockup = el.querySelector<HTMLElement>("[data-lockup]")
    const mark = el.querySelector<HTMLElement>("[data-mark]")
    const markImg = mark?.querySelector<HTMLElement>("img")
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"))

    if (!lockup || !mark || !markImg) {
      window.clearTimeout(safetyTimer)
      finish()
      return
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const run = async () => {
      try {
        await Promise.race([
          document.fonts?.ready ?? Promise.resolve(),
          new Promise((r) => window.setTimeout(r, 900)),
        ])
      } catch {
        // ignore font wait errors
      }
      if (cancelled) return

      const vw = window.innerWidth
      const vh = window.innerHeight
      const scaleFactor = Math.min(4.2, (0.72 * vw) / Math.max(1, lockup.offsetWidth))

      markImg.style.width = `${28 * scaleFactor}px`
      markImg.style.height = `${28 * scaleFactor}px`
      lockup.style.gap = `${10 * scaleFactor}px`
      letters.forEach((l) => {
        l.style.fontSize = `${21 * scaleFactor}px`
        l.style.letterSpacing = `${-0.8 * scaleFactor}px`
        l.style.lineHeight = `${22 * scaleFactor}px`
      })

      const lw = lockup.offsetWidth
      const lh = lockup.offsetHeight
      const centerX = Math.round((vw - lw) / 2)
      const centerY = Math.round((vh - lh) / 2)
      const markCenterOffset = Math.round((lw - mark.offsetWidth) / 2)

      gsap.set(lockup, { x: centerX, y: centerY, opacity: 1, transformOrigin: "0 0" })

      if (reduced) {
        gsap.set(mark, { x: 0, opacity: 1, scale: 1 })
        gsap.set(letters, { x: 0, opacity: 1 })
        await new Promise((r) => window.setTimeout(r, 700))
        if (cancelled) return
        await gsap.to(el, { opacity: 0, duration: 0.35, ease: "power2.out" })
        if (!cancelled) finish()
        return
      }

      // 1. Pop in the VayalCode mark centered
      await gsap.fromTo(
        mark,
        { x: markCenterOffset, opacity: 0, scale: 0 },
        { x: markCenterOffset, opacity: 1, scale: 1, duration: 0.72, ease: "back.out(1.7)" },
      )
      if (cancelled) return

      await new Promise((r) => window.setTimeout(r, 160))
      if (cancelled) return

      // 2. Slide mark left and reveal "VayalCode" letters staggered
      const slideMark = gsap.to(mark, {
        x: 0,
        duration: 0.78,
        ease: "power3.inOut",
      })
      const revealLetters = gsap.fromTo(
        letters,
        { x: Math.round(-52 * scaleFactor), opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.56,
          ease: "power3.out",
          stagger: 0.045,
          delay: 0.12,
        },
      )

      await Promise.all([slideMark, revealLetters])
      if (cancelled) return

      await new Promise((r) => window.setTimeout(r, 380))
      if (cancelled) return

      // 3. Fly & scale lockup directly into the navbar brand logo
      const navBrand = document.querySelector(".ovs-brand")
      if (navBrand) {
        const rect = navBrand.getBoundingClientRect()
        const targetScale = rect.width / Math.max(1, lw)
        await gsap.to(lockup, {
          x: rect.left,
          y: rect.top + (rect.height - lh * targetScale) / 2,
          scale: targetScale,
          duration: 0.82,
          ease: "power4.inOut",
        })
        if (cancelled) return
        await gsap.to(el, { opacity: 0, duration: 0.28, ease: "power2.out" })
      } else {
        await Promise.all([
          gsap.to(lockup, { scale: 0.94, opacity: 0, duration: 0.42, ease: "power2.in" }),
          gsap.to(el, { opacity: 0, duration: 0.42, ease: "power2.out" }),
        ])
      }

      if (!cancelled) finish()
    }

    const skip = async () => {
      if (cancelled) return
      cancelled = true
      window.clearTimeout(safetyTimer)
      gsap.killTweensOf([el, lockup, mark, ...letters])
      await gsap.to(el, { opacity: 0, duration: 0.24, ease: "power2.out" })
      finish()
    }

    el.addEventListener("click", skip)
    run().catch(() => {
      if (!cancelled) finish()
    })

    return () => {
      cancelled = true
      window.clearTimeout(safetyTimer)
      el.removeEventListener("click", skip)
      gsap.killTweensOf([el, lockup, mark, ...letters])
      document.body.style.overflow = prevOverflow
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={rootRef}
      id="vc-splash"
      className="vc-splash"
      aria-hidden="true"
      title="Click anywhere to skip"
    >
      <div data-lockup className="vc-splash-lockup" style={{ opacity: 0, transformOrigin: "0 0" }}>
        <span data-mark className="vc-splash-mark" style={{ opacity: 0 }}>
          <img src={faviconImg} alt="" className="vc-splash-mark-img" />
        </span>
        <span className="vc-splash-word">
          {LETTERS.map((ch, idx) => (
            <span
              key={idx}
              data-letter
              className={`vc-splash-letter${idx >= 5 ? " is-accent" : ""}`}
              style={{ opacity: 0 }}
            >
              {ch}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}
