import type { Metadata } from "next";
import { Eye, HeartHandshake, Home, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTAFinal } from "@/components/landing/CTAFinal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos · Une conciergerie niçoise",
  description:
    "Cap Rivage est une conciergerie niçoise fondée par Guillaume Haas et Luis-Henry Lietaer\u00A0: une petite équipe sur place, des comptes clairs, le cadre légal respecté.",
  alternates: { canonical: "/a-propos" },
};

interface Founder {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

const FOUNDERS: Founder[] = [
  {
    initials: "GH",
    name: "Guillaume Haas",
    role: "Cofondateur · outils et tarifs",
    bio: "Guillaume s'occupe des outils de la maison\u00A0: annonces, prix, relevés, estimation en ligne. Il veille à ce que chaque propriétaire sache où en est son bien.",
  },
  {
    initials: "LL",
    name: "Luis-Henry Lietaer",
    role: "Cofondateur · terrain et propriétaires",
    bio: "Luis-Henry est votre interlocuteur à Nice. Il mène les visites, coordonne l'accueil des voyageurs, le ménage et les artisans.",
  },
];

interface Principle {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PRINCIPLES: Principle[] = [
  {
    icon: Home,
    title: "Peu de biens, bien suivis",
    description:
      "Nous ne prenons que les biens que nous pouvons suivre correctement. Pas de volume à tout prix.",
  },
  {
    icon: Eye,
    title: "Tout est visible",
    description:
      "Tarifs, calendrier, dépenses, avis\u00A0: vous voyez tout, chaque mois.",
  },
  {
    icon: MapPin,
    title: "Sur place",
    description:
      "Notre équipe terrain est à Nice. Quand il faut se déplacer, nous y allons.",
  },
  {
    icon: HeartHandshake,
    title: "Le respect",
    description:
      "Du propriétaire, du voyageur, du bien et du voisinage. Les quatre comptent.",
  },
];

const LEGAL_POINTS: { title: string; description: string }[] = [
  {
    title: "Enregistrement en mairie",
    description:
      "Avant toute mise en ligne, nous vérifions avec vous que le bien a son numéro d'enregistrement et qu'il figure sur chaque annonce.",
  },
  {
    title: "Résidence principale",
    description:
      "Si le bien est votre résidence principale, nous suivons le nombre de nuits louées pour rester sous le plafond annuel fixé par la ville.",
  },
  {
    title: "Taxe de séjour",
    description:
      "Nous veillons à ce que la taxe de séjour soit collectée et reversée pour chaque séjour.",
  },
  {
    title: "Copropriété et assurance",
    description:
      "Nous vérifions avec vous que le règlement de copropriété autorise la location courte durée et que le bien est correctement assuré.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une conciergerie niçoise, tenue par ses fondateurs"
        intro={`${SITE.name} gère des locations courte durée à Nice. Nous sommes une petite équipe\u00A0: vous savez toujours à qui vous parlez.`}
      />

      <section className="bg-creme">
        <div className="conteneur section-y grid gap-x-[clamp(32px,6vw,88px)] gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <SectionHeading eyebrow="Notre histoire" title="D'où vient Cap Rivage" />
          <div className="flex max-w-[640px] flex-col gap-5 text-ardoise">
            <p>
              {SITE.name}{" "}est née de l&apos;amitié de ses deux fondateurs,
              Guillaume Haas et Luis-Henry Lietaer. Tous deux ont grandi au
              contact de l&apos;immobilier.
            </p>
            <p>
              En regardant le marché niçois de la location courte durée, ils
              ont fait le même constat. D&apos;un côté, des plateformes qui
              gèrent à distance, sans attention réelle aux biens. De
              l&apos;autre, des acteurs locaux sérieux mais peu outillés.
            </p>
            <p>
              {SITE.name}{" "}veut tenir les deux&nbsp;: la proximité d&apos;une
              conciergerie de quartier, et des outils modernes pour les
              annonces, les prix et le suivi.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sable">
        <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
          <SectionHeading
            eyebrow="L'équipe"
            title="Deux fondateurs, deux rôles"
            intro="Deux regards qui se complètent&nbsp;: l'un sur les outils, l'autre sur le terrain."
          />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
            {FOUNDERS.map((founder) => (
              <li
                key={founder.name}
                className="flex flex-col gap-4 rounded-3xl bg-white p-[clamp(24px,3vw,36px)]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-full bg-royal font-display text-xl text-white"
                >
                  {founder.initials}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[22px] leading-tight">{founder.name}</h3>
                  <p className="text-[15px] font-medium text-royal">
                    {founder.role}
                  </p>
                </div>
                <p className="text-base text-ardoise">{founder.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-creme">
        <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
          <SectionHeading eyebrow="Nos principes" title="Comment nous travaillons" />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-[clamp(24px,3vw,40px)]">
            {PRINCIPLES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex flex-col gap-3">
                <Icon
                  aria-hidden="true"
                  size={38}
                  strokeWidth={1.6}
                  className="text-royal"
                />
                <h3 className="text-xl leading-tight">{title}</h3>
                <p className="text-base text-ardoise">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sable">
        <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
          <SectionHeading
            eyebrow="Cadre légal"
            title="La réglementation, sans raccourci"
            intro="Nice encadre de près la location courte durée. Nous vérifions chaque point avec vous avant de démarrer."
          />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
            {LEGAL_POINTS.map((point) => (
              <li
                key={point.title}
                className="flex flex-col gap-2 rounded-[20px] bg-white px-7 py-[26px]"
              >
                <h3 className="text-[18.5px] leading-[1.3]">{point.title}</h3>
                <p className="text-base text-ardoise">{point.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTAFinal previous="sable" />
    </>
  );
}
