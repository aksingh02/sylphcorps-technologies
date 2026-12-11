import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Prose from "@/components/layout/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the SYLPHCORPS TECHNOLOGIES website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Use" intro="Last updated: December 2026" />
      <Prose>
        <p>
          These terms apply to your use of <a href={site.url}>tech.sylphcorps.com</a>. By using the website you agree to
          them. Any project work is governed by a separate written agreement.
        </p>
        <h2>Website content</h2>
        <p>
          Content on this website is provided for general information about our services. Projects shown in the
          &ldquo;Selected Work&rdquo; section are clearly labelled concept projects created by us to demonstrate our
          capabilities; they do not represent client engagements or results.
        </p>
        <h2>Intellectual property</h2>
        <p>
          The {site.name} name, logo, design and original content on this site belong to us. Third-party names and
          technologies mentioned are trademarks of their respective owners, and their mention does not imply any
          partnership or endorsement.
        </p>
        <h2>Acceptable use</h2>
        <ul>
          <li>Do not attempt to disrupt, overload or gain unauthorised access to the website.</li>
          <li>Do not use the contact form to send spam or unlawful content.</li>
        </ul>
        <h2>No warranty</h2>
        <p>
          The website is provided &ldquo;as is&rdquo;. We work to keep it accurate and available but cannot guarantee
          it will always be error-free or uninterrupted.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </Prose>
    </>
  );
}
