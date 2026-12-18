import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";
type Surface = "clair" | "bleu";

interface BaseProps {
  children: ReactNode;
  /**
   * `primary` : l'action principale, en corail avec texte marine.
   * `secondary` : contour. `ghost` : lien souligné au survol.
   */
  variant?: Variant;
  size?: Size;
  /** Fond qui porte le bouton. Change le contour et le texte des variantes secondaires. */
  surface?: Surface;
  /** Ajoute une flèche vers la droite après le libellé. */
  withArrow?: boolean;
  className?: string;
}

interface ButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> {
  href?: undefined;
}

interface LinkProps extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
}

type PremiumButtonProps = ButtonProps | LinkProps;

const SIZE_CLASS: Record<Size, string> = {
  sm: "min-h-[46px] px-[22px] text-[15px] font-semibold",
  md: "min-h-[50px] px-6 text-[15px] font-semibold",
  lg: "min-h-[54px] px-7 text-base font-bold",
};

const BASE_CLASS =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-display tracking-normal text-center cursor-pointer select-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

function variantClass(variant: Variant, surface: Surface): string {
  switch (variant) {
    case "primary":
      return "bg-corail text-marine hover:bg-corail-fonce";
    case "secondary":
      return surface === "bleu"
        ? "border-[1.5px] border-brume/60 text-white hover:border-white hover:bg-white hover:text-royal"
        : "border-[1.5px] border-royal text-royal hover:bg-royal hover:text-white";
    case "ghost":
      return surface === "bleu"
        ? "text-white underline-offset-4 hover:underline"
        : "text-royal underline-offset-4 hover:underline";
  }
}

/**
 * Bouton pilule du site. Rend un lien Next quand `href` est fourni,
 * un `<button>` sinon.
 */
export function PremiumButton(props: PremiumButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    surface = "clair",
    withArrow = false,
    className,
  } = props;

  const classes = cn(
    BASE_CLASS,
    SIZE_CLASS[size],
    variantClass(variant, surface),
    className,
  );

  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          size={size === "lg" ? 20 : 18}
          strokeWidth={2}
          className="shrink-0"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const {
    children: _children,
    variant: _variant,
    size: _size,
    surface: _surface,
    withArrow: _withArrow,
    className: _className,
    href: _href,
    ...buttonProps
  } = props;
  void _children;
  void _variant;
  void _size;
  void _surface;
  void _withArrow;
  void _className;
  void _href;

  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
