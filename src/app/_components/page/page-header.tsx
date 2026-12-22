import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** One line under the title. */
  children?: ReactNode;
  /** Button on the right of the intro, or under it on phones. */
  action?: ReactNode;
}

export default function PageHeader({
  title,
  children,
  action,
}: PageHeaderProps) {
  return (
    <header>
      <h1 className="bit text-[44px]/[42px] tab:text-[64px]/[60px]">{title}</h1>
      {(children || action) && (
        <div className="mt-6 flex flex-col items-start justify-between gap-6 text-lg/7 text-soft tab:flex-row tab:text-xl/[30px]">
          <div className="max-w-[40em]">{children}</div>
          {action}
        </div>
      )}
    </header>
  );
}
