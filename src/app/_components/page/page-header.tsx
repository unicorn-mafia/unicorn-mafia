import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

/** Page title on the left half, intro on the right, on the tile grid. */
export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="grid gap-8 pt-8 md:pt-16 wide:grid-cols-2 wide:items-end wide:gap-4">
      <h1 className="bit-xl">{title}</h1>
      {children && (
        <div className="grid gap-4 text-lg leading-6 md:text-xl md:leading-8">
          {children}
        </div>
      )}
    </header>
  );
}
