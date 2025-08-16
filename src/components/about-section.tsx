import {motion, useInView} from "framer-motion"
import {useRef} from "react"
import {Card} from "@/components/ui/card"

const stats = [
    {number: "120+", label: "Completed Projects", color: "text-blue-400"},
    {number: "95%", label: "Client Satisfaction", color: "text-green-400"},
    {number: "10+", label: "Years of Experience", color: "text-purple-400"},
]

export default function AboutSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})

    return (
        <section id="about" className="py-20 px-4" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.6}}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        About <span className="text-primary">me</span>
                    </h2>
                </motion.div>

                <motion.div
                    className="flex flex-col lg:flex-row justify-between gap-16"
                    initial={{opacity: 0, x: -50}}
                    animate={isInView ? {opacity: 1, x: 0} : {}}
                    transition={{duration: 0.8, delay: 0.2}}
                >
                    {/* Profile Image */}
                    <motion.div
                        className="relative w-full lg:max-w-[50%] lg:mx-0 mb-8"
                        initial={{opacity: 0, scale: 0.8}}
                        animate={isInView ? {opacity: 1, scale: 1} : {}}
                        transition={{duration: 0.8, delay: 0.4}}
                    >
                        <div
                            className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 p-1">
                            <div className="w-full h-full rounded-2xl overflow-hidden bg-card">
                                <img
                                    src="/asfak.jpg"
                                    alt="asfak ahmed - font-end Developer"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <motion.div
                            className="absolute -top-4 -right-4 w-8 h-8 bg-primary/30 rounded-full"
                            animate={{scale: [1, 1.2, 1]}}
                            transition={{duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                        />
                        <motion.div
                            className="absolute -bottom-4 -left-4 w-6 h-6 border-2 border-primary/40 rotate-45"
                            animate={{rotate: [45, 405]}}
                            transition={{duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear"}}
                        />
                    </motion.div>

                    {/* About Content */}
                    <motion.div
                        className="space-y-6"
                        initial={{opacity: 0, y: 30}}
                        animate={isInView ? {opacity: 1, y: 0} : {}}
                        transition={{duration: 0.8, delay: 0.6}}
                    >
                        <h3 className="text-2xl font-bold">Hi, I'm Asfak Ahmed</h3>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                I started my software journey from photography. Through that, I learned to love the
                                process of
                                creating from scratch. Since then, this has led me to software development as it
                                fulfills my love for
                                learning and building things.
                            </p>
                            <p>
                                With over 10 years of experience in the field, I specialize in creating modern,
                                scalable web
                                applications using cutting-edge technologies. I'm passionate about clean code, user
                                experience, and
                                turning complex problems into simple, elegant solutions.
                            </p>
                            <p>
                                When I'm not coding, you can find me exploring new technologies, contributing to
                                open-source projects,
                                or sharing my knowledge with the developer community.
                            </p>
                        </div>

                        <motion.div
                            className="space-y-8"
                            initial={{opacity: 0, x: 50}}
                            animate={isInView ? {opacity: 1, x: 0} : {}}
                            transition={{duration: 0.8, delay: 0.4}}
                        >
                            <motion.div
                                className="text-center lg:text-left mb-8"
                                initial={{opacity: 0, y: 20}}
                                animate={isInView ? {opacity: 1, y: 0} : {}}
                                transition={{duration: 0.6, delay: 0.8}}
                            >
                                <h3 className="text-2xl font-bold mb-4">My Journey in Numbers</h3>
                                <p className="text-muted-foreground">
                                    Here's a snapshot of my professional achievements and the impact I've made in the
                                    development world.
                                </p>
                            </motion.div>

                            <div className="grid grid-cols-3 gap-6">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{opacity: 0, y: 30}}
                                        animate={isInView ? {opacity: 1, y: 0} : {}}
                                        transition={{duration: 0.6, delay: 1.0 + index * 0.1}}
                                        whileHover={{scale: 1.02, x: 10}}
                                    >
                                        <Card
                                            className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                                            <div className="flex flex-col items-center gap-6">
                                                <motion.div
                                                    className={`text-4xl md:text-5xl font-bold ${stat.color}`}
                                                    initial={{scale: 0}}
                                                    animate={isInView ? {scale: 1} : {}}
                                                    transition={{
                                                        duration: 0.5,
                                                        delay: 1.2 + index * 0.1,
                                                        type: "spring"
                                                    }}
                                                >
                                                    {stat.number}
                                                </motion.div>
                                                <div>
                                                    <p className="text-center text-base">{stat.label}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
