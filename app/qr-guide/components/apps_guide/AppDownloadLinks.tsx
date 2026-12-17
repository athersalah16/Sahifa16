import type { ResourceLinks } from "@/types/resource.types";
import Link from "next/link";

type AppDownloadLinksProps = {
  links?: ResourceLinks;
};

const linkLabels = [
  { field: "website", label: "الموقع الرسمي" },
  { field: "android", label: "Google Play" },
  { field: "ios", label: "App Store" },
] as const;

export function AppDownloadLinks(props: AppDownloadLinksProps) {
  const links = linkLabels.filter((link) => props.links?.[link.field]);

  if (links.length === 0) {
    return (
      <p className="mb-0 mt-auto pt-4 text-xs text-muted-foreground">
        الروابط الرسمية لم تُضف بعد.
      </p>
    );
  }

  return (
    <ul className="mb-0 mt-auto flex list-none flex-wrap gap-2 p-0 pt-4" aria-label="روابط التطبيق">
      {links.map((link) => (
       <Link  key={link.field} className="inline-flex min-h-10 items-center rounded-md border border-border-gold/60 px-3 text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary"
            href={props.links?.[link.field]!}
            target="_blank">{link.label}</Link>
      ))}
    </ul>
  );
}
