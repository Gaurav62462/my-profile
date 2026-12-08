"use client";

import { PortfolioContext } from "@/context/PortfolioContext";
import TiltCard from "@/components/ui/TiltCard";
import { motion } from "framer-motion";
import Image from "next/image";
import { useContext } from "react";
import { BsArrowRight, BsChevronDown } from "react-icons/bs";

const floatingChips = [
  { label: "React", className: "left-[-6%] top-[12%]", z: 70, delay: "0s" },
  { label: "Next.js", className: "right-[-8%] top-[26%]", z: 90, delay: "1.2s" },
  { label: "TypeScript", className: "left-[-4%] bottom-[22%]", z: 60, delay: "2.1s" },
  { label: "Tailwind", className: "right-[-2%] bottom-[8%]", z: 80, delay: "0.6s" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const HomeMine = () => {
  const data = useContext(PortfolioContext);

  return (
    <section id="home" className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-24 pb-16">
      {/* Background: original photo kept as a soft, themed layer */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/image/new-bg1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={60}
          className="object-cover object-center opacity-[0.07] dark:opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/70 to-canvas" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute -left-24 top-16 h-72 w-72 animate-blob rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -right-16 bottom-10 h-80 w-80 animate-blob rounded-full bg-brand2/25 blur-3xl [animation-delay:-6s]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.p
            variants={item}
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-xs text-muted backdrop-blur lg:mx-0"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {data.title}
          </motion.p>

          <motion.h1 variants={item} className="text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{data.name}</span>
          </motion.h1>

          <motion.h2 variants={item} className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
            I&apos;m Software Developer
          </motion.h2>

          <motion.p variants={item} className="mt-4 font-mono text-sm text-muted sm:text-base">
            {data.role} · React · Next.js · TypeScript
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand2 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40"
            >
              View Projects
              <BsArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3 text-sm font-semibold text-ink backdrop-blur transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            {data?.socialLinks.map((_social, index) => {
              const Icon = _social.icon;
              return (
                <a
                  key={index}
                  href={_social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={_social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/70 text-ink backdrop-blur transition hover:-translate-y-1 hover:border-brand hover:text-brand"
                >
                  <Icon fontSize={"20px"} />
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* 3D tilt card with floating tech chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[380px]"
        >
          <TiltCard max={11} className="rounded-3xl">
            {/* backdrop-filter flattens 3D, so the glass lives on its own layer behind the floating items */}
            <div className="relative aspect-square w-full rounded-3xl" style={{ transformStyle: "preserve-3d" }}>
              <div aria-hidden className="glass absolute inset-0 rounded-3xl" />
              <Image
                src="/image/my-logo/logo-transparent.png"
                alt={`${data.name} logo`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-contain brightness-[0.35] contrast-125 dark:brightness-100 dark:contrast-100"
                style={{ transform: "translateZ(40px) scale(1.15)" }}
              />
              {floatingChips.map((chip) => (
                <div
                  key={chip.label}
                  aria-hidden
                  className={`absolute ${chip.className}`}
                  style={{ transform: `translateZ(${chip.z}px)` }}
                >
                  <div
                    className="animate-float rounded-full border border-line bg-surface/90 px-3.5 py-1.5 font-mono text-xs font-semibold text-ink shadow-lg"
                    style={{ animationDelay: chip.delay }}
                  >
                    {chip.label}
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-brand md:block"
      >
        <BsChevronDown className="animate-bounce" size={22} />
      </a>
    </section>
  )
}
export default HomeMine
