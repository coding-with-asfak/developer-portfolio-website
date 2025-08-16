import {motion} from "framer-motion";

const BackgroundAnimations = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                className="absolute top-20 left-10 text-white/40 font-mono text-sm"
                animate={{
                    y: [-20, 20, -20],
                    opacity: [0.2, 0.5, 0.2],
                }}
                transition={{duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
            >
                {"const developer = () => {"}
                <br/>
                {'  return "awesome";'}
                <br/>
                {"}"}
            </motion.div>

            <motion.div
                className="absolute top-40 right-20 text-white/40 font-mono text-xs"
                animate={{
                    y: [20, -20, 20],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1}}
            >
                {"<Component />"}
            </motion.div>

            <motion.div
                className="absolute bottom-40 left-20 text-white/40 font-mono text-sm"
                animate={{
                    y: [-15, 15, -15],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2}}
            >
                npm install awesome
            </motion.div>

            {Array.from({length: 8}).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-white/30 font-mono text-xs"
                    style={{
                        left: `${10 + i * 12}%`,
                        top: "-10%",
                    }}
                    animate={{
                        y: ["0vh", "110vh"],
                        opacity: [0, 0.5, 0],
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                        delay: i * 0.5,
                    }}
                >
                    {Array.from({length: 20}).map((_, j) => (
                        <div key={j} className="mb-2">
                            {Math.random() > 0.5 ? "1" : "0"}
                        </div>
                    ))}
                </motion.div>
            ))}

            <motion.div
                className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30"
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, 180, 360],
                }}
                transition={{duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
            />

            <motion.div
                className="absolute bottom-1/3 right-1/3 w-3 h-3 border border-primary/30"
                animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                }}
                transition={{duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear"}}
            />
        </div>
    )
}

export default BackgroundAnimations;