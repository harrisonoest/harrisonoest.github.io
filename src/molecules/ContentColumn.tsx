import { ReactNode, CSSProperties } from "react";

interface ContentColumnProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}

export function ContentColumn({ children, style, className }: ContentColumnProps) {
  return (
    <section className={className ? `section ${className}` : "section"} style={style}>
      {children}
    </section>
  );
}
