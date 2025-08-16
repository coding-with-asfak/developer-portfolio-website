import {motion, useInView} from "framer-motion"
import {useRef, useState} from "react"
import {Card} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"
import {ChevronLeft, ChevronRight, ExternalLink, Github} from "lucide-react"

const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description:
            "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
        image: "/img.png",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 2,
        title: "Task Management App",
        description:
            "Collaborative project management tool with real-time updates, team collaboration, and progress tracking.",
        image: "/img_1.png",
        technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 3,
        title: "AI Chat Application",
        description: "Intelligent chatbot application with natural language processing and machine learning capabilities.",
        image: "/img_2.png",
        technologies: ["Python", "FastAPI", "OpenAI", "React"],
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 4,
        title: "Portfolio Website",
        description: "Modern portfolio website with animations, responsive design, and content management system.",
        image: "/img_3.png",
        technologies: ["Next.js", "Framer Motion", "Tailwind", "Sanity"],
        liveUrl: "#",
        githubUrl: "#",
    },
]

export default function ProjectsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})
    const [currentProject, setCurrentProject] = useState(0)

    const nextProject = () => {
        setCurrentProject((prev) => (prev + 1) % projects.length)
    }

    const prevProject = () => {
        setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
    }

    return (
        <section id="projects" className="py-20 px-4 bg-card/20" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.6}}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Here are some of my recent projects that showcase my skills and experience in web development.
                    </p>
                </motion.div>

                {/* Desktop Project Slider */}
                <div className="hidden md:block">
                    <motion.div
                        className="relative overflow-hidden rounded-2xl"
                        initial={{opacity: 0, scale: 0.9}}
                        animate={isInView ? {opacity: 1, scale: 1} : {}}
                        transition={{duration: 0.8, delay: 0.2}}
                    >
                        <motion.div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{transform: `translateX(-${currentProject * 100}%)`}}
                        >
                            {projects.map((project) => (
                                <div key={project.id} className="w-full flex-shrink-0">
                                    <Card className="bg-card border-border/50 overflow-hidden">
                                        <div className="grid lg:grid-cols-2 gap-0">
                                            <div className="relative h-80 lg:h-96">
                                                <img
                                                    src={project.image || "/placeholder.svg"}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div
                                                    className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"/>
                                            </div>
                                            <div className="p-8 lg:p-12 flex flex-col justify-center">
                                                <motion.div
                                                    initial={{opacity: 0, y: 20}}
                                                    animate={{opacity: 1, y: 0}}
                                                    transition={{duration: 0.6, delay: 0.4}}
                                                >
                                                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">{project.title}</h3>
                                                    <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                                                    <div className="flex flex-wrap gap-2 mb-6">
                                                        {project.technologies.map((tech) => (
                                                            <Badge key={tech} className="text-xs bg-slate-800">
                                                                {tech}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                    <div className="flex gap-4 mt-12">
                                                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                                                            <ExternalLink/>
                                                            Live Demo
                                                        </Button>
                                                        <Button variant="outline" size="sm">
                                                            <Github/>
                                                            Code
                                                        </Button>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </motion.div>

                        {/* Navigation Controls */}
                        <div className="flex justify-center items-center gap-4 mt-8">
                            <Button variant="outline" size="icon" onClick={prevProject}
                                    className="rounded-full bg-transparent">
                                <ChevronLeft className="h-4 w-4"/>
                            </Button>

                            <div className="flex gap-2">
                                {projects.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentProject(index)}
                                        className={`w-3 h-3 rounded-full transition-colors ${
                                            index === currentProject ? "bg-primary" : "bg-slate-800"
                                        }`}
                                    />
                                ))}
                            </div>

                            <Button variant="outline" size="icon" onClick={nextProject}
                                    className="rounded-full bg-transparent">
                                <ChevronRight className="h-4 w-4"/>
                            </Button>
                        </div>
                    </motion.div>
                </div>

                {/* Mobile Project Grid */}
                <div className="md:hidden grid gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{opacity: 0, y: 50}}
                            animate={isInView ? {opacity: 1, y: 0} : {}}
                            transition={{duration: 0.6, delay: index * 0.1}}
                        >
                            <Card className="bg-card border-border/50 overflow-hidden">
                                <div className="relative h-48">
                                    <img
                                        src={project.image || "/placeholder.svg"}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech) => (
                                            <Badge key={tech} className="text-xs bg-slate-800">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 mt-8">
                                        <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                                            <ExternalLink/>
                                            Demo
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                            <Github/>
                                            Code
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
