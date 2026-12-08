import { UnderLineText } from "@/constant/CommonFunction"
import SendEmailForm from "./SendEmailForm"
import Map from "../Map"
import Reveal from "../ui/Reveal"
import { BsEnvelopeFill, BsGeoAltFill } from "react-icons/bs"
import { PortfolioContext } from "@/context/PortfolioContext"
import { useContext } from "react"

const Contact = () => {
        const data = useContext(PortfolioContext);
    return (
       <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28" id='contact'>
            <UnderLineText text="Contact" />
            <div className="grid gap-6 lg:grid-cols-2">
                <Reveal className="glass flex flex-col rounded-3xl p-5 md:p-6">
                    <Map />
                    <ul className="mt-5 space-y-3 text-sm text-ink">
                        <li className="flex items-start gap-3">
                            <BsGeoAltFill className="mt-0.5 shrink-0 text-brand" />
                            <span>{data.address}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <BsEnvelopeFill className="shrink-0 text-brand" />
                            <a href={`mailto:${data.email}`} className="transition hover:text-brand">{data.email}</a>
                        </li>
                    </ul>
                </Reveal>
                <Reveal delay={0.1}>
                    <SendEmailForm />
                </Reveal>
            </div>
        </section>
    )
}

export default Contact