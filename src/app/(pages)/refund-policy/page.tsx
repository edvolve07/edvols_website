import { LegalPage } from "@/components/layout/legal-layout"

export default function RefundPolicyPage() {
  return (
    <LegalPage
      badge="Refund Policy"
      title="Refund Policy"
      updatedAt="July 2026"
      intro="This policy describes when and how you can request a refund for EDVOLS plans purchased through our website. Refunds are processed in accordance with applicable law and the conditions below."
      sections={[
        {
          heading: "7-Day Money-Back Guarantee",
          body: [
            "Individual plans purchased directly from edvols.in are eligible for a full refund if requested within 7 days of the original purchase date, provided you have not completed more than a reasonable portion of the plan's AI interviews.",
            "This guarantee is intended for users who purchased a plan and found it unsuitable, not as a means to consume content and then cancel.",
          ],
        },
        {
          heading: "How to Request a Refund",
          body: [
            "Email info@edvols.in with your registered email address, order reference number, and the reason for your request. Our support team will respond within 3-5 business days.",
            "Approved refunds are returned to the original payment method within 7-10 business days after approval. Processing time may vary depending on your bank or payment provider.",
          ],
        },
        {
          heading: "Non-Refundable Situations",
          body: [
            "Refunds are not available for: plans where the 7-day period has elapsed, subscription renewals that have already provided renewed access, institution or enterprise contracts, and any purchases made through resellers or third parties.",
            "If your account is terminated for violating our Terms of Service, no refund will be provided.",
          ],
        },
        {
          heading: "Institution & Enterprise Plans",
          body: [
            "Institution and enterprise agreements are governed by the specific contract signed with EDVOLS. Refund terms for those agreements are set out in the contract itself, not this policy.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "For refund requests or questions, contact us at info@edvols.in or +91 90193 82425, Monday to Saturday, 9 AM to 6 PM IST.",
          ],
        },
      ]}
    />
  )
}
