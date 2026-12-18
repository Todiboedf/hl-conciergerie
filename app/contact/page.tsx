import type { Metadata } from "next";
import { CalendarCheck, Clock, Mail, MapPin, ThumbsUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · Parlons de votre bien",
  description:
    "Écrivez à Cap Rivage\u00A0: nous répondons personnellement à chaque propriétaire niçois sous 24 heures, sans engagement.",
  alternates: { canonical: "/contact" },
};

const ASSURANCES: { icon: LucideIcon; label: string }[] = [
  { icon: Clock, label: "Réponse personnelle sous 24 heures" },
  { icon: CalendarCheck, label: "Rendez-vous sur place ou en visio" },
  { icon: ThumbsUp, label: "Aucun engagement à ce stade" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre bien"
        intro="Dites-nous en quelques mots ce qui vous amène. L'un des fondateurs vous répond personnellement sous 24 heures."
      />

      <section className="bg-creme">
        <div className="conteneur section-y grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5">
            <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
              Écrivez-nous
            </h2>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 rounded-3xl bg-sable p-[clamp(24px,3vw,32px)]">
              <h2 className="text-xl leading-tight">Nous joindre directement</h2>
              <ul className="flex flex-col gap-3 text-base">
                <li className="flex items-start gap-3">
                  <Mail
                    aria-hidden="true"
                    size={22}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-royal"
                  />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-royal underline underline-offset-4 hover:text-marine"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    size={22}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-royal"
                  />
                  <span>{SITE.city}</span>
                </li>
              </ul>
              <ul className="mt-1 flex flex-col gap-3 border-t border-ligne pt-4 text-[15.5px] text-ardoise">
                {ASSURANCES.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon
                      aria-hidden="true"
                      size={20}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-royal"
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sur-bleu flex flex-col gap-3 rounded-3xl bg-royal p-[clamp(24px,3vw,32px)] text-white">
              <h2 className="text-xl leading-tight">
                Avant de nous écrire, une estimation&nbsp;?
              </h2>
              <p className="text-[15.5px] text-brume">
                En deux minutes, notre outil vous donne une première idée du
                revenu que votre bien peut générer à Nice.
              </p>
              <PremiumButton
                href="/diagnostic"
                withArrow
                className="mt-2 self-start"
              >
                Lancer mon estimation
              </PremiumButton>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
