import type { FAQItem } from "@/lib/types";

interface FaqGridProps {
  items: FAQItem[];
  /** Fond des cartes : blanc sur sable, sable sur crème. */
  card?: "blanc" | "sable";
}

/**
 * Questions et réponses toutes visibles, en cartes. Pas d'accordéon :
 * les réponses sont courtes et gagnent à être lues d'un coup d'œil.
 * Ajoute les données structurées FAQPage pour les moteurs de recherche.
 */
export function FaqGrid({ items, card = "blanc" }: FaqGridProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
        {items.map((item) => (
          <div
            key={item.question}
            className={
              card === "blanc"
                ? "flex flex-col gap-2 rounded-[20px] bg-white px-7 py-[26px]"
                : "flex flex-col gap-2 rounded-[20px] bg-sable px-7 py-[26px]"
            }
          >
            <dt className="font-display text-[18.5px] leading-[1.3]">
              {item.question}
            </dt>
            <dd className="text-base text-ardoise">{item.answer}</dd>
          </div>
        ))}
      </dl>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
