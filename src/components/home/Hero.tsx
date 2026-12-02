import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteModal } from "@/components/shared/QuoteModal";
import { BrandingTicker } from "@/components/layout/Navbar";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <>
      <section className="relative min-h-dvh w-full overflow-hidden">
        {/* Desktop hero video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/hero/hero-desktop.webp"
          className="absolute inset-0 hidden h-full w-full object-cover object-center sm:block"
        >
          <source src="/assets/hero/hero-desktop.mp4" type="video/mp4" />
          {/* Fallback image */}
          <img
            src="/assets/hero/hero-desktop.webp"
            alt="Serene luxury living room with Bengaluru city views"
            className="h-full w-full object-cover object-center"
          />
        </video>
        {/* Mobile hero video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/hero/hero-mobile.webp"
          className="absolute inset-0 block h-full w-full object-cover object-center sm:hidden"
        >
          <source src="/assets/hero/hero-mobile.mp4" type="video/mp4" />
          {/* Fallback image */}
          <img
            src="/assets/hero/hero-mobile.webp"
            alt="Warm minimalist double-height living room"
            className="h-full w-full object-cover object-center"
          />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-charcoal/10" />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative mx-auto flex min-h-dvh max-w-7xl flex-col justify-end px-5 pb-24 pt-32 sm:px-8 sm:pb-32"
        >
          <motion.p
            variants={item}
            className="mb-5 flex items-center gap-3 font-sans text-[0.7rem] uppercase tracking-[0.32em] text-ivory/85"
          >
            <span className="h-px w-10 bg-oak" />
            Architecture · Construction · Interiors · Bengaluru
          </motion.p>

          <motion.h1
            variants={item}
            className="max-w-3xl font-serif text-5xl leading-[1.05] font-medium text-ivory sm:text-6xl md:text-7xl"
          >
            Spaces Designed
            <br />
            Around <em className="text-ivory not-italic">You.</em>
          </motion.h1>

          {/* Service tags — mobile only */}
          <motion.p
            variants={item}
            className="mt-4 font-sans text-[0.68rem] uppercase tracking-[0.25em] text-ivory/70 sm:hidden"
          >
            Architecture · Construction · Interiors
          </motion.p>

          {/* Description — desktop only */}
          <motion.p
            variants={item}
            className="hidden mt-5 max-w-xl font-sans text-base leading-relaxed text-ivory/85 sm:block sm:mt-6 sm:text-lg"
          >
            A Bengaluru construction &amp; interior designing company crafting warm, contemporary architecture and turnkey spaces around how you live.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
          >
            <QuoteModal
              trigger={
                <Button variant="accent" size="lg">
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />
            <Link
              to="/projects"
              className="inline-flex h-14 items-center justify-center rounded-full border border-ivory/35 px-9 font-sans text-base font-medium text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/10"
            >
              View Our Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Fourwallz partner logo — bottom left in both desktop & mobile */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 sm:bottom-7">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <a
              href="https://fourwallz.in"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center transition-opacity hover:opacity-85"
              aria-label="Fourwallz website"
            >
              <img
                src="/assets/brand/fourwallz-logo.png"
                alt="Fourwallz"
                className="h-7 w-auto object-contain brightness-150 contrast-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:h-9"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Running branding ticker strip — below the fold hero */}
      <BrandingTicker />
    </>
  );
}