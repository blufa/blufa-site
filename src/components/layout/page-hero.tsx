import Link from "next/link";

export function PageHero({
  crumb,
  title,
  description,
  img,
}: {
  crumb: string;
  title: string;
  description: string;
  img: string;
}) {
  return (
    <section className="relative overflow-hidden bg-blue text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,82,204,0.97)_0%,rgba(0,104,255,0.9)_45%,rgba(0,104,255,0.35)_100%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/mark-white.png"
        alt=""
        className="pointer-events-none absolute -bottom-[220px] -right-[140px] block h-[560px] w-[560px] opacity-[0.14]"
      />
      <div className="relative mx-auto flex min-h-[340px] max-w-[1320px] flex-col justify-end gap-5 px-5 py-12 nav:min-h-[480px] nav:px-8 nav:py-24">
        <span className="flex flex-wrap gap-2 text-[13px] text-pale">
          <Link href="/" className="text-pale no-underline hover:text-white">
            Accueil
          </Link>
          <span>/</span>
          <span className="font-semibold text-white">{crumb}</span>
        </span>
        <h1 className="m-0 max-w-[960px] text-[clamp(34px,8vw,72px)] font-bold leading-[1.02] tracking-tight text-white">
          {title}
        </h1>
        <p className="m-0 max-w-[720px] text-[clamp(17px,2vw,19px)] text-white">{description}</p>
      </div>
    </section>
  );
}
