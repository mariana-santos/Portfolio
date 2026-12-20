import './style.css'

import { MdContentCopy, MdArrowOutward, MdOutlineCheck } from "react-icons/md";
import { LuArrowUp } from "react-icons/lu";
import { AiOutlineGithub, AiFillLinkedin, AiFillInstagram } from "react-icons/ai";
import { FaDev } from "react-icons/fa";

import Signature from "../Hero/Signature";
import { useConfig } from "../../contexts/config";
import { useState } from 'react';
import { EMAIL, COMPOSE_URL } from "../../data/contact";


const SOCIALS = [
    { href: "https://www.linkedin.com/in/mariana-santosf/", label: "LinkedIn", Icon: AiFillLinkedin },
    { href: "https://github.com/mariana-santos", label: "GitHub", Icon: AiOutlineGithub },
    { href: "https://dev.to/marianasantos", label: "DEV", Icon: FaDev },
    { href: "https://www.instagram.com/maris.fs/", label: "Instagram", Icon: AiFillInstagram },
];

export default function Footer() {
    const { t } = useConfig();
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(EMAIL);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const marqueeItems = Array.from({ length: 6 }).flatMap((_, i) => [
        <b key={`b1-${i}`}>{'</>'}</b>,
        <span key={`t-${i}`}>{t("common.footer-marquee")}</span>,
        <b key={`b2-${i}`}>{'</>'}</b>,
        <span key={`e-${i}`}>{EMAIL}</span>,
    ]);

    return (
        <footer className="ft">
            <div className="f-va">
                <div className="f-w">
                    <div className="f-a-hero">
                        <h2 className="f-h">{t("common.footer-heading")}</h2>
                        <p className="f-sub">{t("common.footer-sub")}</p>
                        <div className="f-act">
                            <a className="f-btn" href={COMPOSE_URL} target="_blank" rel="noopener noreferrer">
                                {EMAIL}
                                <MdArrowOutward />
                            </a>
                            <button
                                type="button"
                                className={`f-cp ${copied ? "ok" : ""}`.trim()}
                                onClick={handleCopyEmail}
                            >
                                {copied ? <MdOutlineCheck /> : <MdContentCopy />}
                                {copied ? t("common.footer-copied") : t("common.footer-copy")}
                            </button>
                        </div>
                    </div>
                </div>

                <a className="f-mq" href={COMPOSE_URL} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1}>
                    <span className="f-mq-tr">{marqueeItems}</span>
                </a>

                <div className="f-w">
                    <div className="f-bot">
                        <span className="f-sig">
                            <Signature />
                        </span>
                        <span className="f-mut">{t("common.footer-copyright")}</span>
                        <span className="f-sp" />
                        <span className="f-ics">
                            {SOCIALS.map(({ href, label, Icon }) => (
                                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                                    <Icon />
                                </a>
                            ))}
                        </span>
                        <button
                            type="button"
                            className="f-up"
                            onClick={scrollToTop}
                            aria-label={t("common.footer-back-to-top")}
                        >
                            <LuArrowUp />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}
