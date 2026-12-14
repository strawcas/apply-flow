"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "../page.module.css";

export default function LandingMotion({ children }: { children: ReactNode }) {
    const main = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const revealMargin = 24;
        // Keep content that is already on screen visible on load and after hash navigation.
        const items = Array.from(main.current?.querySelectorAll("[data-reveal]") ?? []).filter(
            (item) => item.getBoundingClientRect().top >= window.innerHeight + revealMargin,
        );
        if (!items.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const { isIntersecting, target } of entries) {
                    if (!isIntersecting) continue;
                    target.removeAttribute("data-reveal-pending");
                    observer.unobserve(target);
                }
            },
            { rootMargin: `0px 0px ${revealMargin}px` },
        );

        for (const item of items) {
            item.setAttribute("data-reveal-pending", "");
            observer.observe(item);
        }

        return () => {
            observer.disconnect();
            for (const item of items) item.removeAttribute("data-reveal-pending");
        };
    }, []);

    return (
        <main id="main-content" className={styles.motion} ref={main}>
            {children}
        </main>
    );
}
