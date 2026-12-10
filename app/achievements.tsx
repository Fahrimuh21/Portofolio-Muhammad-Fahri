import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

interface Achievement {
  title: string
  award: string
  details: string[]
}

const achievements: Achievement[] = [
  {
    title: "Program Kreativitas Mahasiswa (PKM) Karsa Cipta 2026",
    award: "Funded Proposal – Software Engineer (2026)",
    details: [
      "Developed software solutions as part of an innovation-based research project funded by Diponegoro University.",
      "Designed system architecture, implemented software components, and supported technology development for research objectives.",
    ],
  },
  {
    title: "UI/UX Challenge FIKOMDIGI FEST 2026",
    award: "1st Place – UI/UX Researcher & UI/UX Designer (2026)",
    details: [
      "Developed user-centered design solutions by conducting UX research, creating user flows, and designing high-fidelity prototypes using Human-Centered Design (HCD) principles.",
      "Designed intuitive interfaces and improved user experience through usability evaluation and iterative design.",
    ],
  },
  {
    title: "HI-TECH 8 UI/UX Competition 2026",
    award: "2nd Place – UI/UX Researcher & UI/UX Designer (2026)",
    details: [
      "Conducted user research, developed information architecture, and created interactive prototypes using Figma.",
      "Applied usability testing and design thinking methodology to create effective digital product solutions.",
    ],
  },
  {
    title: "Silogy National Competition Education Fair 2026",
    award: "3rd Place – UI/UX Researcher & UI/UX Designer (2026)",
    details: [
      "Designed digital product prototypes by analyzing user problems, developing user flows, and creating high-fidelity interfaces.",
      "Applied user-centered design principles to improve usability and accessibility.",
    ],
  },
  {
    title: "UXVIDIA Arkavidia 10.0 – Institut Teknologi Bandung 2026",
    award: "Top 7 Finalist – UI/UX Researcher & UI/UX Designer (2026)",
    details: [
      "Developed UI/UX solutions through design thinking processes including empathize, define, ideate, prototype, and test.",
      "Created user-focused product designs based on research findings and usability evaluation.",
    ],
  },
  {
    title: "International Collegiate Programming Contest (ICPC) Asia Jakarta Regional Contest 2025",
    award: "Finalist – Competitive Programmer (2025)",
    details: [
      "Represented Diponegoro University in a regional programming competition by solving algorithmic and computational problems.",
    ],
  },
  {
    title: "National Islamic Economic Competition 2025",
    award: "3rd Place – Essay Researcher & Writer (2025)",
    details: [
      "Conducted research and developed an analytical essay addressing contemporary issues in Islamic economics.",
    ],
  },
  {
    title: "BSI Scholarship Unggulan 2024",
    award: "Awardee – Scholarship Recipient (2024 – Now)",
    details: [
      "Selected as a scholarship awardee based on academic achievement, organizational involvement, and personal development potential.",
    ],
  },
  {
    title: "Olimpiade Sains Nasional (OSN) Informatika Kabupaten Brebes",
    award: "1st Place – Informatics Olympiad Participant (2023)",
    details: [
      "Achieved first place in the Informatics Olympiad at the district level.",
    ],
  },
  {
    title: "Olimpiade Sains Nasional (OSN) Informatika Kabupaten Brebes",
    award: "3rd Place – Informatics Olympiad Participant (2022)",
    details: [
      "Achieved third place in the Informatics Olympiad at the district level.",
    ],
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="w-full max-w-7xl mx-auto py-24 md:py-32 bg-background relative border-t border-text-secondary/10">
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Recognition</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Achievements</h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <FadeUp key={`${achievement.title}-${achievement.award}`} delay={index * 0.04}>
            <article className="h-full rounded-2xl border border-text-secondary/20 bg-background p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-text-primary/40 hover:shadow-lg">
              <h4 className="text-xl md:text-2xl font-black tracking-tight text-text-primary">{achievement.title}</h4>
              <p className="mt-3 text-sm font-bold uppercase tracking-wide text-text-secondary">{achievement.award}</p>
              <ul className="mt-6 space-y-3">
                {achievement.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm md:text-base font-medium leading-relaxed text-text-secondary">
                    <span className="mt-0.5 font-black text-text-primary" aria-hidden="true">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
