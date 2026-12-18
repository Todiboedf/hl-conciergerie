import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Cap Rivage\u00A0: éditeur, hébergement, propriété intellectuelle et droit applicable.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: false },
};

export default function MentionsLegalesPage() {
  return (
    <LegalLayout
      eyebrow="Informations légales"
      title="Mentions légales"
      lastUpdate="décembre 2026"
      intro={
        <>
          Les présentes mentions légales sont conformes aux articles 6-III et 19 de la loi n°&nbsp;2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique, dite LCEN. Elles s&apos;appliquent à l&apos;ensemble des visiteurs du site {SITE.domain}.
        </>
      }
    >
      <LegalSection number="1." title="Éditeur du site">
        <p>
          Le site <strong>{SITE.domain}</strong> est édité par{" "}
          <strong>HL Group</strong>, société en cours d&apos;immatriculation,
          dont le siège sera situé à Nice (Alpes-Maritimes, France).
        </p>
        <p>
          Les numéros d&apos;immatriculation (RCS, SIRET, TVA
          intracommunautaire) seront publiés sur cette page dès la fin des
          formalités.
        </p>
        <p>
          Activité&nbsp;: conciergerie et gestion de locations courte durée à
          Nice, sous l&apos;enseigne commerciale <strong>Cap Rivage</strong>.
        </p>
      </LegalSection>

      <LegalSection number="2." title="Directeur de la publication">
        <p>
          Le directeur de la publication du site est M. Guillaume Haas,
          co-fondateur. Toute demande
          relative au contenu du site peut être adressée à&nbsp;:{" "}
          <a
            href={`mailto:${SITE.email}`}
          >
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection number="3." title="Hébergeur">
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, dont le siège
          social est situé au 340 S Lemon Ave #4133, Walnut (Californie,
          91789), États-Unis. Vercel assure l&apos;hébergement infrastructure
          du site via son réseau de distribution de contenu (CDN) mondial.
        </p>
        <p>
          Contact Vercel&nbsp;:{" "}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            vercel.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection number="4." title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des éléments composant le site {SITE.domain}{" "}
          (textes, images, graphismes, logo, icônes,
          typographies, architecture, mise en page, code source) est la
          propriété exclusive de HL Group ou de ses partenaires ayant
          consenti une licence. Ces éléments sont protégés par le droit
          français et international relatif à la propriété intellectuelle.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication ou
          adaptation, partielle ou totale, des éléments du site, par quelque
          procédé que ce soit, est interdite sans autorisation écrite
          préalable de HL Group. Toute exploitation non autorisée du
          site ou de l&apos;un de ses éléments est constitutive d&apos;une
          contrefaçon sanctionnée par les articles L.335-2 et suivants du
          Code de la propriété intellectuelle.
        </p>
        <p>
          Crédits&nbsp;: photographie de la baie des Anges par 35MM North,
          diffusée sur Unsplash. Polices Montserrat et Inter, sous licence
          SIL Open Font License.
        </p>
      </LegalSection>

      <LegalSection number="5." title="Liens hypertextes">
        <p>
          Le site peut contenir des liens hypertextes vers des sites tiers
          édités ou gérés par des personnes autres que HL Group. HL Group n&apos;exerce aucun contrôle sur ces sites et décline toute
          responsabilité quant à leur contenu, leur disponibilité ou toute
          utilisation qui en serait faite.
        </p>
        <p>
          La création d&apos;un lien hypertexte pointant vers le site{" "}
          {SITE.domain}{" "}est soumise à l&apos;accord préalable et écrit
          de HL Group.
        </p>
      </LegalSection>

      <LegalSection number="6." title="Données personnelles et cookies">
        <p>
          Les données personnelles collectées via le site sont traitées
          conformément à la politique de confidentialité accessible sur la
          page dédiée. Pour toute question relative à vos données, vous
          pouvez consulter notre{" "}
          <a
            href="/confidentialite"
          >
            politique de confidentialité
          </a>{" "}
          ou nous écrire à {SITE.email}.
        </p>
      </LegalSection>

      <LegalSection number="7." title="Responsabilité">
        <p>
          HL Group s&apos;efforce d&apos;assurer au mieux de ses
          possibilités l&apos;exactitude et la mise à jour des informations
          diffusées sur son site, dont elle se réserve le droit de corriger,
          à tout moment et sans préavis, le contenu. Toutefois, HL Group
          ne peut garantir l&apos;exactitude, la précision ou
          l&apos;exhaustivité des informations mises à disposition sur son
          site.
        </p>
        <p>
          Les informations relatives aux estimations de rendement, aux
          données de marché et aux prestations des formules Cap Rivage sont
          fournies à titre indicatif et ne constituent en aucun cas une
          promesse contractuelle. Tout engagement formel est régi par un
          mandat de gestion signé entre le propriétaire et HL Group.
        </p>
      </LegalSection>

      <LegalSection number="8." title="Droit applicable et juridiction compétente">
        <p>
          Les présentes mentions légales sont régies par le droit français.
          En cas de litige et à défaut de résolution amiable, les tribunaux
          compétents de Nice seront seuls compétents pour connaître de tout
          différend relatif à l&apos;interprétation ou à l&apos;exécution
          des présentes.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
