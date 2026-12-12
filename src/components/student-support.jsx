const supportAreas = [
  {
    title: "CM1–Lycée",
    description: "Tous les niveaux scolaires",
  },
  {
    title: "A1–B2",
    description: "Préparation aux certifications de français",
  },
];

function StudentSupport() {
  return (
    <section
      id="accompagnement"
      aria-labelledby="student-support-title"
      className="bg-[#0a2140] px-5 py-16 sm:px-8 md:px-10 md:py-24"
    >
      <div className="mx-auto grid max-w-[1186px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0a2140] md:min-h-[520px] md:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-[360px] overflow-hidden sm:min-h-[440px] md:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1400&q=85"
            alt="Des élèves travaillent ensemble dans une salle de classe"
            className="absolute inset-0 h-full w-full object-cover object-[50%_58%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101d36]/90 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90">
              Le véritable apprentissage
            </p>
            <p className="max-w-[540px] text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl md:text-[2.65rem]">
              Se construit ensemble.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14">
          <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.14em] text-[#66c9f3]">
            Réussir avec Alpha
          </p>
          <h2
            id="student-support-title"
            className="max-w-[510px] text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl md:text-[2.75rem]"
          >
            Se sentir à l’aise dans toutes les matières.
          </h2>
          <p className="mt-6 max-w-[500px] text-sm leading-6 text-[#c5d3e4] sm:text-[15px] sm:leading-7">
            Qu’un élève ait besoin d’aide sur un chapitre difficile ou d’un suivi
            régulier tout au long de l’année, nous construisons un programme
            adapté à son niveau.
          </p>

          <div className="mt-8 grid max-w-[520px] grid-cols-2 gap-5 border-t border-white/10 pt-6 sm:gap-8">
            {supportAreas.map((area) => (
              <div key={area.title}>
                <p className="text-[13px] font-bold text-[#66c9f3]">
                  {area.title}
                </p>
                <p className="mt-1 text-[10px] leading-4 text-[#aebfd3] sm:text-[11px]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentSupport;