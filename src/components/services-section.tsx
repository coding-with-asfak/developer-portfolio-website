import {motion, useInView} from "framer-motion"
import {useRef} from "react"
import {Card} from "@/components/ui/card"
import {Cloud, Code, Database, Globe, Palette, Smartphone} from "lucide-react"

const services = [
    {
        icon: Code,
        title: "Web Development",
        description:
            "Creating responsive and performant web applications using modern frameworks like React, Next.js, and Vue.js.",
        features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Modern Frameworks"],
    },
    {
        icon: Smartphone,
        title: "Mobile Development",
        description: "Building cross-platform mobile applications with React Native and Flutter for iOS and Android.",
        features: ["Cross-Platform", "Native Performance", "App Store Deployment", "Push Notifications"],
    },
    {
        icon: Database,
        title: "Backend Development",
        description: "Developing robust server-side applications with Node.js, Python, and modern database solutions.",
        features: ["RESTful APIs", "Database Design", "Authentication", "Scalable Architecture"],
    },
    {
        icon: Cloud,
        title: "Cloud Solutions",
        description: "Deploying and managing applications on AWS, Google Cloud, and Azure with DevOps best practices.",
        features: ["Cloud Deployment", "CI/CD Pipelines", "Monitoring", "Auto Scaling"],
    },
    {
        icon: Palette,
        title: "UI/UX Design",
        description: "Designing intuitive and beautiful user interfaces with focus on user experience and accessibility.",
        features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    },
    {
        icon: Globe,
        title: "Consulting",
        description: "Providing technical consultation and code reviews to help teams improve their development processes.",
        features: ["Code Reviews", "Architecture Planning", "Team Training", "Best Practices"],
    },
]

export default function ServicesSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})

    return (
        <section id="services" className="py-20 px-4 bg-card/20" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.6}}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        My <span className="text-primary">Services</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        I offer comprehensive development services to help bring your ideas to life. From concept to
                        deployment,
                        I've got you covered with modern technologies and best practices.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{opacity: 0, y: 50}}
                            animate={isInView ? {opacity: 1, y: 0} : {}}
                            transition={{duration: 0.6, delay: index * 0.1}}
                        >
                            <Card
                                className="p-6 h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                                <motion.div
                                    className="flex items-center justify-center w-16 h-16 bg-primary/20 rounded-2xl group-hover:bg-primary/30 transition-colors"
                                    whileHover={{scale: 1.1, rotate: 5}}
                                >
                                    <service.icon className="h-8 w-8 text-primary"/>
                                </motion.div>

                                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{service.title}</h3>

                                <p className="text-muted-foreground leading-relaxed">{service.description}</p>

                                <div className="flex flex-col gap-2">
                                    {service.features.map((feature, featureIndex) => (
                                        <motion.div
                                            key={feature}
                                            className="flex items-center gap-2 text-sm"
                                            initial={{opacity: 0, x: -20}}
                                            animate={isInView ? {opacity: 1, x: 0} : {}}
                                            transition={{duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 + 0.3}}
                                        >
                                            <div className="w-1.5 h-1.5 bg-primary rounded-full"/>
                                            <span className="text-muted-foreground">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
