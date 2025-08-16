import {useEffect, useState} from "react"
import {AnimatePresence, motion} from "framer-motion"
import {Button} from "@/components/ui/button"
import {Download, Menu, ScrollText, X} from "lucide-react"

const navItems = [
    {name: "Home", href: "#home"},
    {name: "About", href: "#about"},
    {name: "Services", href: "#services"},
    {name: "Projects", href: "#projects"},
    {name: "Experience", href: "#experience"},
    {name: "Contact", href: "#contact"},
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50" : "bg-transparent"
            }`}
            initial={{y: -100}}
            animate={{y: 0}}
            transition={{duration: 0.6}}
        >
            <div className="max-w-7xl mx-auto px-4 py-2">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <motion.div className="text-xl font-bold" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>
                        Asfak Ahmed .
                    </motion.div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                                whileHover={{y: -2}}
                                whileTap={{y: 0}}
                            >
                                {item.name}
                                <motion.div
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary origin-left"
                                    initial={{scaleX: 0}}
                                    whileHover={{scaleX: 1}}
                                    transition={{duration: 0.3}}
                                />
                            </motion.a>
                        ))}

                        <motion.div whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>
                            <Button size="lg" className="bg-primary hover:bg-primary/90">
                                <ScrollText size={20}/>
                                Resume
                            </Button>
                        </motion.div>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}
                                   whileTap={{scale: 0.95}}>
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{rotate: -90, opacity: 0}}
                                    animate={{rotate: 0, opacity: 1}}
                                    exit={{rotate: 90, opacity: 0}}
                                    transition={{duration: 0.2}}
                                >
                                    <X className="h-6 w-6"/>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{rotate: 90, opacity: 0}}
                                    animate={{rotate: 0, opacity: 1}}
                                    exit={{rotate: -90, opacity: 0}}
                                    transition={{duration: 0.2}}
                                >
                                    <Menu className="h-6 w-6"/>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="md:hidden"
                            initial={{opacity: 0, height: 0}}
                            animate={{opacity: 1, height: "auto"}}
                            exit={{opacity: 0, height: 0}}
                            transition={{duration: 0.3}}
                        >
                            <div
                                className="py-4 space-y-2 bg-background/95 backdrop-blur-md rounded-lg mt-2 border border-border/50">
                                {navItems.map((item, index) => (
                                    <motion.a
                                        key={item.name}
                                        href={item.href}
                                        className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
                                        onClick={() => setIsOpen(false)}
                                        initial={{opacity: 0, x: -20}}
                                        animate={{opacity: 1, x: 0}}
                                        transition={{delay: index * 0.1}}
                                        whileTap={{scale: 0.98}}
                                    >
                                        {item.name}
                                    </motion.a>
                                ))}
                                <motion.div
                                    className="px-4 py-2"
                                    initial={{opacity: 0, x: -20}}
                                    animate={{opacity: 1, x: 0}}
                                    transition={{delay: navItems.length * 0.1}}
                                >
                                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                                        <Download className="mr-2 h-4 w-4"/>
                                        Resume
                                    </Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    )
}
