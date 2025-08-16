import {motion, useInView} from "framer-motion"
import {useRef} from "react"

const skills = [
    {
        category: "Frontend",
        technologies: [
            {name: "React", level: 95, icon: "⚛️"},
            {name: "Next.js", level: 90, icon: "▲"},
            {name: "TypeScript", level: 88, icon: "📘"},
            {name: "Tailwind CSS", level: 92, icon: "🎨"},
            {name: "JavaScript", level: 94, icon: "🟨"},
            {name: "HTML5", level: 96, icon: "🌐"},
        ],
    },
    {
        category: "Backend",
        technologies: [
            {name: "Node.js", level: 85, icon: "🟢"},
            {name: "Python", level: 80, icon: "🐍"},
            {name: "Express.js", level: 82, icon: "🚀"},
            {name: "MongoDB", level: 78, icon: "🍃"},
            {name: "PostgreSQL", level: 75, icon: "🐘"},
            {name: "REST APIs", level: 88, icon: "🔗"},
        ],
    },
    {
        category: "Tools & Others",
        technologies: [
            {name: "Git", level: 90, icon: "📝"},
            {name: "Docker", level: 70, icon: "🐳"},
            {name: "AWS", level: 65, icon: "☁️"},
            {name: "Figma", level: 85, icon: "🎯"},
            {name: "VS Code", level: 95, icon: "💻"},
            {name: "Linux", level: 75, icon: "🐧"},
        ],
    },
]

export default function SkillsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})

    return (
        <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full"></div>
                <div className="absolute bottom-20 right-10 w-24 h-24 border border-accent/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary rounded-full"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full"></div>
            </div>

            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 50}}
                    transition={{duration: 0.6}}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="text-primary">Skills</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {skills.map((category, categoryIndex) => (
                        <motion.div
                            key={category.category}
                            initial={{opacity: 0, y: 50}}
                            animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 50}}
                            transition={{duration: 0.6, delay: categoryIndex * 0.2}}
                            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300"
                        >
                            <h3 className="text-2xl font-semibold mb-6 text-center text-primary">{category.category}</h3>

                            <div className="space-y-4">
                                {category.technologies.map((tech, techIndex) => (
                                    <motion.div
                                        key={tech.name}
                                        initial={{opacity: 0, x: -20}}
                                        animate={isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -20}}
                                        transition={{duration: 0.4, delay: categoryIndex * 0.2 + techIndex * 0.1}}
                                        className="group"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xl">{tech.icon}</span>
                                                <span className="font-medium">{tech.name}</span>
                                            </div>
                                            <span
                                                className="text-sm text-muted-foreground font-mono">{tech.level}%</span>
                                        </div>

                                        <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                                            <motion.div
                                                initial={{width: 0}}
                                                animate={isInView ? {width: `${tech.level}%`} : {width: 0}}
                                                transition={{
                                                    duration: 1,
                                                    delay: categoryIndex * 0.2 + techIndex * 0.1 + 0.3
                                                }}
                                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full relative"
                                            >
                                                <div
                                                    className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50 animate-pulse"></div>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Stats */}
                <motion.div
                    initial={{opacity: 0, y: 30}}
                    animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
                    transition={{duration: 0.6, delay: 0.8}}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        {label: "Languages", value: "8+"},
                        {label: "Frameworks", value: "12+"},
                        {label: "Tools", value: "15+"},
                        {label: "Years Coding", value: "5+"},
                    ].map((stat, index) => (
                        <div key={stat.label} className="text-center">
                            <motion.div
                                initial={{scale: 0}}
                                animate={isInView ? {scale: 1} : {scale: 0}}
                                transition={{duration: 0.5, delay: 0.8 + index * 0.1}}
                                className="text-3xl md:text-4xl font-bold text-primary mb-2"
                            >
                                {stat.value}
                            </motion.div>
                            <div className="text-muted-foreground text-sm">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
