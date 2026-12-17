import type { ResourceCategory } from "@/types/resource.types";

export function CategoryNavigation({
  categories,
}: {
  categories: readonly ResourceCategory[];
}) {
  return (
    <nav
      id="resource-categories"
      className="sticky top-1 z-10 mb-10 rounded-card border border-border-gold/40 bg-background/95 p-4 shadow-card backdrop-blur-md md:mb-16"
      aria-label="فئات الأدوات الرقمية"
    >
      <p className="mb-3 text-xs font-semibold text-muted-foreground">انتقل إلى فئة</p>
      <ul className="m-0 flex gap-2 overflow-x-auto p-0 pb-1 scrollbar-thin">
        {categories.map((category, index) => (
          <li key={category.id}>
            <a
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md border border-border px-3 text-sm font-bold text-foreground transition-colors hover:border-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary"
              href={`#category-${category.id}`}
            >
              <span className="font-english text-xs text-primary" aria-hidden="true">
                {index + 1}
              </span>
              {category.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
