import { CustomChip, UnderLineText } from "@/constant/CommonFunction";
import { PortfolioContext } from "@/context/PortfolioContext";
import { useContext } from "react";
import Reveal from "../ui/Reveal";
import { motion } from "framer-motion";


const Skills = () => {
        const data = useContext(PortfolioContext);
        const {skills, lang} = data || {}
    
    return (
        <section id='skill' className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <UnderLineText text="Skills" />

            <div className="grid gap-6 lg:grid-cols-2">
                <Reveal className="glass rounded-3xl p-6 md:p-8">
                    <h3 className='mb-7 text-xl font-semibold text-ink'>
                        Languages &amp; Frameworks
                    </h3>
                    <div className="space-y-6">
                        {
                            (lang || []).map((skill, index) => {
                                return (
                                    <div key={index}>
                                        <div className="mb-2 flex items-center justify-between text-sm">
                                            <span className="font-semibold uppercase tracking-wide text-ink">{skill.skillName}</span>
                                            <span className="font-mono text-muted">{skill.value}%</span>
                                        </div>
                                        <div
                                            role="progressbar"
                                            aria-label={skill.skillName}
                                            aria-valuenow={skill.value}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            className="h-2.5 overflow-hidden rounded-full bg-line"
                                        >
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.value}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
                                                className="h-full rounded-full bg-gradient-to-r from-brand to-brand2"
                                            />
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="glass rounded-3xl p-6 md:p-8">
                    <h3 className='mb-7 text-xl font-semibold text-ink'>
                        Technology
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                        {
                            (skills || []).map((skill, index) => {
                                return (
                                    <CustomChip key={index} label={skill.skillName} />
                                )
                            })
                        }
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

export default Skills