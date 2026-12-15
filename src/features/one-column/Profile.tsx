type ProfileProps = {
  profile: string[];
};

function Profile({ profile }: ProfileProps) {
  return (
    <section className="py-3">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-5 print:flex-row print:items-start print:gap-5">
        <div className="shrink-0 text-left sm:w-[120px] sm:text-right print:w-[120px] print:text-right">
          <h2 className="text-sm font-bold uppercase leading-tight tracking-normal text-cv-primary">
            À propos
          </h2>
        </div>
        <div className="min-w-0 flex-1 pb-5 space-y-1.5 text-xs leading-relaxed text-cv-primary border-b border-cv-border ">
          {profile.map((paragraph, index) => (
            <p key={index} className="text-left hyphens-auto">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Profile;
