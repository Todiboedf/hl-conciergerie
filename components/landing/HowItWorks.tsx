import { SectionHeading } from "@/components/ui/SectionHeading";

interface Step {
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    title: "Vous nous présentez votre bien",
    description:
      "Nous venons le voir avec vous, sur place. Cette première visite est menée par l'un des fondateurs.",
  },
  {
    title: "Nous le préparons et le mettons en ligne",
    description:
      "Photos, annonce, diffusion sur les plateformes, prix ajustés au fil des saisons.",
  },
  {
    title: "Vous percevez vos revenus",
    description:
      "Chaque mois, vos revenus sont reversés avec un relevé détaillé\u00A0: séjours, montants, interventions.",
  },
];

/** Le parcours du propriétaire, dans l'ordre où il le vit. */
export function HowItWorks() {
  return (
    <section className="bg-sable">
      <div className="conteneur section-y flex flex-col gap-[clamp(32px,4vw,52px)]">
        <SectionHeading
          eyebrow="Comment ça marche"
          title="Votre parcours, en trois temps"
          className="max-w-[640px]"
        />
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3.5 rounded-[22px] bg-white px-7 py-[30px]"
            >
              <span
                aria-hidden="true"
                className="flex size-[46px] items-center justify-center rounded-full bg-royal font-display text-[19px] text-white"
              >
                {index + 1}
              </span>
              <h3 className="text-[21px] leading-tight">{step.title}</h3>
              <p className="text-base text-ardoise">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
