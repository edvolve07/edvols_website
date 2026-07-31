import { LegalPage } from "@/components/layout/legal-layout"

export default function PrivacyPage() {
  return (
    <LegalPage
      badge="Privacy Policy"
      title="Privacy Policy"
      updatedAt="July 2026"
      intro="EDVOLS is committed to protecting the privacy of students, faculty, and institution administrators who use our placement preparation platform. This policy explains what data we collect, why we collect it, and how it is handled."
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "Account information: name, email address, phone number, institution name, and educational details you provide during registration or checkout.",
            "Usage information: interview sessions, assessment results, practice history, and placement-readiness analytics generated while you use the platform.",
            "Technical information: device type, browser, IP address, and basic analytics that help us operate and improve the service.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "To create and manage your account, deliver the features you subscribe to, and personalise your preparation journey.",
            "To process payments, issue invoices, and send service-related communications such as account verification and subscription confirmations.",
            "To improve the platform through analytics and to provide support when you contact us.",
          ],
        },
        {
          heading: "How We Share Your Information",
          body: [
            "We do not sell your personal data. We share data only with service providers that help us operate the platform, such as payment processors (Razorpay, Stripe), email delivery, and hosting providers, under strict data-processing obligations.",
            "We may disclose information where required by law, legal process, or a valid regulatory request.",
          ],
        },
        {
          heading: "Data Security",
          body: [
            "We use industry-standard technical safeguards including encrypted storage, secure connections, and restricted access to protect your data. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
          ],
        },
        {
          heading: "Data Retention",
          body: [
            "We retain account and usage data for as long as your account is active and for a reasonable period afterwards to comply with legal and tax obligations. You may request deletion of your data by contacting us at info@edvols.in.",
          ],
        },
        {
          heading: "Your Rights",
          body: [
            "Under applicable data-protection laws, including India's Digital Personal Data Protection Act, you have the right to access, correct, or request deletion of your personal information, and to withdraw consent where processing is based on consent.",
            "To exercise any of these rights, contact us at info@edvols.in or +91 90193 82425.",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            "For any privacy-related questions, reach out to info@edvols.in or write to us at our Bengaluru, India office.",
          ],
        },
      ]}
    />
  )
}
