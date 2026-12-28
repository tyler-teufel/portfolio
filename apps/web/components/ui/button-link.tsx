import type { ComponentProps } from "react";

const VARIANTS = {
  solid: "box-fill-chalk text-night hover:box-fill-cream",
  outline: "box-fill-royal box-line-chalk hover:box-fill-royal-deep",
} as const;

type ButtonLinkProps = Omit<ComponentProps<"a">, "className"> & {
  variant?: keyof typeof VARIANTS;
};

export function ButtonLink({ variant = "solid", ...props }: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={`pixel-box inline-block px-5 py-3.5 text-lg leading-tight font-semibold active:translate-y-0.5 ${VARIANTS[variant]}`}
    />
  );
}
