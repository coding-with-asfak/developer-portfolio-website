import {motion} from "framer-motion"
import {ArrowUpFromLine, Github, Heart, Linkedin, Mail, Twitter} from "lucide-react"
import {useEffect, useState} from "react"

export default function Footer() {
    const currentYear = new Date().getFullYear()
    const [showScrollTop, setShowScrollTop] = useState(false)
    const [isAtBottom, setIsAtBottom] = useState(false)

    const socialLinks = [
        {icon: Github, href: "#", label: "GitHub"},
        {icon: Linkedin, href: "#", label: "LinkedIn"},
        {icon: Twitter, href: "#", label: "Twitter"},
        {icon: Mail, href: "#", label: "Email"},
    ]

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop
            const windowHeight = window.innerHeight
            const documentHeight = document.documentElement.scrollHeight

            // Show button when scrolled down more than 200px
            setShowScrollTop(scrollTop > 200)

            // Check if user is at the bottom (within 10px threshold)
            const isBottom = scrollTop + windowHeight >= documentHeight - 10
            setIsAtBottom(isBottom)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <footer className="py-12 px-4 bg-card/30 border-t border-border/50">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                    {/* Copyright */}
                    <motion.div
                        className="text-center md:text-left"
                        initial={{opacity: 0, y: 20}}
                        whileInView={{opacity: 1, y: 0}}
                        transition={{duration: 0.6}}
                        viewport={{once: true}}
                    >
                        <p className="text-muted-foreground flex items-center gap-2 justify-center md:justify-start">
                            © {currentYear} Jensen Omega. Made with
                            <motion.span
                                animate={{scale: [1, 1.2, 1]}}
                                transition={{duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                            >
                                <Heart className="h-4 w-4 text-red-500 fill-current"/>
                            </motion.span>
                        </p>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex gap-4"
                        initial={{opacity: 0, y: 20}}
                        whileInView={{opacity: 1, y: 0}}
                        transition={{duration: 0.6, delay: 0.2}}
                        viewport={{once: true}}
                    >
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                className="flex items-center justify-center w-10 h-10 bg-card hover:bg-primary/20 rounded-lg transition-colors"
                                whileHover={{scale: 1.1, y: -2}}
                                whileTap={{scale: 0.95}}
                                initial={{opacity: 0, scale: 0.8}}
                                whileInView={{opacity: 1, scale: 1}}
                                transition={{duration: 0.4, delay: 0.4 + index * 0.1}}
                                viewport={{once: true}}
                            >
                                <social.icon className="h-4 w-4"/>
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* Back to Top Button */}
                <motion.button
                    onClick={scrollToTop}
                    className="fixed right-5 bottom-5 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow z-50"
                    initial={{opacity: 0, scale: 0}}
                    animate={{
                        opacity: showScrollTop ? 1 : 0,
                        scale: showScrollTop ? 1 : 0,
                        ...(isAtBottom && {
                            scale: [1, 1.2, 1],
                            transition: {
                                scale: {
                                    duration: 0.8,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "easeInOut"
                                }
                            }
                        })
                    }}
                    whileHover={{scale: showScrollTop ? 1.1 : 0}}
                    whileTap={{scale: 0.9}}
                    transition={{
                        opacity: {duration: 0.3},
                        scale: {duration: 0.3}
                    }}
                >
                    <ArrowUpFromLine className="h-5 w-5"/>
                </motion.button>
            </div>
        </footer>
    )
}