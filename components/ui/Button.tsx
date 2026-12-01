import { cn } from "@/lib/utils";
import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold uppercase tracking-[0.1em] " +
  "border transition-[transform,color,border-color] duration-300 ease-out-expo active:scale-[0.97] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, { root: string; sweep: string }> = {
  primary: { root: "border-ink bg-ink text-paper hover:text-ink", sweep: "bg-paper" },
  outline: { root: "border-ink text-ink hover:text-paper", sweep: "bg-ink" },
  light: { root: "border-paper bg-paper text-ink hover:text-paper", sweep: "bg-ink" },
  ghost: { root: "border-transparent text-ink hover:bg-ink/5", sweep: "hidden" },
};

const sizes: Record<Size, string> = {
  sm: "h-9 rounded-lg px-4 text-[11px]",
  md: "h-12 px-6 text-xs",
  lg: "h-14 px-8 text-[13px]",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(base, variants[variant].root, sizes[size], className);

/** The fill that sweeps up from the bottom on hover. */
const Sweep = ({ variant }: { variant: Variant }) => (
  <span
    aria-hidden
    className={cn(
      "absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-out-expo group-hover:translate-y-0",
      variants[variant].sweep
    )}
  />
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...props}>
      <Sweep variant={variant} />
      {children}
    </button>
  )
);
Button.displayName = "Button";

type ButtonLinkProps = React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ className, children, variant = "primary", size = "md", ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      <Sweep variant={variant} />
      {children}
    </Link>
  );
}

export default Button;
