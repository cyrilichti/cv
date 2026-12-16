type EducationsProps = {
  educations: {
    title: string;
    school: string;
    period: string;
  }[];
};

function Eductions({ educations }: EducationsProps) {
  return (
    <section className="break-inside-avoid py-4 print:py-2">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-5 print:flex-row print:items-start print:gap-5">
        <div className="shrink-0 text-left sm:w-[120px] sm:text-right print:w-[120px] print:text-right">
          <h2 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
            Formations
          </h2>
        </div>
        <div className="min-w-0 flex-1 pb-4">
          <ul className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-1 gap-x-6 gap-y-2">
            {educations.map((education, index) => (
              <li key={index}>
                <h3 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
                  {education.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-cv-secondary">
                  {education.school}{" "}
                  <span className="text-cv-muted">• {education.period}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Eductions;
