"use client"

import { UnderLineText } from "@/constant/CommonFunction";
import { PortfolioContext } from "@/context/PortfolioContext";
import { useContext } from "react";
import Reveal from "../ui/Reveal";


const TimelineItem = ({
    title, meta, subtitle, bullets, index,
}: { title: string; meta: string; subtitle: string; bullets?: string[]; index: number }) => (
    <Reveal delay={Math.min(index * 0.08, 0.3)} className="relative pb-9 pl-8 last:pb-0">
        <span aria-hidden className="absolute left-0 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-brand bg-canvas shadow-[0_0_0_4px_rgb(var(--brand)/0.15)]" />
        <h4 className="text-lg font-semibold text-ink">{title}</h4>
        <p className="mt-1 text-sm font-medium italic text-muted">{subtitle}</p>
        <span className="mt-2 inline-block rounded-full bg-brand/10 px-3 py-1 font-mono text-xs font-medium text-brand">{meta}</span>
        {bullets && bullets.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13px] leading-6 text-muted">
                {bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        <span>{b}</span>
                    </li>
                ))}
            </ul>
        )}
    </Reveal>
)

const Resume = () => {
    const data = useContext(PortfolioContext);
    const { education, workExperience } = data || {}

    return (
        <section id='resume' className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <UnderLineText text="Resume" />
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
                <div>
                    <h3 className='mb-8 text-xl font-semibold text-ink'>
                        Education
                    </h3>
                    <div className="ml-1.5 border-l border-line">
                        {(education || []).map((edu, index) => (
                            <TimelineItem
                                key={index}
                                index={index}
                                title={edu.class}
                                subtitle={edu.board}
                                meta={edu.passingDate}
                            />
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className='mb-8 text-xl font-semibold text-ink'>
                        Professional Experience
                    </h3>
                    <div className="ml-1.5 border-l border-line">
                        {(workExperience || []).map((exp, index) => (
                            <TimelineItem
                                key={index}
                                index={index}
                                title={exp.specialization}
                                subtitle={exp.companyName}
                                meta={exp.time}
                                bullets={(exp.role || []).map((r) => r.name)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume