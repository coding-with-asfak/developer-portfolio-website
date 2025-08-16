import {motion, useInView} from "framer-motion"
import {useRef, useState} from "react"
import {Card} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"
import {Calendar, ChevronDown, ChevronUp, MapPin} from "lucide-react"

const experiences = [
    {
        id: 1,
        title: "Senior Full Stack Developer",
        company: "TechCorp Solutions",
        location: "San Francisco, CA",
        period: "2022 - Present",
        type: "Full-time",
        description:
            "Led development of scalable web applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
        achievements: [
            "Reduced application load time by 40% through optimization",
            "Led a team of 5 developers on multiple projects",
            "Implemented CI/CD pipeline reducing deployment time by 60%",
            "Designed and built RESTful APIs handling 1M+ requests daily",
        ],
        technologies: ["React", "Node.js", "AWS", "Docker", "PostgreSQL"],
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "Digital Innovations Inc",
        location: "New York, NY",
        period: "2020 - 2022",
        type: "Full-time",
        description:
            "Developed responsive web applications and collaborated with UX/UI designers to create intuitive user interfaces.",
        achievements: [
            "Built 15+ responsive web applications",
            "Improved user engagement by 35% through UX improvements",
            "Collaborated with design team on 20+ projects",
            "Implemented modern JavaScript frameworks and libraries",
        ],
        technologies: ["React", "Vue.js", "TypeScript", "Sass", "Figma"],
    },
    {
        id: 3,
        title: "Junior Web Developer",
        company: "StartupXYZ",
        location: "Austin, TX",
        period: "2019 - 2020",
        type: "Full-time",
        description: "Contributed to various web development projects and gained experience in full-stack development.",
        achievements: [
            "Developed 10+ landing pages with high conversion rates",
            "Learned and implemented modern web technologies",
            "Participated in agile development processes",
            "Contributed to open-source projects",
        ],
        technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    },
    {
        id: 4,
        title: "Freelance Web Developer",
        company: "Self-employed",
        location: "Remote",
        period: "2018 - 2019",
        type: "Freelance",
        description:
            "Provided web development services to small businesses and startups, creating custom websites and web applications.",
        achievements: [
            "Completed 25+ client projects successfully",
            "Maintained 98% client satisfaction rate",
            "Built e-commerce solutions for local businesses",
            "Developed custom WordPress themes and plugins",
        ],
        technologies: ["WordPress", "JavaScript", "PHP", "Bootstrap", "jQuery"],
    },
]

export default function ExperienceSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})
    const [expandedItems, setExpandedItems] = useState<number[]>([])

    const toggleExpanded = (id: number) => {
        setExpandedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
    }

    return (
        <section id="experience" className="py-20 px-4" ref={ref}>
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.6}}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Work <span className="text-primary">Experience</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        My professional journey in software development, showcasing growth and achievements.
                    </p>
                </motion.div>

                {/* Experience Timeline */}
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30"/>

                    <div className="space-y-8">
                        {experiences.map((experience, index) => (
                            <motion.div
                                key={experience.id}
                                className="relative"
                                initial={{opacity: 0, x: -50}}
                                animate={isInView ? {opacity: 1, x: 0} : {}}
                                transition={{duration: 0.6, delay: index * 0.2}}
                            >
                                {/* Timeline Dot */}
                                <div
                                    className="absolute left-2 md:left-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"/>

                                {/* Content Card */}
                                <div className="ml-12 md:ml-20">
                                    <Card
                                        className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                                        <div className="p-6">
                                            {/* Header */}
                                            <div
                                                className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold mb-1">{experience.title}</h3>
                                                    <p className="text-primary font-semibold">{experience.company}</p>
                                                </div>
                                                <div className="flex flex-col md:items-end mt-2 md:mt-0">
                                                    <div
                                                        className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                                                        <Calendar className="h-4 w-4"/>
                                                        {experience.period}
                                                    </div>
                                                    <div
                                                        className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <MapPin className="h-4 w-4"/>
                                                        {experience.location}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Type Badge */}
                                            <Badge variant="secondary" className="mb-4">
                                                {experience.type}
                                            </Badge>

                                            {/* Description */}
                                            <p className="text-muted-foreground mb-4 leading-relaxed">{experience.description}</p>

                                            {/* Expandable Content */}
                                            <motion.div
                                                initial={false}
                                                animate={{height: expandedItems.includes(experience.id) ? "auto" : 0}}
                                                className="overflow-hidden"
                                            >
                                                <div className="pb-4">
                                                    <h4 className="font-semibold mb-3">Key Achievements:</h4>
                                                    <ul className="space-y-2 mb-4">
                                                        {experience.achievements.map((achievement, i) => (
                                                            <li key={i}
                                                                className="flex items-start gap-2 text-sm text-muted-foreground">
                                                                <div
                                                                    className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"/>
                                                                {achievement}
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    <h4 className="font-semibold mb-3">Technologies Used:</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {experience.technologies.map((tech) => (
                                                            <Badge key={tech} variant="outline" className="text-xs">
                                                                {tech}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>

                                            {/* Toggle Button */}
                                            <button
                                                onClick={() => toggleExpanded(experience.id)}
                                                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors mt-4"
                                            >
                                                {expandedItems.includes(experience.id) ? (
                                                    <>
                                                        Show Less <ChevronUp className="h-4 w-4"/>
                                                    </>
                                                ) : (
                                                    <>
                                                        Show More <ChevronDown className="h-4 w-4"/>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </Card>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
