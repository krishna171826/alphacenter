import alphalogo from "../assets/alphalogo.png";

const contactItems = [
	{
		label: "Appelez-nous",
		value: "+33 6 00 00 00 00",
		description: "Échangez directement avec notre équipe.",
		href: "tel:+33600000000",
		icon: (
			<svg
				viewBox="0 0 24 24"
				aria-hidden="true"
				className="h-[18px] w-[18px]"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
			>
				<path
					d="M16.5 21.2a9.7 9.7 0 0 1-9.7-9.7A9.7 9.7 0 0 1 16.5 1.8a9.7 9.7 0 0 1 9.7 9.7 9.7 9.7 0 0 1-9.7 9.7Z"
					transform="translate(-4.5 1) scale(.75)"
				/>
				<circle cx="9" cy="9" r="2.5" />
				<path d="M4.5 19.5v-1.2a4.5 4.5 0 0 1 9 0v1.2M9 11.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
			</svg>
		),
	},
	{
		label: "Écrivez-nous",
		value: "contact@alphacenter.fr",
		description: "Envoyez-nous votre demande à tout moment.",
		href: "mailto:contact@alphacenter.fr",
		icon: (
			<svg
				viewBox="0 0 24 24"
				aria-hidden="true"
				className="h-[18px] w-[18px]"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
			>
				<path d="M4 5.5h16v13H4z" />
				<path d="M8 5.5v13M4 9h4M4 15h4M16 9h4M16 15h4" />
			</svg>
		),
	},
];

const schedule = [
	["Lundi–mardi", "9h00–20h00"],
	["Mercredi", "9h00–12h00"],
	["Jeudi–vendredi", "9h00–20h00"],
	["Samedi–dimanche", "Fermé"],
];

function Contact() {
	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			className="bg-[#f4f7fb] px-5 py-16 sm:px-8 md:px-10 md:py-24"
		>
			<div className="mx-auto grid max-w-[1216px] overflow-hidden rounded-[24px] border border-[#e5edf7] bg-white shadow-[0_16px_50px_rgba(36,56,91,0.07)] lg:min-h-[590px] lg:grid-cols-[44%_56%]">
				<div className="relative overflow-hidden px-7 py-10 sm:px-12 sm:py-14 lg:px-[58px] lg:py-[66px]">
					<img
						src={alphalogo}
						alt="Alpha Center"
						className="relative z-10 h-20 w-20 object-contain"
					/>

					<div className="relative z-10 mt-16 sm:mt-20 lg:mt-[100px]">
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0969da]">
							Parlons de votre projet
						</p>
						<h2
							id="contact-title"
							className="mt-5 max-w-[430px] text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#102447] sm:text-6xl lg:text-[66px]"
						>
							Contactez
							<br />
							Alpha Center.
						</h2>
						<p className="mt-6 max-w-[430px] text-[15px] leading-7 text-[#647791] sm:text-base">
							Une question sur nos cours, les matières proposées ou les
							certifications de français ? Contactez-nous directement par
							téléphone ou par e-mail.
						</p>

						<div className="mt-8 relative z-10 flex flex-wrap gap-x-7 gap-y-3 text-[12px] font-bold text-[#102447]">
							<span className="flex items-center gap-2">
								<span className="grid h-4 w-4 place-items-center rounded-full bg-[#edf5ff] text-[10px] text-[#0969da]">
									✓
								</span>
								Réponse personnalisée
							</span>
							<span className="flex items-center gap-2">
								<span className="grid h-4 w-4 place-items-center rounded-full bg-[#edf5ff] text-[10px] text-[#0969da]">
									✓
								</span>
								Informations claires
							</span>
						</div>
					</div>

					<div className="absolute -bottom-14 -left-14 z-0 h-52 w-52 rounded-full bg-[#f4f7fb] pointer-events-none" />
					<div className="absolute bottom-[-20px] right-[-20px] z-0 h-36 w-36 rounded-full border-[18px] border-[#f4f7fb] pointer-events-none" />
				</div>

				<div className="relative m-3 overflow-hidden rounded-[18px] bg-[#0d2a52] px-6 py-9 text-white sm:m-5 sm:px-10 sm:py-12 lg:px-12">
					<div className="absolute right-0 top-0 h-full w-[55%] bg-[linear-gradient(150deg,transparent_20%,rgba(24,92,161,0.26)_100%)]" />

					<div className="relative">
						<div className="flex items-center justify-between border-b border-white/10 pb-8">
							<p className="text-[15px] font-bold sm:text-base">
								Choisissez votre moyen de contact
							</p>
							<p className="hidden text-[11px] text-white/45 sm:block">
								Nous sommes à votre écoute
							</p>
						</div>

						<div className="mt-10 space-y-7">
							{contactItems.map((item) => (
								<a
									key={item.label}
									href={item.href}
									className="group grid grid-cols-[52px_1fr_24px] items-center gap-4 rounded-[18px] border border-white/[0.06] bg-white/[0.045] px-4 py-5 transition hover:bg-white/[0.09] sm:grid-cols-[58px_1fr_30px] sm:px-5"
								>
									<span className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-white text-[#0969da] shadow-[0_8px_20px_rgba(2,18,45,0.12)]">
										{item.icon}
									</span>
									<span className="min-w-0">
										<span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-[#91b4dd]">
											{item.label}
										</span>
										<span className="mt-2 block truncate text-[16px] font-bold sm:text-[17px]">
											{item.value}
										</span>
										<span className="mt-2 block text-[11px] text-white/55 sm:text-[12px]">
											{item.description}
										</span>
									</span>
									<span className="text-lg text-[#76a9db] transition-transform group-hover:translate-x-1">
										→
									</span>
								</a>
							))}

							<div className="grid grid-cols-[52px_1fr] gap-4 px-1 pt-2 sm:grid-cols-[58px_1fr] sm:px-5">
								<span className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-white text-[#0969da]">
									<svg
										viewBox="0 0 24 24"
										aria-hidden="true"
										className="h-[18px] w-[18px]"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
									>
										<path d="M4 20V10h16v10M7 10V4h10v6M7 14h10M7 17h10M3 20h18" />
									</svg>
								</span>
								<div>
									<p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#91b4dd]">
										Horaires d’ouverture
									</p>
									<div className="mt-3 space-y-2">
										{schedule.map(([day, hours]) => (
											<div
												key={day}
												className="flex justify-between gap-5 text-[11px] sm:text-[12px]"
											>
												<span className="font-bold">{day}</span>
												<span className="shrink-0 text-white/55">
													{hours}
												</span>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Contact;
