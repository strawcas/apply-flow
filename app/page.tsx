import type { Metadata } from "next";
import Link from "next/link";
import { AuthLogo } from "./_components/auth/auth-logo";
import Icon, { type IconName } from "./_components/dashboard/dashboard-icon";
import LandingMotion from "./_components/landing-motion";
import ThemeToggle from "./_components/theme-toggle";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "ApplyFlow | Job application tracker",
    description: "Save job postings, track applications, and manage interviews and deadlines with ApplyFlow.",
};

const features: { icon: IconName; title: string; description: string }[] = [
    {
        icon: "applications",
        title: "Applications",
        description: "Save job postings and track application status.",
    },
    {
        icon: "calendar",
        title: "Calendar",
        description: "Manage deadlines, interviews, and follow-ups.",
    },
    {
        icon: "activity",
        title: "Progress",
        description: "View application counts and status.",
    },
];

function Brand({ compact = false }: { compact?: boolean }) {
    return (
        <Link
            href="/"
            className={`inline-flex items-center font-bold tracking-[-1.5px] [&_>_span]:text-[var(--accent-foreground,var(--blue))] ${compact ? "text-[24px]" : "text-[29px] max-[600px]:text-[24px]"}`}
            aria-label="ApplyFlow home"
        >
            <AuthLogo
                className={`object-contain mr-2 max-[600px]:mr-[3px] ${compact ? "w-[33px] h-[33px]" : "w-[43px] h-[43px] max-[600px]:w-[33px] max-[600px]:h-[33px]"}`}
            />
            applyflow<span>.</span>
        </Link>
    );
}

function ProductPreview() {
    return (
        <div
            className={styles.preview}
            aria-label="ApplyFlow dashboard preview"
        >
            <div className="flex items-center justify-between [border-bottom:1px_solid_var(--border,#e7eae4)] text-[9px] tracking-[1.6px] font-semibold text-[var(--text-secondary,#69776e)] py-[14px] px-[18px] [&_>_svg]:w-[15px] max-[850px]:text-[10px]">
                <span
                    className="flex gap-[5px] [&_i]:w-[7px] [&_i]:h-[7px] [&_i]:rounded-full [&_i]:bg-[#dce1db] [&_i:first-child]:bg-[#dbbb9c]"
                    aria-hidden="true"
                >
                    <i />
                    <i />
                    <i />
                </span>
                <span>Dashboard</span>
                <Icon name="goal" />
            </div>
            <div className="p-[25px] max-[1100px]:p-[18px] max-[850px]:p-[25px] max-[600px]:p-[17px]">
                <div className="flex items-center justify-between gap-3 [&_p]:text-[9px] [&_p]:tracking-[1.7px] [&_p]:text-[var(--text-secondary,#68756f)] [&_p]:font-semibold [&_h3]:text-[20px] [&_h3]:leading-[1.4] [&_h3]:tracking-[-.7px] [&_h3]:mt-[5px] [&_h3]:font-semibold [&_h3_span]:text-[var(--accent-foreground,var(--blue))] max-[1100px]:[&_h3]:text-[17px] max-[850px]:[&_h3]:text-[22px] max-[600px]:[&_h3]:text-[18px]">
                    <div>
                        <h3>Applications</h3>
                    </div>
                    <span className="rounded-full bg-[var(--coral-soft,#eedbca)] w-[33px] h-[33px] grid place-items-center text-[13px] shrink-0 max-[1100px]:hidden">
                        J
                    </span>
                </div>
                <div className={styles.previewStats}>
                    <div>
                        <span>Applications</span>
                        <strong>
                            12 <Icon name="applications" />
                        </strong>
                    </div>
                    <div>
                        <span>Interviews</span>
                        <strong>
                            3 <Icon name="calendar" />
                        </strong>
                    </div>
                    <div>
                        <span>Offers</span>
                        <strong>
                            1 <Icon name="goal" />
                        </strong>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-2 text-[13px] pt-[1px] pb-[10px] [&_>_span]:text-[10px] [&_>_span]:text-[var(--text-muted,#708075)]">
                    <strong>Recent applications</strong>
                </div>
                <div className="flex items-center gap-[11px] [border-top:1px_solid_var(--border,#edf0ea)] py-[14px] [&_>_div]:flex [&_>_div]:flex-col [&_strong]:text-[13px] [&_strong]:font-semibold [&_div_>_span]:text-[11px] [&_div_>_span]:text-[var(--text-muted,#718079)] max-[850px]:[&_strong]:text-[15px] max-[850px]:[&_div_>_span]:text-[13px] max-[600px]:gap-2 max-[600px]:[&_strong]:text-[13px] max-[600px]:[&_div_>_span]:text-[11px]">
                    <span className="grid place-items-center w-[35px] h-[35px] rounded-[8px] font-[650] shrink-0 text-[var(--purple-text,#7754a2)] bg-[var(--purple-soft,#eee8f6)]">
                        S
                    </span>
                    <div>
                        <strong>Product Designer</strong>
                        <span>Studio North · Remote</span>
                    </div>
                    <span className="ml-auto whitespace-nowrap rounded-[4px] text-[10px] bg-[var(--blue-soft,#edf1ff)] text-[var(--blue-text,#4663a4)] py-1 px-[7px] max-[850px]:text-[12px] max-[600px]:text-[10px] max-[600px]:px-[5px]">
                        Interview
                    </span>
                </div>
                <div className="flex items-center gap-[11px] [border-top:1px_solid_var(--border,#edf0ea)] py-[14px] [&_>_div]:flex [&_>_div]:flex-col [&_strong]:text-[13px] [&_strong]:font-semibold [&_div_>_span]:text-[11px] [&_div_>_span]:text-[var(--text-muted,#718079)] max-[850px]:[&_strong]:text-[15px] max-[850px]:[&_div_>_span]:text-[13px] max-[600px]:gap-2 max-[600px]:[&_strong]:text-[13px] max-[600px]:[&_div_>_span]:text-[11px]">
                    <span className="grid place-items-center w-[35px] h-[35px] rounded-[8px] font-[650] shrink-0 text-[var(--coral-text,#b67541)] bg-[var(--coral-soft,#f9eee4)]">
                        a
                    </span>
                    <div>
                        <strong>UX Designer</strong>
                        <span>Arc & Co. · Hybrid</span>
                    </div>
                    <span className="ml-auto whitespace-nowrap rounded-[4px] text-[10px] bg-[var(--surface-subtle,#f0f1ee)] text-[var(--text-secondary,#627164)] py-1 px-[7px] max-[850px]:text-[12px] max-[600px]:text-[10px] max-[600px]:px-[5px]">
                        Applied
                    </span>
                </div>
                <div className="flex items-center gap-[11px] [border-top:1px_solid_var(--border,#edf0ea)] py-[14px] [&_>_div]:flex [&_>_div]:flex-col [&_strong]:text-[13px] [&_strong]:font-semibold [&_div_>_span]:text-[11px] [&_div_>_span]:text-[var(--text-muted,#718079)] max-[850px]:[&_strong]:text-[15px] max-[850px]:[&_div_>_span]:text-[13px] max-[600px]:gap-2 max-[600px]:[&_strong]:text-[13px] max-[600px]:[&_div_>_span]:text-[11px]">
                    <span className="grid place-items-center w-[35px] h-[35px] rounded-[8px] font-[650] shrink-0 text-[var(--green-text,#537566)] bg-[var(--green-soft,#e8eee8)]">
                        F
                    </span>
                    <div>
                        <strong>Visual Designer</strong>
                        <span>Forma · Remote</span>
                    </div>
                    <span className="ml-auto whitespace-nowrap rounded-[4px] text-[10px] bg-[var(--green-soft,#eaf3e9)] text-[var(--green-text,#487146)] py-1 px-[7px] max-[850px]:text-[12px] max-[600px]:text-[10px] max-[600px]:px-[5px]">
                        Offer received
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function HomePage() {
    return (
        <div
            className="[--ink:var(--text-primary,#1b2d40)] [--muted:var(--text-muted,#566473)] [--blue:#285cda] bg-[var(--page,#fcfbf7)] text-[var(--ink)] [font-family:var(--font-geist-sans),_Arial,_sans-serif] text-[17px] leading-[1.6] overflow-clip box-border -m-2 motion-reduce:[&_a]:[transition:none] motion-reduce:[&_a]:[transform:none]"
            data-ui="landing"
        >
            <a
                className="fixed left-4 -top-25 bg-[var(--surface,#fff)] z-10 py-[10px] px-5 focus:top-4"
                href="#main-content"
            >
                Skip to content
            </a>
            <div className={styles.scrollProgress} aria-hidden="true" />
            <header className="[width:min(1240px,_calc(100%_-_96px))] min-h-[110px] flex items-center justify-between gap-7 [border-bottom:1px_solid_var(--border,#e4e6de)] mx-auto max-[1100px]:[width:calc(100%_-_64px)] max-[600px]:[width:calc(100%_-_40px)] max-[600px]:min-h-22 max-[600px]:gap-2 max-[380px]:flex-wrap max-[380px]:py-4">
                <Brand />
                <nav
                    className="flex items-center gap-[34px] text-[16px] font-[550] [&_a:hover]:text-[var(--accent-foreground,var(--blue))] max-[1100px]:gap-5 max-[850px]:hidden"
                    aria-label="Main navigation"
                >
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How it works</a>
                    <Link href="/privacy">Privacy</Link>
                    <Link href="/terms">Terms</Link>
                </nav>
                <div className="flex items-center gap-5 text-[16px] font-[550] max-[600px]:gap-2 max-[600px]:text-[14px] max-[380px]:w-full max-[380px]:justify-between">
                    <ThemeToggle compact />
                    <Link href="/login" className="hover:text-[var(--accent-foreground,var(--blue))]">
                        Log in
                    </Link>
                    <Link
                        href="/signup"
                        className="inline-flex items-center justify-center gap-5 font-semibold rounded-[8px] min-h-[54px] [transition:background_.18s,_transform_.18s] text-white bg-[var(--blue)] py-[13px] px-[23px] hover:bg-[#194bbb] hover:[transform:translateY(-2px)] max-[600px]:min-h-11 max-[600px]:px-3 max-[600px]:py-[10px] max-[600px]:[&_svg]:hidden"
                    >
                        Sign up <Icon name="arrow" />
                    </Link>
                </div>
            </header>
            <LandingMotion>
                <section className={`${styles.section} ${styles.hero}`}>
                    <div className={styles.heroCopy}>
                        <h1>
                            Track your
                            <br />
                            <span>job search.</span>
                        </h1>
                        <p>
                            Save job postings, track applications, and manage deadlines and interviews.
                        </p>
                        <div className={styles.heroActions}>
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center gap-5 font-semibold rounded-[8px] min-h-[54px] [transition:background_.18s,_transform_.18s] text-white bg-[var(--blue)] py-[13px] px-[23px] hover:bg-[#194bbb] hover:[transform:translateY(-2px)]"
                            >
                                Get started <Icon name="arrow" />
                            </Link>
                            <a
                                href="#how-it-works"
                                className="inline-flex items-center justify-center gap-[10px] font-semibold rounded-[8px] min-h-[54px] [transition:background_.18s,_transform_.18s] py-[13px] px-3 hover:bg-[var(--surface-subtle,#eeeede)]"
                            >
                                How it works <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} data-reveal>
                        <div className={styles.heroBackdrop} aria-hidden="true" />
                        <span className={styles.heroSpark} aria-hidden="true">
                            ✳
                        </span>
                        <ProductPreview />
                    </div>
                </section>
                <section
                    className={`${styles.section} ${styles.features}`}
                    id="features"
                    aria-labelledby="features-heading"
                >
                    <h2 id="features-heading" className={styles.sectionHeading} data-reveal>
                        Features
                    </h2>
                    <div className={styles.featureGrid}>
                        {features.map((feature) => (
                            <article key={feature.title} className={styles.featureCard} data-reveal>
                                <span className={styles.featureIcon} aria-hidden="true">
                                    <Icon name={feature.icon} />
                                </span>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </article>
                        ))}
                    </div>
                </section>
                <section
                    className={`${styles.section} ${styles.workflow}`}
                    id="how-it-works"
                    aria-labelledby="workflow-heading"
                >
                    <h2 id="workflow-heading" className={styles.sectionHeading} data-reveal>
                        How it works
                    </h2>
                    <ol className={styles.steps} role="list">
                        {[
                            {
                                title: "Create an account",
                                text: "Sign up with Google.",
                            },
                            {
                                title: "Add job postings",
                                text: "Save jobs or record submitted applications.",
                            },
                            {
                                title: "Track your progress",
                                text: "Update statuses and add calendar events.",
                            },
                        ].map((step, i) => (
                            <li key={step.title} data-reveal>
                                <span className={styles.stepNumber} aria-hidden="true">{i + 1}</span>
                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>
                <section aria-labelledby="get-started-heading" className={`${styles.section} ${styles.cta}`} data-reveal>
                    <div className={styles.ctaOrbit} aria-hidden="true" />
                    <span className={styles.ctaSpark} aria-hidden="true">
                        ✳
                    </span>
                    <div className={styles.ctaCopy}>
                        <h2 id="get-started-heading" className={styles.ctaHeading}>
                            Your next chapter
                            <br />
                            <span>starts here.</span>
                        </h2>
                    </div>
                    <div className={styles.ctaActions}>
                        <Link href="/signup" className={styles.ctaButton}>
                            Create account <Icon name="arrow" />
                        </Link>
                        <Link href="/login" className={styles.ctaLogin}>
                            Log in
                        </Link>
                    </div>
                </section>
            </LandingMotion>
            <footer className="[width:min(1240px,_calc(100%_-_96px))] flex items-center justify-between gap-6 mx-auto py-8 [&_>_p]:text-[13px] [&_>_p]:text-[var(--muted)] [&_>_span]:text-[13px] [&_>_span]:text-[var(--muted)] max-[1100px]:[width:calc(100%_-_64px)] max-[850px]:flex-wrap max-[850px]:[&_>_p]:hidden max-[600px]:[width:calc(100%_-_40px)] max-[600px]:gap-[14px] max-[600px]:[&_>_span]:text-[12px]">
                <Brand compact />
                <nav aria-label="Legal" className="flex gap-6 text-[13px] text-[var(--muted)] [&_a:hover]:text-[var(--accent-foreground,var(--blue))]">
                    <Link href="/privacy">Privacy</Link>
                    <Link href="/terms">Terms</Link>
                </nav>
                <span>© {new Date().getFullYear()} ApplyFlow</span>
            </footer>
        </div>
    );
}
