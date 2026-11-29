import * as React from "react"
import { LifeBuoy, MessageSquare, Target, TrendingUp, Zap } from "lucide-react"
import { Arrow, Magnet } from "../ui-primitives"

interface WhyVayalCodeSectionProps {
  onContactClick?: (e: React.MouseEvent) => void
}

const WHY_PILLARS = [
  {
    title: "Built Around Your Business",
    desc: "Every website is designed around your business goals, audience and unique needs, not just a template.",
    Icon: Target,
  },
  {
    title: "Designed to Convert",
    desc: "Clean designs, clear messaging and intuitive user experiences help visitors take the next step.",
    Icon: TrendingUp,
  },
  {
    title: "Performance That Matters",
    desc: "Fast-loading, mobile-friendly and SEO-ready websites built with performance and usability in mind.",
    Icon: Zap,
  },
  {
    title: "Direct & Transparent Communication",
    desc: "Work directly with me throughout your project. No confusion, no unnecessary complexity, just clear communication.",
    Icon: MessageSquare,
  },
  {
    title: "Support Beyond Launch",
    desc: "I care about how your website performs even after it goes live, and I'm here to help you move forward.",
    Icon: LifeBuoy,
  },
]

export function WhyVayalCodeSection({ onContactClick }: WhyVayalCodeSectionProps) {
  return (
    <section
      id="why-vayalcode"
      className="ovs-why"
      data-sec="why-vayalcode"
      aria-labelledby="ovs-why-heading"
    >
      <div className="ovs-wrap ovs-why-wrap">
        <div className="ovs-why-grid">
          <div className="ovs-why-intro">
            <p className="ovs-kicker" data-rv>
              <span className="ovs-kicker-dot" aria-hidden="true" />
              <span className="ovs-kicker-n">08</span>
              <span className="ovs-kicker-sep" aria-hidden="true">/</span>
              <span className="ovs-kicker-txt">Why Choose Us</span>
            </p>

            <h2 id="ovs-why-heading" className="ovs-h2 ovs-why-h2">
              Why <span className="ovs-why-accent">VayalCode</span>?
            </h2>

            <p className="ovs-why-lead">
              Your business deserves more than just a website. It deserves a digital presence that
              builds trust, attracts the right audience and turns visitors into customers.
            </p>

            <p className="ovs-why-sub">
              At VayalCode, I combine thoughtful design, modern development and a business-first
              approach to create websites that work for your goals.
            </p>

            <div className="ovs-why-cta-box">
              <p className="ovs-why-cta-text">
                Let&apos;s turn your business vision into a website that works for you.
              </p>
              <Magnet
                className="ovs-btn ovs-btn-lime cursor-pointer"
                href="#contact"
                onClick={onContactClick}
              >
                <span>Start Your Project</span>
                <Arrow />
              </Magnet>
            </div>
          </div>

          <div className="ovs-why-cards">
            {WHY_PILLARS.map(({ title, desc, Icon }, idx) => (
              <article
                key={title}
                className={`ovs-why-card${idx === WHY_PILLARS.length - 1 ? " ovs-why-card-wide" : ""}`}
              >
                <div className="ovs-why-card-top">
                  <span className="ovs-why-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span className="ovs-why-num">0{idx + 1}</span>
                </div>
                <div className="ovs-why-card-body">
                  <h3 className="ovs-why-card-title">{title}</h3>
                  <p className="ovs-why-card-desc">{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
