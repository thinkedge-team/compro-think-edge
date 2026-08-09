import type { AnchorHTMLAttributes } from "react";

export function CtaLink({ className = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`button button-orange ${className}`} {...props}>{children}<span className="arrow">↗</span></a>;
}
