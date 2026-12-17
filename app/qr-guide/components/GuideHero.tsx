import { ArrowLink } from "@/components/common/ArrowLink";

export function GuideHero() {
  return (
    <section className="overflow-hidden border-b border-border-gold/20 bg-background-secondary py-14 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-5">
        <p className="mb-4 text-xs font-bold tracking-widest text-primary">
          الدليل الرقمي لـ صَحِيفَة
        </p>
        <h1 className="mb-5 font-display text-display font-bold leading-tight tracking-tight text-foreground">
          الدفتر هو الأساس.
          <br />
          <span>والتقنية مساحة مساندة.</span>
        </h1>
        <p className="mb-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          اكتشف أدوات رقمية قد تساعدك على ممارسة ما تخطط له. احتفظ بالتخطيط
          والتأمل في دفتر صَحِيفَة، واستخدم التطبيقات كمكمّل لا كبديل.
        </p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-5">
          <ArrowLink href="#resource-categories">استكشف الأدوات</ArrowLink>
        </div>
        <div className="mt-8 flex items-center gap-3 border-t border-border pt-4 sm:mt-12">
          <span className="font-english text-xs font-bold text-primary" aria-hidden="true">
            01
          </span>
          <p className="mb-0 text-sm font-semibold text-foreground">
            خطّط على الورق. واستخدم التقنية عندما تخدم يومك.
          </p>
        </div>
      </div>
    </section>
  );
}
