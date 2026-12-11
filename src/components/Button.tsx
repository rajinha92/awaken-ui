import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

export type ButtonVariant = "outline" | "solid" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleProps {
  tone?: Tone;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Attributes that style any element as a button — use with next/link:
 * <Link href="/x" {...buttonAttrs({ variant: "solid" })}>Go</Link>
 */
export function buttonAttrs({ tone = "system", variant = "outline", size = "md", className }: ButtonStyleProps = {}) {
  return {
    "data-tone": tone,
    "data-variant": variant,
    "data-size": size,
    className: cx("aw-btn", className),
  } as const;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleProps {}

/** Chamfered HUD button. Variants: outline (default), solid, ghost. */
export function Button({ tone, variant, size, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} {...buttonAttrs({ tone, variant, size, className })} {...rest} />;
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonStyleProps {}

/** A plain <a> styled as a Button. */
export function ButtonLink({ tone, variant, size, className, ...rest }: ButtonLinkProps) {
  return <a {...buttonAttrs({ tone, variant, size, className })} {...rest} />;
}
