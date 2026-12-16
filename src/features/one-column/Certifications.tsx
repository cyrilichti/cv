import type { ComponentType } from "react";

type CertificationsProps = {
  certifications: {
    icon: ComponentType<{ className?: string }>;
    title: string;
    delivery: string;
    date: string;
    id: string;
  }[];
};

function Certifications({ certifications }: CertificationsProps) {
  return (
    <section className="break-inside-avoid py-4 print:py-2">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-5 print:flex-row print:items-start print:gap-5">
        <div className="shrink-0 text-left sm:w-[120px] sm:text-right print:w-[120px] print:text-right">
          <h2 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
            Certifications
          </h2>
        </div>
        <div className="min-w-0 flex-1 border-b border-cv-border pb-5">
          <ul className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-1 gap-x-6 gap-y-2">
            {certifications.map((certification, index) => (
              <li key={index}>
                <p className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">{certification.title}</p>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs leading-relaxed text-cv-secondary">
                  <certification.icon className="h-3.5 w-3.5 shrink-0 text-cv-accent" />
                  <p>
                    {certification.delivery} - {certification.date} - ID {certification.id}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
