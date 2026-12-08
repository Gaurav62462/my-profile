import { PortfolioContext } from "@/context/PortfolioContext";
import { useContext, useEffect, useState } from "react"
import { BsCpuFill, BsFillHouseDoorFill, BsList, BsX } from "react-icons/bs";
import { BsFillPersonFill } from "react-icons/bs";
import { BsFillFileEarmarkTextFill } from "react-icons/bs";
import { BsMailbox2Flag } from "react-icons/bs";
import { BsPersonWorkspace } from "react-icons/bs";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "../ui/ThemeToggle";


type HeaderProps = object
const menuItems = [
    { link: '#home',id: 'home',  name: 'Home', icon: <BsFillHouseDoorFill /> },
    { link: '#about', id: 'about',  name: 'About', icon: <BsFillPersonFill /> },
    { link: '#skill', id: 'skill', name: 'Skills', icon: <BsCpuFill /> },
    { link: '#resume',id: 'resume',  name: 'Resume', icon: <BsFillFileEarmarkTextFill /> },
    { link: '#projects',id: 'projects',  name: 'Projects', icon: <BsPersonWorkspace /> },
    { link: '#contact', id: 'contact', name: 'Contact', icon: <BsMailbox2Flag /> },
]

const Header = ({ }: HeaderProps) => {
   const data = useContext(PortfolioContext);
    const [active, setActive] = useState("home");
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Scroll-spy: highlight the section currently in the middle of the viewport.
    useEffect(() => {
        const elements = menuItems
            .map((item) => document.getElementById(item.id || ''))
            .filter((el): el is HTMLElement => Boolean(el));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const brand = (
        <a href="#home" className="flex items-center gap-2.5" aria-label="Go to top">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand2 font-mono text-base font-bold text-white shadow-lg shadow-brand/30">
                G
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-ink">{data.name}</span>
        </a>
    );

    return (
         <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
            <nav
                aria-label="Main"
                className={`glass mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-300 md:px-4 ${scrolled ? "shadow-xl" : ""}`}
            >
                {brand}

                {/* Desktop links */}
                <ul className="hidden items-center gap-1 md:flex" key='desk'>
                    {menuItems.map((item) => {
                        const isActive = active === item.id;
                        return (
                            <li key={item.id}>
                                <a
                                    href={item.link}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`relative block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 -z-10 rounded-full bg-brand/15 ring-1 ring-brand/30"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    {item.name}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/70 text-ink md:hidden"
                    >
                        {isMenuOpen ? <BsX size={22} /> : <BsList size={22} />}
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="glass mx-auto mt-2 max-w-5xl rounded-2xl p-3 md:hidden"
                    >
                        <ul className="space-y-1">
                            {menuItems.map((item) => {
                                const isActive = active === item.id;
                                return (
                                    <li key={item.id}>
                                        <a
                                            href={item.link}
                                            onClick={() => setMenuOpen(false)}
                                            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${isActive ? "bg-brand/15 text-brand" : "text-ink hover:bg-brand/10"}`}
                                        >
                                            {item.icon}
                                            {item.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="mt-3 flex items-center justify-center gap-3 border-t border-line pt-3">
                            {data?.socialLinks.map((_social, index) => {
                                const Icon = _social.icon;
                                return (
                                    <a
                                        key={index}
                                        href={_social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={_social.name}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/70 text-ink transition hover:border-brand hover:text-brand"
                                    >
                                        <Icon fontSize={"20px"} />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header