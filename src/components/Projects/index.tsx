"use client"

import { UnderLineText } from "@/constant/CommonFunction";
import { PortfolioContext } from "@/context/PortfolioContext";
import Image from "next/image";
import { useContext } from "react";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
// import PayPalButton from "./PaypalButton";

const Projects = () => {
    const data = useContext(PortfolioContext);

    // const handlePaymentStatus = (status: 'success' | 'cancelled' | 'failed', data?: unknown) => {
    //     console.log('Status:', status, data);
    //     // You can call your backend API here to save the status
    //   };
    return (
        <section id='projects' className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <UnderLineText text="Projects" />
            {/* <button style={{background:'red', height:'50px', width:'100px'}}>Paypal pay</button>
            <PayPalButton amount="10.00" onPaymentStatus={handlePaymentStatus} /> */}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {
                    data?.projects.map((project, index) => {
                        return (
                            <Reveal key={index} delay={Math.min((index % 3) * 0.08, 0.2)} className="h-full">
                                <TiltCard className="h-full rounded-3xl" max={7}>
                                    <article className="glass flex h-full flex-col overflow-hidden rounded-3xl">
                                        {/* Logos are designed for light backgrounds, so the panel stays light in both themes */}
                                        <div className="relative h-44 w-full bg-white">
                                            <Image
                                                src={`/image/${project.projectLogo}`}
                                                alt={project.name}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                                                className="object-contain p-7"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col p-6">
                                            <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
                                            <h3 className="mt-1 text-lg font-semibold text-ink">{project.name}</h3>
                                            <p className="mt-2 text-[13px] leading-6 text-muted">{project.description}</p>
                                        </div>
                                    </article>
                                </TiltCard>
                            </Reveal>
                        )
                    })
                }
            </div>
        </section>
    )
}
export default Projects