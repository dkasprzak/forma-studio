import type { ReactNode } from 'react';

interface PageIntroProps {
  title: string;
  children: ReactNode;
}

/** Opening of an inner page: title on the left, one paragraph set lower right. */
export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <div className="shell grid-forma gap-y-8 pt-36 pb-16 md:pt-48 lg:pb-24">
      <h1 className="col-span-full type-title lg:col-span-9">{title}</h1>
      <div className="col-span-full type-lead text-lupek md:col-span-5 md:col-start-2 lg:col-span-5 lg:col-start-7">
        {children}
      </div>
    </div>
  );
}
