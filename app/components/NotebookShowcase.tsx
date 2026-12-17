import { ArrowLink } from "@/components/common/ArrowLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { notebook } from "@/help_data/company/notebook.data";
import { Logo } from "@/components/common/Logo";

export function NotebookShowcase() {
  return (
    <section id="notebook" className="border-t border-border-gold/20 bg-background py-16 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-5 md:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            className="mb-5"
            eyebrow="أداة ورقية لحياة متوازنة"
            title={notebook.name}
            description={notebook.description}
          />
          <p className="mb-3 inline-block rounded-md border border-border-gold/50 bg-surface px-4 py-2 font-bold text-primary">
            {notebook.duration}
          </p>
          <p className="mb-7 leading-8 text-foreground">
            ليس المطلوب أن تملأ كل صفحة، بل أن تجد مساحة واضحة لما تريد أن
            تمنحه وقتك واهتمامك.
          </p>
          <ArrowLink href="/qr-guide">تعرّف على طريقة الاستخدام</ArrowLink>
        </div>
        <div className="relative grid min-h-92 place-items-center overflow-hidden rounded-card border border-border-gold/30 bg-surface sm:min-h-[26rem]" aria-hidden="true">
          <div className="absolute size-68 rounded-full border border-border-gold/15" />
          <div className="relative flex aspect-[0.73] w-52 flex-col items-center justify-center rounded-md border border-border-gold bg-deep-brown px-5 shadow-elevated sm:w-56">
            <div className="absolute inset-y-5 inset-s-5 w-px bg-primary/20" />
            <div className="w-44"><Logo /></div>
            <span className="my-4 h-px w-12 bg-primary" />
            <span className="text-xs text-primary-light">٩٠ يوماً</span>
          </div>
          <span className="absolute bottom-5 inset-s-5 text-xs text-foreground">
            خطوة صغيرة، كل يوم.
          </span>
        </div>
      </div>
    </section>
  );
}
