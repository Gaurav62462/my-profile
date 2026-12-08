import { CustomChip, UnderLineText } from "@/constant/CommonFunction";
import { PortfolioContext } from "@/context/PortfolioContext";
import Image from "next/image";
import { useContext } from "react";
// import { FcNext } from "react-icons/fc";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";


const About = () => {
  const data = useContext(PortfolioContext);
  const { aboutme, role, dob, website, phone, city, email, degree, freelance, languages } = data || {}

  const about = [
    { label: 'Birthday', value: dob },
    { label: 'Website', value: website },
    { label: 'Phone', value: phone },
    { label: 'City', value: city },
    { label: 'Age', value: '27' },
    { label: 'Degree', value: degree },
    { label: 'Email', value: email,href: email ? `mailto:${email}` : undefined },
    { label: 'Freelance', value: freelance, highlight: true },
  ]

  return (
    <section id='about' className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <UnderLineText text="About" />

      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal x={-24} className="mx-auto w-full max-w-[340px]">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 -z-10 rotate-3 rounded-[28px] bg-gradient-to-br from-brand/40 to-brand2/40 blur-sm" />
            <TiltCard className="rounded-3xl" max={8}>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
                <Image
                  src="/image/image.png"
                  alt="About"
                  fill
                  sizes="(max-width: 1024px) 340px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </TiltCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-mono text-sm font-medium text-brand">{role}</p>
          <p className="mt-4 text-[15px] leading-7 text-muted">{aboutme}</p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {about.map((value) => (
              <div
                key={value.label}
                className="rounded-2xl border border-line bg-surface/60 px-4 py-3 backdrop-blur transition hover:border-brand/60"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">{value.label}</dt>
                <dd className="mt-1 break-words text-sm font-medium text-ink">
                  {value.highlight && (
                    <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500 align-middle" />
                  )}
                  {value.href ? (
                    <a
                      href={value.href}
                      {...(value.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="transition hover:text-brand"
                    >
                      {value.value}
                    </a>
                  ) : (
                    value.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <h3 className="mr-1 text-base font-bold text-ink">Languages:</h3>
            {(languages || []).map((language) => (
              <CustomChip key={language} label={language} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default About