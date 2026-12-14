import alphalogo from "../assets/alphalogo.png";

function Footer() {
  return (
    <footer className="border-t border-[#e7edf5] bg-[#0d2a52] text-white">
      <div className="mx-auto grid min-h-36 max-w-277.5 grid-cols-1 items-center gap-7 px-6 py-7 sm:grid-cols-[220px_1fr_220px] sm:px-10 lg:px-0">
        <a href="#accueil" className="flex items-center gap-3" aria-label="Retour à l’accueil">
          <img
            src={alphalogo}
            alt="Alpha Center"
            className="h-12 w-12 object-contain"
          />
          <span className="text-[17px] font-bold tracking-[0.08em]">
            ALPHA <span className="text-[#8eb9e4]">CENTER</span>
          </span>
        </a>

        <p className="text-center text-[13px] leading-6 text-white/65 sm:text-[14px]">
          Aider chaque élève à mieux apprendre, à progresser et à viser plus haut.
        </p>

        <p className="text-center text-[11px] text-white/45 sm:text-right sm:text-[12px]">
          © 2026 Alpha Center. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
