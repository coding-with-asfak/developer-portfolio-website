import {motion, useScroll} from "framer-motion"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ServicesSection from "@/components/services-section"
import ProjectsSection from "@/components/projects-section"
import ExperienceSection from "@/components/experience-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import SkillsSection from "@/components/skill-section.tsx";

export default function Portfolio() {
    const {scrollYProgress} = useScroll()

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar/>

            {/* Main Content */}
            <main>
                <HeroSection/>
                <AboutSection/>
                <SkillsSection/>
                <ServicesSection/>
                <ProjectsSection/>
                <ExperienceSection/>
                <ContactSection/>
            </main>

            <Footer/>

            {/* Scroll Progress Indicator */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary z-50"
                style={{scaleX: scrollYProgress, transformOrigin: "0%"}}
            />
        </div>
    )
}
