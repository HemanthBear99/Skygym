import { ArrowUpRight } from "lucide-react";
export function CTA({
  href,
  children,
  kind = "",
  click,
}: {
  href: string;
  children: string;
  kind?: string;
  click?: () => void;
}) {
  return (
    <a
      href={href}
      className={"btn " + kind}
      onClick={click}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--pull",
            (e.clientX - r.left - r.width / 2) * 0.04 + "px",
          );
        }
      }}
    >
      <span>{children}</span>
      <ArrowUpRight />
    </a>
  );
}
