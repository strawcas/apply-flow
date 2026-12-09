import type { Metadata } from "next";
import LegalShell from "../_components/legal-shell";

export const metadata: Metadata = {
    title: "Terms of Service | ApplyFlow",
};

export default function TermsPage() {
    return (
        <LegalShell title="Terms of Service">

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
                <p>
                    By accessing or using ApplyFlow, you agree to these Terms of Service. If you do not agree, please
                    discontinue using the application.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">2. Description of Service</h2>
                <p>
                    ApplyFlow is a job application management platform that helps users track applications, organize
                    interviews, manage deadlines, and monitor their job search progress. ApplyFlow does not guarantee
                    employment opportunities, interviews, or job offers.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">3. User Accounts</h2>
                <p>
                    You are responsible for providing accurate account information, maintaining the security of your
                    account, and protecting access to your authentication credentials.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">4. Acceptable Use</h2>
                <p>
                    You agree not to misuse the service, attempt unauthorized access, interfere with its operation, or
                    use ApplyFlow for unlawful activities.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">5. User Data</h2>
                <p>
                    You retain ownership of the information you submit to ApplyFlow. Our handling of personal
                    information is described in our Privacy Policy.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">6. Service Availability</h2>
                <p>
                    ApplyFlow is provided on an as-is and as-available basis. Features may be modified, interrupted, or
                    discontinued. Uninterrupted availability and error-free operation are not guaranteed.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">7. Limitation of Liability</h2>
                <p>
                    To the extent permitted by applicable law, ApplyFlow and its developer are not liable for indirect
                    losses arising from the use or inability to use the service. Nothing in these terms limits rights
                    that cannot legally be waived.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">8. Changes to These Terms</h2>
                <p>
                    These terms may be updated periodically. Material changes will be communicated through the
                    application or other appropriate means.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">9. Contact</h2>
                <p>For questions regarding these terms, contact josephgabrielcastro20work@gmail.com.</p>
            </section>
        </LegalShell>
    );
}
