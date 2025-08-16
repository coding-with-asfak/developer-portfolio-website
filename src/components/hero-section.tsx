import {motion} from "framer-motion"
import {Button} from "@/components/ui/button"
import {Download, Github, Linkedin, Mail} from "lucide-react"
import BackgroundAnimations from "@/components/animated-background.tsx";
import {useEffect, useState} from "react";

export default function HeroSection() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 relative">
            <BackgroundAnimations/>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Content */}
                <motion.div
                    className="space-y-8"
                    initial={{opacity: 0, x: -50}}
                    animate={{opacity: 1, x: isMobile ? 0 : -45}}
                    transition={{duration: 0.8}}
                >
                    <motion.div
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.2, duration: 0.6}}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            Hello<span className="text-primary">,</span> I'm Asfak
                            <br/>
                            <span className="text-primary">Font-End Developer</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        className="text-lg text-muted-foreground max-w-lg"
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.4, duration: 0.6}}
                    >
                        I create exceptional digital experiences through clean code and innovative solutions. Passionate
                        about
                        building scalable applications that make a difference.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.6, duration: 0.6}}
                    >
                        <Button size="lg" className="bg-primary hover:bg-primary/90">
                            <Mail/>
                            Got a project?
                        </Button>
                        <Button variant="outline" size="lg" className='py-5'>
                            <Download/>
                            My resume
                        </Button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex gap-4"
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.8, duration: 0.6}}
                    >
                        {[
                            {icon: Github, href: "#"},
                            {icon: Linkedin, href: "#"},
                            {icon: Mail, href: "#"},
                        ].map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                className="p-3 rounded-lg bg-card hover:bg-primary/20 transition-colors"
                                whileHover={{scale: 1.1, y: -2}}
                                whileTap={{scale: 0.95}}
                            >
                                <social.icon className="h-5 w-5"/>
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right Content - Profile Image with Geometric Elements */}
                <motion.div
                    className="relative flex justify-center lg:justify-end"
                    initial={{opacity: 0, x: 50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.8, delay: 0.2}}
                >
                    <div className="relative">
                        {/* Geometric Background Elements */}
                        <motion.div
                            className="absolute -top-10 -left-10 w-20 h-20 border-2 border-primary/30"
                            animate={{rotate: 360}}
                            transition={{duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear"}}
                        />
                        <motion.div
                            className="absolute -bottom-10 -right-10 w-16 h-16 bg-primary/20 rounded-full"
                            animate={{y: [-10, 10, -10]}}
                            transition={{duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                        />
                        <motion.div
                            className="absolute top-1/2 -right-20 w-12 h-12 border border-primary/40 rotate-45"
                            animate={{rotate: [45, 405]}}
                            transition={{duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear"}}
                        />

                        {/* Profile Image Container */}
                        <motion.div
                            className="relative w-full lg:size-[400px] rounded-full bg-gradient-to-br from-primary/20 to-primary/5 p-2"
                            whileHover={{scale: 1.05}}
                            transition={{duration: 0.3}}
                        >
                            <div
                                className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                                <img
                                    src="/asfak.jpg"
                                    alt="Jensen Omega"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Floating Code Elements */}
                            <motion.div
                                className="absolute -top-5 left-10 bg-card px-3 py-1 rounded-md text-sm font-mono border border-border"
                                animate={{y: [-5, 5, -5]}}
                                transition={{duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                            >
                                {"</>"}
                            </motion.div>
                            <motion.div
                                className="absolute -bottom-5 right-10 bg-card px-3 py-1 rounded-md text-sm font-mono border border-border"
                                animate={{y: [5, -5, 5]}}
                                transition={{
                                    duration: 3,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "easeInOut",
                                    delay: 1.5
                                }}
                            >
                                {"{}"}
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
