import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Prose from "@/components/layout/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SYLPHCORPS TECHNOLOGIES collects, uses and protects information submitted through tech.sylphcorps.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" intro="Last updated: December 2026" />
      <Prose>
        <p>
          This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information when
          you visit <a href={site.url}>tech.sylphcorps.com</a> or contact us.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Contact form submissions</strong> — your name, business email, company name, project type,
            estimated budget and project description.
          </li>
          <li>
            <strong>Emails you send us</strong> — the content of your message and your contact details.
          </li>
          <li>
            <strong>Technical data</strong> — our hosting provider may process standard server logs (such as IP
            address and browser type) for security and reliability. Your IP address is also used briefly to limit
            repeated form submissions.
          </li>
        </ul>
        <h2>How we use it</h2>
        <p>
          We use the information you provide only to respond to your enquiry, discuss a potential project and keep a
          record of our correspondence. We do not sell your information or use it for unrelated marketing.
        </p>
        <h2>Cookies</h2>
        <p>This website does not set advertising or analytics cookies.</p>
        <h2>Service providers</h2>
        <p>
          Form submissions are delivered to our inbox through an email delivery provider, and the site is served by a
          hosting provider. These providers process data on our behalf and only as needed to provide their service.
        </p>
        <h2>Retention</h2>
        <p>
          We keep enquiries for as long as needed to respond and manage any resulting relationship, then delete them
          when they are no longer required.
        </p>
        <h2>Your rights</h2>
        <p>
          You can ask us to access, correct or delete the personal information we hold about you by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>Changes</h2>
        <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
      </Prose>
    </>
  );
}
