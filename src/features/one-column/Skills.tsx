type SkillsProps = {
  skills: {
    title: string;
    items: string[];
  }[];
};

function Skills({ skills }: SkillsProps) {
  return (
    <section className="py-4 print:py-2">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-5 print:flex-row print:items-start print:gap-5">
        <div className="shrink-0 text-left sm:w-[120px] sm:text-right print:w-[120px] print:text-right">
          <h2 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
            Compétences
          </h2>
        </div>
        <div className="min-w-0 flex-1 border-b border-cv-border pb-5">
          <ul className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-1 gap-x-6 gap-y-3 print:gap-y-2">
            {skills.map((skill, index) => (
              <li key={index} className="flex flex-col gap-1.5 print:flex-row print:items-baseline print:gap-2">
                <span className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
                  {skill.title}
                </span>
                <div className="flex flex-wrap gap-1">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex max-w-full rounded border border-cv-border-soft bg-cv-chip px-1.5 py-0.5 text-xs leading-tight text-cv-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
