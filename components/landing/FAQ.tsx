import Link from "next/link";
import { FaqGrid } from "@/components/ui/FaqGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_FAQ } from "@/lib/faq";

/** Les quatre questions qu'on nous pose en premier. */
export function FAQ() {
  return (
    <section id="questions" className="bg-sable">
      <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
        <SectionHeading
          eyebrow="Questions fréquentes"
          title="Vos questions, nos réponses"
        />
        <FaqGrid items={HOME_FAQ} />
        <p className="text-base text-ardoise">
          Une autre question&nbsp;?{" "}
          <Link
            href="/contact"
            className="font-medium text-royal underline underline-offset-4 hover:text-marine"
          >
            Nous répondons personnellement sous 24 heures.
          </Link>
        </p>
      </div>
    </section>
  );
}
