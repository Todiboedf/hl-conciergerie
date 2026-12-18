import { cn } from "@/lib/utils";

/**
 * Progression de l'estimation : quatre étapes nommées. L'étape en
 * cours est corail, les étapes passées sont bleues.
 */

export const DIAGNOSTIC_STEPS = [
  { index: 0, label: "Votre bien" },
  { index: 1, label: "Localisation" },
  { index: 2, label: "Équipements" },
  { index: 3, label: "Vos coordonnées" },
] as const;

interface DiagnosticProgressProps {
  currentStep: number;
  className?: string;
}

export function DiagnosticProgress({
  currentStep,
  className,
}: DiagnosticProgressProps) {
  const total = DIAGNOSTIC_STEPS.length;

  return (
    <div
      className={cn("w-full", className)}
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={currentStep + 1}
      aria-label={`Étape ${currentStep + 1} sur ${total}`}
    >
      <p className="mb-3 font-display text-sm font-semibold tracking-normal text-royal">
        Étape {currentStep + 1} sur {total}
      </p>

      <ol className="grid grid-cols-4 gap-2">
        {DIAGNOSTIC_STEPS.map((step) => {
          const isActive = step.index === currentStep;
          const isDone = step.index < currentStep;
          return (
            <li
              key={step.label}
              aria-current={isActive ? "step" : undefined}
              className="flex flex-col gap-2"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-1.5 rounded-full transition-colors duration-300",
                  isDone ? "bg-royal" : isActive ? "bg-corail" : "bg-ligne",
                )}
              />
              <span
                className={cn(
                  "hidden text-[13px] leading-tight sm:block",
                  isActive
                    ? "font-medium text-marine"
                    : isDone
                      ? "text-ardoise"
                      : "text-ardoise",
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
