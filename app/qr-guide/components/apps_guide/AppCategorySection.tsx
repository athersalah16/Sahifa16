import type { ResourceCategory } from "@/types/resource.types";
import { AppCard } from "@/app/qr-guide/components/apps_guide/AppCard";
import CategoryHeaderSection from "./CategoryHeaderSection";


type Props = {
  category: ResourceCategory;
  index: number;
};  

export function AppCategorySection({
  category,
  index,
}: Props) {
  return (
    <section
      id={`category-${category.id}`}
      className="scroll-mt-32 border-t border-border py-10 md:scroll-mt-40 md:py-16"
      aria-labelledby={`category-title-${index + 1}`}
    >
    <CategoryHeaderSection
        index={index}
        title={category.title}
        description={category.description}
      />
      {category.resources.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {category.resources.map((resource) => (
            <AppCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <p className="mb-0 rounded-card border border-border bg-surface p-4 leading-7 text-muted-foreground">
          ستُضاف ترشيحات هذا القسم بعد توفير تطبيقات وروابط موثوقة.
        </p>
      )}
      <aside className="mt-4 grid grid-cols-[auto_1fr] items-start gap-3 border-s-2 border-gold py-3 ps-4">
        <span className="text-xs font-bold text-primary" aria-hidden="true">
          نصيحة
        </span>
        <p className="mb-0 text-sm leading-7 text-muted-foreground">{category.tip}</p>
      </aside>
    </section>
  );
}
