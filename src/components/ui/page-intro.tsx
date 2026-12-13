import type { ReactNode } from 'react';

interface PageIntroProps {
  title: string;
  children: ReactNode;
}

/** Opening of an inner page: title on the left, one paragraph on the right. */
export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <div className="shell grid-forma items-end gap-y-8 pt-36 pb-16 md:pt-48 lg:pb-24">
      <h1 className="col-span-full type-title lg:col-span-6">{title}</h1>
      <div className="col-span-full max-w-[48ch] type-lead text-lupek lg:col-span-6 lg:col-start-7">
        {children}
      </div>
    </div>
  );
}
