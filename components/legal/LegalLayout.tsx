import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdate: string;
  intro?: ReactNode;
  children: ReactNode;
}

const OTHER_DOCUMENTS = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
  { label: "Conditions générales de service", href: "/cgv" },
];

/**
 * Gabarit des pages légales (mentions, confidentialité, conditions
 * générales) : colonne de lecture étroite sur fond crème, sections
 * numérotées, renvois entre documents en bas de page.
 */
export function LegalLayout({
  eyebrow,
  title,
  lastUpdate,
  intro,
  children,
}: LegalLayoutProps) {
  return (
    <section className="bg-creme">
      <div className="conteneur section-y">
        <div className="mx-auto max-w-[760px]">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} />
          <p className="mt-5 text-sm text-ardoise">
            Dernière mise à jour&nbsp;: {lastUpdate}
          </p>

          {intro && (
            <p className="mt-8 text-[17px] leading-[1.7] text-ardoise">
              {intro}
            </p>
          )}

          <div className="legal-body mt-10 border-t border-ligne pt-10">
            {children}
          </div>

          <nav
            aria-label="Autres documents"
            className="mt-16 border-t border-ligne pt-8"
          >
            <p className="surtitre">Autres documents</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              {OTHER_DOCUMENTS.map((doc) => (
                <li key={doc.href}>
                  <Link
                    href={doc.href}
                    className="text-royal underline underline-offset-4 hover:text-marine"
                  >
                    {doc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

interface LegalSectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

/** Section numérotée d'un document légal, à placer dans `LegalLayout`. */
export function LegalSection({ number, title, children }: LegalSectionProps) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="flex items-baseline gap-3 text-[clamp(1.25rem,2.2vw,1.625rem)] leading-tight">
        <span className="text-royal">{number}</span>
        <span>{title}</span>
      </h2>
      <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-ardoise">
        {children}
      </div>
    </section>
  );
}
