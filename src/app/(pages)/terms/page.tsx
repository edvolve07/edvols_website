import { LegalPage } from "@/components/layout/legal-layout"

export default function TermsPage() {
  return (
    <LegalPage
      badge="Terms of Service"
      title="Terms of Service"
      updatedAt="July 2026"
      intro="These terms govern your use of the EDVOLS platform, a subscription-based placement preparation service for students and institutions. By creating an account or purchasing a plan, you agree to these terms."
      sections={[
        {
          heading: "The Service",
          body: [
            "EDVOLS provides AI-powered interview practice, coding and aptitude assessments, resume building, and placement analytics. Features available to you depend on the plan you purchase.",
            "We may add, change, or remove features from time to time. We will make reasonable efforts to notify you of material changes to the service.",
          ],
        },
        {
          heading: "Accounts & Eligibility",
          body: [
            "You must be at least 18 years old, or a student using the platform under the supervision of your institution, to create an account. You are responsible for keeping your login credentials confidential and for all activity under your account.",
            "When you register, your email is verified through a confirmation link. Until verification is complete, access to some features may be limited.",
          ],
        },
        {
          heading: "Subscriptions & Payments",
          body: [
            "Plans are billed in advance in Indian Rupees, plus applicable GST. Payments are processed through Razorpay or Stripe. Your subscription activates only after payment is confirmed, and access continues until the expiry date of your plan.",
            "Upgrades and renewals are applied only after the associated payment is successfully confirmed.",
            "If a payment fails, we may suspend access until the payment issue is resolved.",
          ],
        },
        {
          heading: "Acceptable Use",
          body: [
            "You agree not to misuse the platform, including attempting to access other users' accounts, reverse-engineering the service, reselling access without authorisation, or using automated means to scrape content.",
            "We may suspend or terminate accounts that violate these terms or any applicable law.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            "The EDVOLS platform, including its design, content, and software, is owned by EDVOLS and protected by applicable intellectual property laws. You receive a limited, non-transferable licence to use the service for your own preparation.",
          ],
        },
        {
          heading: "Disclaimers & Liability",
          body: [
            "The service is provided on an 'as is' and 'as available' basis. EDVOLS does not guarantee that any particular placement, job offer, or interview outcome will result from using the platform.",
            "To the maximum extent permitted by law, EDVOLS' aggregate liability arising out of your use of the service is limited to the amounts you have paid us in the 12 months before the event giving rise to the claim.",
          ],
        },
        {
          heading: "Governing Law",
          body: [
            "These terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "Questions about these terms can be sent to info@edvols.in or via +91 90193 82425.",
          ],
        },
      ]}
    />
  )
}
