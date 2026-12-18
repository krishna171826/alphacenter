const subjects = [
  {
    number: "01",
    title: "Mathématiques",
    description:
      "Notions, résolution de problèmes et préparation aux examens du primaire au lycée.",
  },
  {
    number: "02",
    title: "Sciences",
    description:
      "Physique, chimie et sciences de la vie expliquées avec clarté.",
  },
  {
    number: "03",
    title: "Langues",
    description:
      "Français, anglais et soutien linguistique pour communiquer avec assurance.",
  },
  {
    number: "04",
    title: "Sciences humaines",
    description:
      "Histoire, géographie et autres matières enseignées avec attention.",
  },
];

function SchoolSubjects() {
  return (
    <section
      id="matieres"
      aria-labelledby="school-subjects-title"
      className="relative overflow-hidden bg-[#f3f6fa] px-6 py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-52 h-[32rem] w-[32rem] rounded-full bg-[#dceaff] opacity-55 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1160px]">
        <div className="mb-12 grid items-end gap-8 md:mb-16 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <div>
            <p className="mb-5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#0969da]">
              Un accompagnement scolaire complet
            </p>
            <h2
              id="school-subjects-title"
              className="max-w-[720px] text-4xl font-semibold leading-[1.08] text-[#102447] md:text-5xl"
            >
              Toutes les matières,
              <br />
              du Maternel au lycée.
            </h2>
          </div>
          <p className="max-w-[520px] pb-1 text-base leading-[1.8] text-[#60718b] md:justify-self-end">
            Alpha Center accompagne les élèves dans toutes les matières du
            programme scolaire français grâce à des explications claires, un
            entraînement régulier et un suivi adapté à leur niveau.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {subjects.map((subject) => (
            <article
              key={subject.number}
              className="min-h-[250px] rounded-lg border border-[#dce5f0] bg-white p-6 md:p-7"
            >
              <div className="mb-7 flex items-center gap-0">
                <span
                  className={`grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border text-[13px] font-bold ${
                    subject.number === "01"
                      ? "border-[#0969da] bg-[#0969da] text-white"
                      : "border-[#c9def8] bg-[#eaf3ff] text-[#0969da]"
                  }`}
                >
                  {subject.number}
                </span>
                <span className="h-px flex-1 bg-[#d4e2f2]" />
              </div>
              <h3 className="mb-3 text-xl font-semibold leading-tight text-[#102447]">
                {subject.title}
              </h3>
              <p className="max-w-[290px] text-sm leading-[1.65] text-[#60718b]">
                {subject.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SchoolSubjects;