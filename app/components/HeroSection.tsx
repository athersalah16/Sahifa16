import { ArrowLink } from "@/components/common/ArrowLink";
import { Logo } from "@/components/common/Logo";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-16 md:min-h-[calc(100vh-5rem)] md:py-20">
      <div className="absolute inset-y-0 start-0 w-px bg-border-gold/30" aria-hidden="true" />
      <div className="absolute end-[8%] top-16 size-44 rounded-full border border-border-gold/20" aria-hidden="true" />
      <div className="absolute end-[11%] top-24 size-32 rounded-full border border-border-gold/10" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-4 sm:px-5 md:min-h-140 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
        <div className="max-w-2xl pb-0 md:pb-8">
          <p className="mb-4 text-xs font-bold tracking-widest text-primary">
            معرفة • قراءة • تنظيم
          </p>
          <h1 className="mb-5 font-display text-display font-bold tracking-tight text-foreground">
            صحيفة المعرفة
            <br />
            <span className="text-primary">وصرح الحياة الهادئة.</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-8 text-foreground sm:text-lg">
            مساحة عربية للقراءة والتنظيم، تجعل المعرفة والعادات والعبادات والعمل
            وأوقات الراحة في دفتر واحد يجمعها بهدوء ووضوح.
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-5">
            <ArrowLink href="#notebook">اكتشف الدفتر</ArrowLink>
            <ArrowLink href="/qr-guide" secondary>
              اقرأ الدليل
            </ArrowLink>
          </div>
          <div className="mt-8 flex items-center gap-3 sm:mt-12">
            <span className="h-px w-9 bg-gold" aria-hidden="true" />
            <p className="mb-0 font-english text-xs font-semibold tracking-[0.16em] text-foreground">
              READ <span className="px-1 text-primary">•</span> PLAN
              <span className="px-1 text-primary">•</span> BUILD
            </p>
          </div>
        </div>
        <div
          className="relative isolate grid  place-items-center md:min-h-124"
          role="img"
          aria-label="تصميم توضيحي لدفتر صَحِيفَة"
        >
          <div className="absolute -z-10 size-[92vw]  md:min-h-100 rounded-full border border-sky/20 before:absolute before:inset-5 before:rounded-full before:border before:border-sky/15 before:content-[''] after:absolute after:inset-10 after:rounded-full after:border after:border-sky/15 after:content-['']" />
          <div className="relative flex aspect-[0.72] w-60 max-w-[66vw] flex-col items-center justify-center overflow-hidden rounded-md border border-border-gold bg-deep-brown px-5 shadow-elevated sm:w-72">
            <div className="absolute inset-y-5 inset-s-5 w-px bg-primary/20" />
            <div className="absolute top-6 h-px w-16 bg-primary" />
            <div className="w-52">
              <Logo />
            </div>
            <span className="my-5 h-px w-16 bg-primary" />
            <p className="mb-2 text-sm tracking-wide text-warm-white">٩٠ يوماً من المعرفة والاستمرارية</p>
            <p className="mb-0 font-english text-[0.5rem] tracking-[0.16em] text-primary-light">
              READ • PLAN • BUILD
            </p>
          </div>
          <div className="absolute bottom-4 flex items-center gap-3 text-xs text-foreground sm:bottom-6">
            <span>دفتر ورقي</span>
            <span className="h-px w-5 bg-gold" aria-hidden="true" />
            <span>مساحة ليومك</span>
          </div>
        </div>
      </div>
      <a
        className="mx-auto mt-2 flex w-fit items-center justify-center gap-3 text-xs text-foreground md:mt-6"
        href="#introduction"
      >
        <span>اكتشف صَحِيفَة</span>
        <span className="text-primary" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
