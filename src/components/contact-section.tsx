import type React from "react"
import {useRef, useState} from "react"

import {motion, useInView} from "framer-motion"
import {Card} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Textarea} from "@/components/ui/textarea"
import {Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Twitter} from "lucide-react"

export default function ContactSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, {once: true, margin: "-100px"})
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission
        console.log("Form submitted:", formData)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    return (
        <section id="contact" className="py-20 px-4" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.6}}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Let's Work <span className="text-primary">Together</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Have a project in mind? I'd love to hear about it. Let's discuss how we can bring your vision to
                        life with
                        cutting-edge technology and exceptional design.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12">
                    <motion.div
                        className="lg:col-span-2 space-y-8"
                        initial={{opacity: 0, x: -50}}
                        animate={isInView ? {opacity: 1, x: 0} : {}}
                        transition={{duration: 0.8, delay: 0.2}}
                    >
                        <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                            <motion.div
                                className="flex items-center gap-4 mb-6"
                                initial={{opacity: 0, y: 20}}
                                animate={isInView ? {opacity: 1, y: 0} : {}}
                                transition={{duration: 0.6, delay: 0.4}}
                            >
                                <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl">
                                    <MessageCircle className="h-6 w-6 text-primary-foreground"/>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Let's Chat</h3>
                                    <p className="text-muted-foreground text-sm">I'm always excited to discuss new
                                        projects</p>
                                </div>
                            </motion.div>

                            {/* Contact Details */}
                            <div className="space-y-4">
                                {[
                                    {
                                        icon: Mail,
                                        label: "Email",
                                        value: "jensen@example.com",
                                        href: "mailto:jensen@example.com"
                                    },
                                    {icon: Phone, label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567"},
                                    {icon: MapPin, label: "Location", value: "San Francisco, CA", href: "#"},
                                ].map((contact, index) => (
                                    <motion.a
                                        key={contact.label}
                                        href={contact.href}
                                        className="flex items-center gap-4 p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-all duration-300 group"
                                        initial={{opacity: 0, y: 20}}
                                        animate={isInView ? {opacity: 1, y: 0} : {}}
                                        transition={{duration: 0.6, delay: 0.6 + index * 0.1}}
                                        whileHover={{x: 5, scale: 1.02}}
                                    >
                                        <div
                                            className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                                            <contact.icon className="h-5 w-5 text-primary"/>
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm text-muted-foreground">{contact.label}</p>
                                            <p className="font-semibold">{contact.value}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <motion.div
                                className="pt-6 mt-6 border-t border-border/50"
                                initial={{opacity: 0, y: 20}}
                                animate={isInView ? {opacity: 1, y: 0} : {}}
                                transition={{duration: 0.6, delay: 0.9}}
                            >
                                <h4 className="font-semibold mb-4">Follow Me</h4>
                                <div className="flex gap-3">
                                    {[
                                        {icon: Github, href: "#", label: "GitHub", color: "hover:bg-gray-600"},
                                        {icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:bg-blue-600"},
                                        {icon: Twitter, href: "#", label: "Twitter", color: "hover:bg-sky-500"},
                                    ].map((social) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            className={`flex items-center justify-center w-12 h-12 bg-card rounded-xl transition-all duration-300 ${social.color} hover:text-white`}
                                            whileHover={{scale: 1.1, y: -2}}
                                            whileTap={{scale: 0.95}}
                                        >
                                            <social.icon className="h-5 w-5"/>
                                        </motion.a>
                                    ))}
                                </div>
                            </motion.div>
                        </Card>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-3"
                        initial={{opacity: 0, x: 50}}
                        animate={isInView ? {opacity: 1, x: 0} : {}}
                        transition={{duration: 0.8, delay: 0.4}}
                    >
                        <Card
                            className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300">
                            <motion.div
                                className="mb-8"
                                initial={{opacity: 0, y: 20}}
                                animate={isInView ? {opacity: 1, y: 0} : {}}
                                transition={{duration: 0.6, delay: 0.6}}
                            >
                                <h3 className="text-2xl font-bold mb-2">Send me a message</h3>
                                <p className="text-muted-foreground">
                                    Fill out the form below and I'll get back to you as soon as possible.
                                </p>
                            </motion.div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <motion.div
                                        initial={{opacity: 0, y: 20}}
                                        animate={isInView ? {opacity: 1, y: 0} : {}}
                                        transition={{duration: 0.6, delay: 0.7}}
                                    >
                                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                                            Full Name *
                                        </label>
                                        <Input
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            required
                                            className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                                        />
                                    </motion.div>
                                    <motion.div
                                        initial={{opacity: 0, y: 20}}
                                        animate={isInView ? {opacity: 1, y: 0} : {}}
                                        transition={{duration: 0.6, delay: 0.8}}
                                    >
                                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                                            Email Address *
                                        </label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            required
                                            className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                                        />
                                    </motion.div>
                                </div>

                                <motion.div
                                    initial={{opacity: 0, y: 20}}
                                    animate={isInView ? {opacity: 1, y: 0} : {}}
                                    transition={{duration: 0.6, delay: 0.9}}
                                >
                                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                                        Subject *
                                    </label>
                                    <Input
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Project Discussion"
                                        required
                                        className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                                    />
                                </motion.div>

                                <motion.div
                                    initial={{opacity: 0, y: 20}}
                                    animate={isInView ? {opacity: 1, y: 0} : {}}
                                    transition={{duration: 0.6, delay: 1.0}}
                                >
                                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                                        Message *
                                    </label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project, timeline, and budget..."
                                        rows={6}
                                        required
                                        className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors resize-none"
                                    />
                                </motion.div>

                                <motion.div
                                    initial={{opacity: 0, y: 20}}
                                    animate={isInView ? {opacity: 1, y: 0} : {}}
                                    transition={{duration: 0.6, delay: 1.1}}
                                >
                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 transition-all duration-300 hover:scale-[1.02]"
                                    >
                                        <Send className="mr-2 h-5 w-5"/>
                                        Send Message
                                    </Button>
                                </motion.div>
                            </form>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
