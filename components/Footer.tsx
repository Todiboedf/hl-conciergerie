import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { PACKS } from "@/lib/packs";
import { SITE } from "@/lib/site";

const HOUSE_LINKS = [
  { label: "Estimation gratuite", href: "/diagnostic" },
  { label: "Notre histoire", href: "/a-propos" },
  { label: "Questions fréquentes", href: "/#questions" },
  { label: "Nous contacter", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Conditions générales", href: "/cgv" },
];

const COLUMN_TITLE_CLASS =
  "mb-1 font-display text-sm tracking-[0.08em] text-white uppercase";
const COLUMN_LINK_CLASS =
  "py-1 text-brume/85 transition-colors duration-200 hover:text-white";

/** Pied de page marine : logo, formules, liens utiles, contact. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="sur-bleu bg-marine text-brume/85">
      <div className="conteneur flex flex-col gap-9 pt-[clamp(2.5rem,5vw,4rem)] pb-7">
        <div className="flex flex-wrap gap-[clamp(2rem,5vw,4.5rem)]">
          <div className="flex flex-[2_1_300px] flex-col gap-4">
            <Link
              href="/"
              aria-label={`${SITE.name}, retour à l'accueil`}
              className="self-start"
            >
              <Logo surface="bleu" />
            </Link>
            <p className="max-w-[340px] text-[15.5px]">{SITE.tagline}</p>
          </div>

          <nav
            aria-label="Formules"
            className="flex flex-[1_1_160px] flex-col gap-2.5 text-[15.5px]"
          >
            <p className={COLUMN_TITLE_CLASS}>Formules</p>
            {PACKS.map((pack) => (
              <Link
                key={pack.id}
                href={`/services#${pack.id}`}
                className={COLUMN_LINK_CLASS}
              >
                {pack.name}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="La maison"
            className="flex flex-[1_1_160px] flex-col gap-2.5 text-[15.5px]"
          >
            <p className={COLUMN_TITLE_CLASS}>La maison</p>
            {HOUSE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={COLUMN_LINK_CLASS}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-[1_1_220px] flex-col gap-2.5 text-[15.5px]">
            <p className={COLUMN_TITLE_CLASS}>Contact</p>
            <p className="py-1">{SITE.city}</p>
            <a
              href={`mailto:${SITE.email}`}
              className={`${COLUMN_LINK_CLASS} break-all`}
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm">
          <p>
            © {year} {SITE.legalName}. {SITE.legalStatus}.
          </p>
          <nav
            aria-label="Informations légales"
            className="flex flex-wrap gap-x-6 gap-y-1"
          >
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-block py-1 text-brume/75 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
