import { Fragment } from "react/jsx-runtime";

type ExperiencesProps = {
  experiences: {
    title: string;
    company: string;
    location: string;
    period: string;
    intro?: string;
    achievements: string[];
  }[];
};

function Experiences({ experiences }: ExperiencesProps) {
  return (
    <section className="py-4">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-5 print:flex-row print:items-start print:gap-5">
        <div className="shrink-0 text-left sm:w-[120px] sm:text-right print:w-[120px] print:text-right">
          <h2 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
            Expériences
          </h2>
        </div>
        <div className="min-w-0 flex-1 space-y-6 border-b border-cv-border pb-5">
          {experiences.map((experience, index) => (
            <div className="space-y-3" key={index}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 print:flex-nowrap print:gap-0">
                <div>
                  <h3 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
                    {experience.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold uppercase leading-tight tracking-normal text-cv-secondary">
                    {experience.company} -  {experience.location}
                  </p>
                </div>
                <p className="text-sm sm:whitespace-nowrap print:whitespace-nowrap font-bold uppercase leading-tight tracking-normal text-cv-primary">
                  {experience.period}
                </p>
              </div>
              {experience.intro && (
                <p className="mt-1 text-xs leading-relaxed text-cv-secondary">{experience.intro}</p>
              )}
              {experience.achievements.length > 0 && (
                <ul className="mt-2 space-y-1 text-xs text-cv-secondary">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cv-bullet" />
                      <span className="min-w-0 flex-1 leading-snug text-xs text-cv-primary">{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
