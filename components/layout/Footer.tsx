import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { footerNavigation } from "@/help_data/company/navigation.data";

export function Footer() {
  return (
    <footer className="border-t border-border-gold/40 bg-background-secondary py-12 text-foreground">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-5 gap-y-8 px-4 pb-10 sm:grid-cols-2 sm:px-5 lg:grid-cols-[1.1fr_0.7fr_1.2fr] lg:gap-12">
        <div>
          <Link className="inline-flex" href="/" aria-label="صَحِيفَة — الرئيسية">
            <Logo compact />
          </Link>
          <p className="mb-1 mt-3 font-display text-lg font-bold text-primary-light">اقرأ • خطّط • أَنْشِئ</p>
          <span className="text-sm text-foreground">بإيقاع هادئ، وباتجاه واضح.</span>
        </div>
        <nav className="grid justify-items-start gap-3" aria-label="روابط الموقع">
          <p className="mb-0 text-xs font-bold text-primary">استكشف</p>
          {footerNavigation.map((item) => (
            <Link
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="mb-0 max-w-xs text-sm leading-7 text-foreground sm:col-span-2 lg:col-span-1">
          مساحة عربية للقراءة والتنظيم، تجمع المعرفة بالأعمال اليومية دون ازدحام.
        </p>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-border px-4 pt-4 text-xs text-foreground sm:flex-row sm:justify-between sm:px-5">
        <span>© صَحِيفَة — SAHEEFA</span>
        <span>صُنع للمعرفة والاتزان والاستمرارية.</span>
      </div>
    </footer>
  );
}
