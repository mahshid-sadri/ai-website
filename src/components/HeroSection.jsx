"use client";
import {
  FiCpu,
  FiZap,
  FiCloud,
  FiDatabase,
  FiActivity,
  FiBox,
  FiCode,
  FiMonitor,
  FiShield,
  FiTrendingUp,
  FiSettings,
  FiSmartphone,
  FiGlobe,
  FiServer,
  FiLayers,
  FiGitBranch,
} from "react-icons/fi";

const ICONS = [
  FiCpu,
  FiZap,
  FiCloud,
  FiDatabase,
  FiActivity,
  FiBox,
  FiCode,
  FiMonitor,
  FiShield,
  FiTrendingUp,
  FiSettings,
  FiSmartphone,
  FiGlobe,
  FiServer,
  FiLayers,
  FiGitBranch,
];
const SCROLL_DURATION_S = 60; // controls marquee speed (slower and smoother)

export default function HeroSection() {
  return (
    <section className="antialiased" style={{ WebkitFontSmoothing: "antialiased", textRendering: "optimizeLegibility" }}>
      {/* Background: Aurora mesh (creative, eye‑catching) */}
      <div className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* Base soft gradient */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#eef2ff_0%,#e0f2fe_30%,#ffffff_75%)]" />

          {/* Aurora swirl (conic) */}
          <div
            className="absolute -top-1/3 left-1/2 h-[120vh] w-[140vw] -translate-x-1/2 opacity-70 blur-3xl saturate-150"
            style={{
              background:
                "conic-gradient(from 210deg at 50% 35%, rgba(56,189,248,0.25), rgba(99,102,241,0.25), rgba(236,72,153,0.22), rgba(56,189,248,0.25))",
            }}
          />

          {/* Radial color blobs */}
          <div className="absolute -left-24 top-32 h-[28rem] w-[28rem] rounded-full blur-[90px] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.35),transparent_60%)]" />
          <div className="absolute right-[-6rem] top-10 h-[26rem] w-[26rem] rounded-full blur-[90px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.28),transparent_60%)]" />
          <div className="absolute left-1/3 -bottom-24 h-[24rem] w-[24rem] rounded-full blur-[90px] bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.22),transparent_60%)]" />

          {/* Subtle grid + vignette */}
          <div
            className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(2,6,23,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(2,6,23,0.05)_1px,transparent_1px)] bg-[size:26px_26px]"
            style={{ WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.3) 50%, transparent)" }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: "inset 0 0 120px rgba(15,23,42,0.08)" }}
          />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
          {/* Heading */}
          <h1 className="mx-auto max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-black">
            Build with <span className="text-[#2563eb]">AI Automation</span>, beautifully
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg text-black">
            Launch production‑ready AI experiences with modern patterns, curated tools, and clear examples.
          </p>

          {/* Animated Icon Card Row — continuous scroll right to left */}
          <div className="relative mt-10 sm:mt-12 overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
            <div className="flex w-max gap-4 sm:gap-5 will-change-transform" style={{ animation: `heroMarquee ${SCROLL_DURATION_S}s linear infinite` }}>
              {[...ICONS, ...ICONS, ...ICONS].map((Icon, idx) => (
                <div
                  key={idx}
                  className={`group relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border border-[rgba(29,78,216,0.3)] bg-white shadow-[0_12px_24px_-16px_rgba(0,0,0,0.35),0_4px_10px_-6px_rgba(29,78,216,0.25)] transition duration-300 ease-out hover:scale-105 hover:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.45),0_12px_24px_-12px_rgba(29,78,216,0.45)]`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 ease-out group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(147,197,253,0.55) 0%, rgba(191,219,254,0.35) 35%, rgba(255,255,255,0) 70%)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-300 ease-out group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(29,78,216,0.28) 0%, rgba(29,78,216,0.14) 40%, rgba(29,78,216,0) 70%)",
                      clipPath: "polygon(0% 0%, 100% 0%, 0% 100%)",
                    }}
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(37,99,235,0.08)" }} />
                  <div className="absolute inset-0 grid place-items-center text-black">
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10 transition-colors duration-300 group-hover:text-[#1d4ed8]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 sm:mt-12">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg border border-black px-6 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#00bfff] to-[#87ceeb] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.35)] transition duration-300 ease-out hover:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </div>

      {/* Marquee keyframes for continuous left scroll */}
      <style jsx global>{`
        @keyframes heroMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.333333%, 0, 0); }
        }
      `}</style>
    </section>
  );
}


