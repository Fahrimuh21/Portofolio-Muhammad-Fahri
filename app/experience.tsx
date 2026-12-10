"use client"
import { useRef } from "react"
import Image, { type StaticImageData } from "next/image"
import { motion, useScroll, useSpring } from "framer-motion"
import FadeDown from "@/components/animations/FadeDown"
import anforcomImage from "@/assets/experience/anforcom.jpeg"
import diklatImage from "@/assets/experience/Diklat.jpeg"
import incorpImage from "@/assets/experience/Incorp.jpeg"
import mentorBsiImage from "@/assets/experience/MentorBSI.jpeg"
import mentorOsnImage from "@/assets/experience/MentorOSN.jpeg"

interface ExperienceItem {
  id: number
  company: string
  role: string
  date: string
  description: string
  skills: string[]
  image?: StaticImageData
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "BSI Scholarship Pelajar",
    role: "Mentor BSI Scholarship Pelajar",
    date: "Nov 2025 - Nov 2026",
    description: "Providing monthly self-development mentoring, academic progress evaluation, and monitoring the development of each BSI Scholarship awardee.",
    skills: ["Mentoring", "Academic Evaluation", "Leadership"],
    image: mentorBsiImage,
  },
  {
    id: 2,
    company: "Annual Informatic Competition (Anforcom)",
    role: "Vice Chairman",
    date: "Apr 2026 - Present",
    description: "Coordinating overall event execution, divisions, and committee workflows of Annual Informatic Competition (Anforcom). Managing strategic planning, partnerships, and division coordination to ensure successful competition implementation.",
    skills: ["Strategic Planning", "Event Management", "Partnerships"],
    image: anforcomImage,
  },
  {
    id: 3,
    company: "HMIF Diponegoro University",
    role: "Education and Training Division Member",
    date: "Mar 2025 - Present",
    description: "Coordinating Informatics Prestatif Universitas Diponegoro as well as preparation and training for Gemastik/PKM Informatics Diponegoro University.",
    skills: ["Program Coordination", "Gemastik/PKM", "Training"],
    image: diklatImage,
  },
  {
    id: 4,
    company: "SMAN 2 Brebes & MAN 1 Yogyakarta",
    role: "OSN Informatics Tutor (Kabupaten & Provinsi)",
    date: "Nov 2023 - Aug 2025",
    description: "Teaching Informatics Olympiad preparation classes for OSN Kabupaten and OSN Provinsi. Developing learning materials, problem sets, and training strategies for competitive programming preparation.",
    skills: ["Competitive Programming", "Algorithms", "Teaching"],
    image: mentorOsnImage,
  },
  {
    id: 5,
    company: "Private Tutor",
    role: "Academic Tutor (Grade 10)",
    date: "Nov 2023 - Mar 2024",
    description: "Created teaching materials and practice questions tailored to students' learning needs, conducted learning sessions, and provided academic guidance.",
    skills: ["Curriculum Design", "Academic Guidance"],
  },
  {
    id: 6,
    company: "Incorp",
    role: "Front-End Developer",
    date: "Nov 2022 - Apr 2023",
    description: "Developed web application features using Bootstrap, Tailwind CSS, and React.js. Implemented responsive user interfaces and improved user interaction experience.",
    skills: ["React.js", "Tailwind CSS", "Bootstrap", "Responsive UI"],
    image: incorpImage,
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Track scroll position of the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  })

  // Add a slight spring physics to the line growth for smoothness
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10" ref={containerRef}>
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Career Path</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Work Experience</h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {experiences.map((exp, index) => {
          return (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 40, filter: "blur(5px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: index * 0.1 }} className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 -mx-6 md:-mx-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-40 group-hover/list:blur-[2px] hover:bg-text-secondary/5 hover:shadow-lg border border-transparent hover:border-text-secondary/10">
              
              {/* Left Column: Date */}
              <div className="md:col-span-1 pt-1 md:pt-2">
                <span className="text-xs font-bold tracking-widest text-text-secondary uppercase">{exp.date}</span>
              </div>

              {/* Right Column: Details */}
              <div className="md:col-span-3 flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-text-primary transition-colors">{exp.role}</h4>
                    <h5 className="text-sm font-bold text-text-secondary tracking-wide uppercase">{exp.company}</h5>
                  </div>
                  {exp.image && (
                    <div className="relative w-full sm:w-40 h-40 sm:h-24 shrink-0 overflow-hidden rounded-xl border border-text-secondary/10">
                      <Image src={exp.image} alt={`${exp.company} experience`} fill sizes="(min-width: 640px) 160px, 100vw" className="object-cover" />
                    </div>
                  )}
                </div>

                <p className="text-base text-text-secondary font-medium leading-relaxed mb-6">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-bold bg-background md:bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 uppercase tracking-wider group-hover/item:bg-background transition-colors duration-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
