const courses = [
  {
    number: "01",
    level: "Débutant",
    title: "Français A1",
    description:
      "Commencez à parler et à comprendre le français du quotidien grâce au vocabulaire, à la grammaire et à la conversation guidée.",
  },
  {
    number: "02",
    level: "Élémentaire",
    title: "Français A2",
    description:
      "Développez une communication pratique et préparez-vous avec confiance à une certification reconnue à l’international.",
  },
  {
    number: "03",
    level: "Intermédiaire",
    title: "Français B1",
    description:
      "Exprimez vos idées avec assurance, comprenez des textes plus longs et renforcez les compétences requises pour la certification.",
  },
  {
    number: "04",
    level: "Intermédiaire avancé",
    title: "Français B2",
    description:
      "Développez une communication fluide et autonome ainsi qu’une méthode efficace pour réussir la certification.",
  },
];

function FrenchCourses() {
  return (
    <section
      id="programmes"
      aria-labelledby="french-courses-title"
      className="bg-white px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="grid items-end gap-8 pb-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:pb-14">
          <div>
            <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1768c4]">
              Cours de certification en français
            </p>
            <h2
              id="french-courses-title"
              className="max-w-[620px] text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#102447]"
            >
              Parlez français.
              <br />
              <span className="text-[#1768d2]">
                Obtenez votre certification.
              </span>
            </h2>
          </div>
          <p className="max-w-[410px] pb-1 text-[13px] leading-6 text-[#68788f] md:justify-self-end">
            Des cours structurés du niveau A1 au niveau B2, avec pratique
            orale, renforcement grammatical et préparation ciblée aux examens
            de certification reconnus.
          </p>
        </div>

        <div className="border-t border-[#e7edf5]">
          {courses.map((course) => (
            <article
              key={course.number}
              className="grid items-center gap-4 border-b border-[#e7edf5] py-7 sm:grid-cols-[72px_1fr_1fr_44px] sm:gap-5 md:py-8"
            >
              <span className="text-[10px] font-bold text-[#88a9d2]">
                {course.number}
              </span>
              <div>
                <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#1768d2]">
                  {course.level}
                </p>
                <h3 className="text-[25px] font-semibold leading-tight tracking-[-0.035em] text-[#102447] md:text-[29px]">
                  {course.title}
                </h3>
              </div>
              <p className="max-w-[390px] text-[11px] leading-[1.7] text-[#68788f]">
                {course.description}
              </p>
              <a
                href="#contact"
                aria-label={`En savoir plus sur le cours ${course.title}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#e5edf6] text-[16px] text-[#18365d] transition hover:border-[#0969da] hover:bg-[#f5f9ff] hover:text-[#0969da] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0969da]"
              >
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FrenchCourses;