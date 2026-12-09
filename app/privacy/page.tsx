import type { Metadata } from "next";
import LegalShell from "../_components/legal-shell";

export const metadata: Metadata = {
    title: "Privacy Policy | ApplyFlow",
};

export default function PrivacyPage() {
    return (
        <LegalShell title="Privacy Policy">

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">1. Introduction</h2>
                <p>
                    ApplyFlow is operated by Joseph Gabriel Castro. This Privacy Policy explains how personal
                    information is collected, used, stored, and protected when you use the application.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">2. Information We Collect</h2>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Full name and email address.</li>
                    <li>Date of birth provided during registration.</li>
                    <li>Google account identification and basic profile information.</li>
                    <li>Job application records, notes, and interview schedules.</li>
                    <li>Calendar events and application preferences.</li>
                    <li>Authentication and session information.</li>
                </ul>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">3. How We Use Information</h2>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Authenticate users and manage accounts.</li>
                    <li>Provide job application tracking features.</li>
                    <li>Store and retrieve user records and preferences.</li>
                    <li>Send account verification emails.</li>
                    <li>Maintain application security and functionality.</li>
                </ul>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">4. Google Authentication</h2>
                <p>
                    ApplyFlow uses Google OAuth to authenticate users. Information received from Google is used for
                    account identification, registration, and authentication. ApplyFlow does not require access to your
                    Gmail messages, Google Drive files, or Google Calendar events for sign-in.
                </p>
                <p>You may revoke ApplyFlow&apos;s access through your Google Account settings.</p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">5. Third-Party Services</h2>
                <p>ApplyFlow relies on third-party service providers to operate its features, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Google — account authentication.</li>
                    <li>Supabase — authentication and database services.</li>
                    <li>Vercel — application hosting.</li>
                    <li>Google SMTP — account verification email delivery.</li>
                </ul>
                <p>
                    These providers may process information necessary to deliver their respective services, including
                    processing outside your country of residence.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">6. Cookies and Local Storage</h2>
                <p>
                    ApplyFlow uses authentication cookies to maintain user sessions and browser storage to remember
                    application preferences.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">7. Data Security</h2>
                <p>
                    ApplyFlow takes reasonable measures to protect personal information against unauthorized access,
                    disclosure, alteration, and loss. However, no electronic storage or transmission method is
                    completely secure.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">8. Data Retention</h2>
                <p>
                    Personal information is retained as necessary to provide the service and fulfill applicable legal
                    obligations. Users may contact the developer to request account and personal data deletion.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">9. Your Privacy Rights</h2>
                <p>
                    Subject to applicable law, you may request access, correction, deletion, or a copy of your personal
                    information, and object to certain processing activities. You may also lodge a complaint with the
                    National Privacy Commission of the Philippines.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">10. Changes to This Policy</h2>
                <p>
                    This Privacy Policy may be updated to reflect changes to the application or applicable legal
                    requirements.
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">11. Contact</h2>
                <p>For privacy concerns or personal data requests, contact josephgabrielcastro20work@gmail.com.</p>
            </section>
        </LegalShell>
    );
}
