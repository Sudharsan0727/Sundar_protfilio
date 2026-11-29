import React, { Suspense, useEffect, useState } from "react"
import OverstoryStudioLanding from "@/components/ui/overstory-studio-landing"
import { CustomCursor } from "@/components/ui/custom-cursor"
import { Preloader } from "@/components/ui/preloader"
import "./App.css"

const AllProjectsPage = React.lazy(() =>
  import("@/components/landing/pages/AllProjectsPage").then((m) => ({
    default: m.AllProjectsPage,
  })),
)

function getInitialPath() {
  if (typeof window === "undefined") return "/"
  return window.location.pathname === "/projects" ? "/projects" : "/"
}

export default function App() {
  const [season, setSeason] = useState<"summer" | "autumn" | "blossom">("summer")
  const [path, setPath] = useState<string>(getInitialPath)
  const [waOpen, setWaOpen] = useState(false)
  const waWrapRef = React.useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!waOpen) return
    const onDocClick = (e: MouseEvent) => {
      if (waWrapRef.current && !waWrapRef.current.contains(e.target as Node)) {
        setWaOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWaOpen(false)
    }
    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [waOpen])

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname === "/projects" ? "/projects" : "/")
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  const navigate = (to: "/" | "/projects", scrollToId?: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, "", to)
    }
    setPath(to)
    if (scrollToId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToId)
        if (el) {
          el.scrollIntoView({ behavior: "smooth" })
          const firstInput = el.querySelector("input, button") as HTMLElement | null
          window.setTimeout(() => firstInput?.focus({ preventScroll: true }), 450)
        }
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    }
  }

  return (
    <div className="app-root">
      <Preloader />
      <CustomCursor />
      {/* Floating WhatsApp button + 2-number selector (right side center) */}
      <div className="whatsapp-wrap" ref={waWrapRef}>
        {waOpen ? (
          <div className="whatsapp-menu" role="dialog" aria-label="Choose a WhatsApp number">
            <div className="whatsapp-menu-head">
              <span>Chat on WhatsApp</span>
              <button
                type="button"
                className="whatsapp-menu-close"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp options"
              >
                ×
              </button>
            </div>
            <a
              href="https://wa.me/916374463248?text=Hi%20VayalCode%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-menu-item"
              onClick={() => setWaOpen(false)}
            >
              <span className="whatsapp-menu-dot" aria-hidden="true" />
              <span className="whatsapp-menu-num">+91 63744 63248</span>
              <span className="whatsapp-menu-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href="https://wa.me/919345841519?text=Hi%20VayalCode%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-menu-item"
              onClick={() => setWaOpen(false)}
            >
              <span className="whatsapp-menu-dot" aria-hidden="true" />
              <span className="whatsapp-menu-num">+91 93458 41519</span>
              <span className="whatsapp-menu-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        ) : null}

        <button
          type="button"
          className="whatsapp-float"
          onClick={() => setWaOpen((v) => !v)}
          aria-expanded={waOpen}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M16.004 2.667C8.65 2.667 2.667 8.65 2.667 16c0 2.348.613 4.637 1.777 6.654L2.56 29.44l6.948-1.822A13.27 13.27 0 0 0 16.004 29.333C23.356 29.333 29.333 23.35 29.333 16S23.356 2.667 16.004 2.667zm7.775 18.87c-.324.912-1.883 1.743-2.614 1.849-.668.099-1.515.14-2.444-.154-.564-.179-1.287-.417-2.212-.816-3.893-1.681-6.434-5.603-6.628-5.862-.194-.259-1.584-2.106-1.584-4.018 0-1.912.999-2.852 1.353-3.241.354-.388.774-.486 1.032-.486.258 0 .516.003.742.014.238.012.557-.091.871.664.324.778 1.097 2.68 1.194 2.874.097.194.161.421.032.68-.129.259-.194.421-.387.648-.194.227-.407.507-.581.68-.194.194-.396.404-.17.793.226.388 1.005 1.658 2.159 2.687 1.483 1.323 2.734 1.733 3.122 1.927.387.194.613.162.839-.097.226-.259.968-1.131 1.226-1.52.258-.388.516-.324.871-.194.355.13 2.258 1.065 2.645 1.259.387.194.645.291.742.453.097.162.097.939-.227 1.851z" />
          </svg>
        </button>
      </div>

      {/* Floating WhatsApp button + 2-number selector (right side center) */}
      <div className="whatsapp-wrap" ref={waWrapRef}>
        {waOpen ? (
          <div className="whatsapp-menu" role="dialog" aria-label="Choose a WhatsApp number">
            <div className="whatsapp-menu-head">
              <span>Chat on WhatsApp</span>
              <button
                type="button"
                className="whatsapp-menu-close"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp options"
              >
                ×
              </button>
            </div>
             <a
              href="https://wa.me/919345841519?text=Hi%20VayalCode%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-menu-item"
              onClick={() => setWaOpen(false)}
            >
              <span className="whatsapp-menu-dot" aria-hidden="true" />
              <span className="whatsapp-menu-num">+91 93458 41519</span>
              <span className="whatsapp-menu-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href="https://wa.me/916374463248?text=Hi%20VayalCode%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-menu-item"
              onClick={() => setWaOpen(false)}
            >
              <span className="whatsapp-menu-dot" aria-hidden="true" />
              <span className="whatsapp-menu-num">+91 63744 63248</span>
              <span className="whatsapp-menu-arrow" aria-hidden="true">↗</span>
            </a>

          </div>
        ) : null}

        <button
          type="button"
          className="whatsapp-float"
          onClick={() => setWaOpen((v) => !v)}
          aria-expanded={waOpen}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M16.004 2.667C8.65 2.667 2.667 8.65 2.667 16c0 2.348.613 4.637 1.777 6.654L2.56 29.44l6.948-1.822A13.27 13.27 0 0 0 16.004 29.333C23.356 29.333 29.333 23.35 29.333 16S23.356 2.667 16.004 2.667zm7.775 18.87c-.324.912-1.883 1.743-2.614 1.849-.668.099-1.515.14-2.444-.154-.564-.179-1.287-.417-2.212-.816-3.893-1.681-6.434-5.603-6.628-5.862-.194-.259-1.584-2.106-1.584-4.018 0-1.912.999-2.852 1.353-3.241.354-.388.774-.486 1.032-.486.258 0 .516.003.742.014.238.012.557-.091.871.664.324.778 1.097 2.68 1.194 2.874.097.194.161.421.032.68-.129.259-.194.421-.387.648-.194.227-.407.507-.581.68-.194.194-.396.404-.17.793.226.388 1.005 1.658 2.159 2.687 1.483 1.323 2.734 1.733 3.122 1.927.387.194.613.162.839-.097.226-.259.968-1.131 1.226-1.52.258-.388.516-.324.871-.194.355.13 2.258 1.065 2.645 1.259.387.194.645.291.742.453.097.162.097.939-.227 1.851z" />
          </svg>
        </button>
      </div>

      {/* Floating demo switcher */}
      <div className="season-switcher">
        <button
          onClick={() => setSeason("summer")}
          className={`season-btn ${season === "summer" ? "active" : ""}`}
        >
          🌿 Summer
        </button>
        <button
          onClick={() => setSeason("autumn")}
          className={`season-btn ${season === "autumn" ? "active" : ""}`}
        >
          🍂 Autumn
        </button>
        <button
          onClick={() => setSeason("blossom")}
          className={`season-btn ${season === "blossom" ? "active" : ""}`}
        >
          🌸 Blossom
        </button>
      </div>

      {path === "/projects" ? (
        <Suspense fallback={<div style={{ minHeight: "100vh", background: "#080d0a" }} />}>
          <AllProjectsPage
            brand="VayalCode"
            season={season}
            onBackHome={() => navigate("/")}
            onBookCall={() => navigate("/", "contact")}
          />
        </Suspense>
      ) : (
        <OverstoryStudioLanding
          brand="VayalCode"
          email="hello@vayalcode.com"
          season={season}
          seed={season === "autumn" ? 23 : 7}
          status={season === "autumn" ? "Now accepting new client projects for this quarter" : null}
          onAllProjects={() => navigate("/projects")}
          onBook={() => {
            const contactEl = document.getElementById("contact")
            if (contactEl) {
              contactEl.scrollIntoView({ behavior: "smooth" })
              const firstInput = contactEl.querySelector("input, button") as HTMLElement | null
              window.setTimeout(() => firstInput?.focus({ preventScroll: true }), 450)
            }
          }}
          onSubscribe={async () => {
            return true
          }}
        />
      )}
    </div>
  )
}
