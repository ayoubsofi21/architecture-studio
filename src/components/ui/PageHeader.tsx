import { Star } from './Star.tsx';

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="zellige-lines border-b border-sand pt-36 pb-16 md:pt-52 md:pb-24">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="text-5xl leading-[1.05] font-light sm:text-6xl lg:col-span-7 lg:text-8xl">{title}</h1>
        <div className="max-w-sm lg:col-span-4 lg:col-start-9">
          <Star className="mb-4 size-6 text-terracotta" />
          <p className="text-lg text-stone">{intro}</p>
        </div>
      </div>
    </header>
  );
}
