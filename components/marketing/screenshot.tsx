import Image from 'next/image';

/** Zrzut ekranu programu w ramce okna przeglądarki. Pliki: public/screens/<nazwa>.png (dane fikcyjne). */
export function Screenshot({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_30px_80px_-30px_rgba(124,58,237,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <Image
        src={`/screens/${name}.png`}
        alt={alt}
        width={1440}
        height={900}
        sizes="(min-width: 1024px) 640px, 100vw"
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        unoptimized
        className="h-auto w-full"
      />
    </figure>
  );
}
