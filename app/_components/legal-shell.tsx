import Link from "next/link";
import type { ReactNode } from "react";
import { AuthLogo } from "./auth/auth-logo";
import ThemeToggle from "./theme-toggle";
import styles from "./legal-shell.module.css";

export default function LegalShell({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.brand} aria-label="ApplyFlow home">
                    <AuthLogo className={styles.logo} /> applyflow<span>.</span>
                </Link>
                <ThemeToggle compact />
            </header>
            <main className={styles.main}>
                <Link className={styles.back} href="/">← Back to home</Link>
                <div className={styles.intro}>
                    <p className={styles.eyebrow}>APPLYFLOW / LEGAL</p>
                    <h1>{title}</h1>
                    <p className={styles.updated}>Last updated: December 9, 2026</p>
                </div>
                <article className={styles.content}>{children}</article>
            </main>
            <footer className={styles.footer}>
                <span>© {new Date().getFullYear()} ApplyFlow</span>
                <nav aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
            </footer>
        </div>
    );
}
