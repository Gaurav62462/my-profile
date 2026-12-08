import { PortfolioContext } from "@/context/PortfolioContext";
import { useContext } from "react";

const Footer = () => {
        const data = useContext(PortfolioContext);
    
    return(
        <footer className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8">
            <div className="flex flex-col items-center justify-between gap-5 border-t border-line pt-8 md:flex-row">
                <p className="text-sm text-muted">
                    © {new Date().getFullYear()} {data.name}. All rights reserved.
                </p>
                <div className="flex gap-3">
                    {
                        data?.socialLinks.map((_social, index) => {
                            const Icon = _social.icon;
                            return (
                                <a
                                    key={index}
                                    href={_social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={_social.name}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/70 text-ink transition hover:-translate-y-1 hover:border-brand hover:text-brand"
                                >
                                    <Icon fontSize={'20px'} />
                                </a>
                            )
                        })
                    }
                </div>
            </div>
        </footer>
    )
}
export default Footer