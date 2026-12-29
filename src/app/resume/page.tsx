import type { Metadata } from "next";
import PageHead from "@/components/page-head";
import ResumeGate from "@/components/resume-gate";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Download Hassan Benadardor's résumé.",
  alternates: { canonical: "/resume" },
  // a gate page has nothing for search engines to index
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  // inlined at build time; the secret key is checked at request time by /api/resume
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const configured = Boolean(siteKey);

  return (
    <>
      <PageHead title="Résumé" intro="My full work history, skills and education in one PDF." />
      <section className="wrap band">
        <div className="max-w-xl border-2 border-ink p-6 md:p-8">
          {configured ? (
            <ResumeGate siteKey={siteKey!} />
          ) : (
            <p className="leading-relaxed">
              The résumé download is not available right now. Please reach out through the contact page instead.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
