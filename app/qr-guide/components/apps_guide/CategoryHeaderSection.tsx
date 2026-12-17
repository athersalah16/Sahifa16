import React from 'react'
 
type HeaderSectionProps = {
  index: number;
  title: string;
  description: string;
};  

function HeaderSection({
  index,
  title,
  description
}: HeaderSectionProps) {
  return (
       <header className="mb-6 grid max-w-4xl grid-cols-[auto_minmax(0,1fr)] items-start gap-3 sm:gap-4">
        <span className="grid size-11 place-items-center rounded-full border border-border-gold text-sm font-bold text-primary sm:size-13" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <p className="mb-1 text-[0.7rem] font-bold tracking-widest text-primary">
            {title}
          </p>
          <h2
            className="mb-2 font-display text-3xl font-bold leading-snug text-foreground"
            id={`category-title-${index+1}`}
          >
            {title}
          </h2>
          <p className="mb-0 leading-7 text-muted-foreground">{description}</p>
        </div>
      </header>
  )
}

export default HeaderSection
