import alphalogo from "../assets/alphalogo.png";

const highlights = [
  {
    title: "Petits groupes",
    description: "Plus d’attention à chaque cours",
  },
  {
    title: "Du CM1 au lycée",
    description: "Un soutien à chaque étape scolaire",
  },
  {
    title: "Toutes les matières",
    description: "Un centre d’apprentissage de confiance",
  },
];

function Hero() {
  return (
    <main className="hero-shell" id="accueil">
      <section className="hero-content mx-auto grid max-w-277.5 items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:px-0 md:py-20">
        <div className="hero-copy">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1768c4] shadow-[0_6px_24px_rgba(27,78,138,0.06)]">
            <span aria-hidden="true">✦</span>
            Apprendre. Grandir. Réussir.
          </div>

          <h1 className="max-w-[660px] text-[clamp(2.8rem,5.5vw,4.55rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-[#102447]">
            Chaque élève
            <br />
            peut révéler
            <br />
            <span className="text-[#1768d2]">le meilleur de lui-même.</span>
          </h1>

          <p className="mt-6 max-w-[500px] text-[15px] leading-7 text-[#596980]">
            Une attention personnalisée, des bases solides et un accompagnement
            adapté — tout ce dont votre enfant a besoin pour apprendre avec
            confiance.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#0969da] px-5 py-3.5 text-[12px] font-bold text-white shadow-[0_10px_24px_rgba(9,105,218,0.2)] transition hover:-translate-y-0.5 hover:bg-[#0752ae]"
            >
              Nous contacter <span aria-hidden="true">→</span>
            </a>
            <a
              href="#programmes"
              className="border-b border-[#aab6c6] pb-1 text-[12px] font-bold text-[#102447] transition hover:border-[#0969da] hover:text-[#0969da]"
            >
              Découvrir nos programmes <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-[#e4ebf3] pt-5">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f4f8fc] bg-[#0969da] text-[8px] font-bold text-white">AS</span>
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f4f8fc] bg-[#f07854] text-[8px] font-bold text-white">RK</span>
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f4f8fc] bg-[#7662db] text-[8px] font-bold text-white">MP</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#102447]">
                La confiance des élèves et des parents
              </p>
              <p className="mt-0.5 text-[10px] text-[#708096]">
                Suivi individuel. Progrès visibles.
              </p>
            </div>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[430px]">
          <div className="hero-photo-frame relative ml-auto aspect-[0.78] w-[76%] overflow-hidden rounded-t-[48%] rounded-b-[24px] bg-[#dce8f3] shadow-[0_24px_60px_rgba(26,57,97,0.14)]">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
              alt="Des élèves apprennent ensemble dans une salle de classe"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute -left-1 top-[27%] flex items-center gap-3 rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_12px_35px_rgba(22,52,91,0.12)] sm:-left-5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#edf5ff] text-sm font-bold text-[#1768d2]" aria-hidden="true">↗</span>
            <span>
              <span className="block text-[10px] font-extrabold text-[#102447]">Des progrès réguliers</span>
              <span className="mt-1 block text-[9px] text-[#708096]">Suivis, partagés et renforcés</span>
            </span>
          </div>

          <div className="absolute -right-2 bottom-[13%] flex items-center gap-3 rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_12px_35px_rgba(22,52,91,0.12)] sm:-right-5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#fff3eb] text-[11px] font-extrabold text-[#ef815b]" aria-hidden="true">A+</span>
            <span>
              <span className="block text-[10px] font-extrabold text-[#102447]">Des notions bien comprises</span>
              <span className="mt-1 block text-[9px] text-[#708096]">Au-delà de la mémorisation</span>
            </span>
          </div>

          <div className="absolute -right-2 top-[-2%] grid h-[68px] w-[68px] place-items-center rounded-full border-4 border-white bg-white shadow-[0_8px_24px_rgba(22,52,91,0.12)] sm:-right-1">
            <img src={alphalogo} alt="Alpha Center" className="h-12 w-12 object-contain" />
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8eef5] bg-white/55" aria-label="Notre approche">
        <div className="mx-auto grid max-w-277.5 gap-0 px-6 py-5 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-0">
          <div className="flex items-center gap-2.5 py-3 text-[9px] font-extrabold uppercase tracking-[0.11em] text-[#1768c4] md:py-1">
            <span className="h-2 w-2 rounded-full bg-[#0969da] shadow-[0_0_0_3px_rgba(9,105,218,0.12)]" />
            Une approche centrée sur chaque élève
          </div>
          {highlights.map((item) => (
            <div key={item.title} className="border-t border-[#e8eef5] py-3 md:border-l md:border-t-0 md:py-1 md:pl-5">
              <p className="text-[11px] font-bold text-[#102447]">{item.title}</p>
              <p className="mt-1 text-[9px] text-[#708096]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Hero;