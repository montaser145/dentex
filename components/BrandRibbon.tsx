import Image from "next/image";

// Server component (no client-only logic) to avoid hydration issues
// A unified ribbon that displays partner/publication logos on pill cards
// The card background visually matches Rectangle 371.svg while keeping it responsive

const logos = [
  {
    src: "/forbe-logo%201.svg",
    alt: "Forbes logo",
  },
  {
    src: "/pngegg%201.svg",
    alt: "Brand logo 1",
  },
  {
    src: "/pngegg%20(1)%201.svg",
    alt: "Brand logo 2",
  },
  {
    src: "/entrepreneur-logo%201.svg",
    alt: "Entrepreneur Magazine logo",
  },
  {
    src: "/sej-logo%201.svg",
    alt: "Search Engine Journal logo",
  },
];

function LogoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/9] w-36 sm:w-44 md:w-52 lg:w-56 xl:w-60 flex-shrink-0">
      {/* Background rectangle with soft shadow, taken from Rectangle 371.svg */}
      <Image
        src="/Rectangle%20371.svg"
        alt=""
        aria-hidden
        fill
        priority={false}
        sizes="(max-width: 640px) 9rem, (max-width: 1024px) 12rem, 15rem"
        className="pointer-events-none select-none object-contain"
      />

      {/* Centered logo */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center p-4 sm:p-6">
        <Image
          src={src}
          alt={alt}
          width={200}
          height={100}
          className="h-auto max-h-full w-auto max-w-full object-contain"
        />
      </div>
    </div>
  );
}

export default function BrandRibbon() {
  return (
    <section aria-label="brand-ribbon" className="w-full bg-white px-4 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-stretch gap-4 sm:gap-6 md:gap-8 overflow-x-auto py-2">
          {logos.map((logo) => (
            <LogoCard key={logo.src} src={logo.src} alt={logo.alt} />
          ))}
        </div>
      </div>
    </section>
  );
}