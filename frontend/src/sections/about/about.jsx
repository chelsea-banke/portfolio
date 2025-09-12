import { motion } from "framer-motion"

export const About = () => {
    return (
        <section className="about bg-app-gray w-full px-40 pt-20 pb-40 max-[1000px]:px-20 max-[900px]:px-10" id="about">
            <h2 className="text-5xl font-semibold text-app-yellow max-[700px]:text-4xl">Who Is Banke</h2>
            <div className="flex gap-20 max-[700px]:flex-col max-[700px]:gap-10">
                <div className="text-white relative">
                    <img src="question-profile.png" alt="" className="w-80 h-80 block mt-5 max-[900px]:w-60 max-[900px]:h-60 dub" />
                    <motion.div
                        initial={{ rotate: -180, scale: 0.5, opacity: 0 }}
			            whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
			            transition={{ duration: 2, ease: "circInOut" }}
			            viewport={{ once: true, amount: 0.2 }} // play once when 20% in view
                        className="absolute w-80 h-80 top-14 left-10 bg-transparent border-2 border-app-light-gray  max-[900px]:w-60 max-[900px]:h-60"
                    />
                </div>
                <p className="flex-1 text-white mt-10 text-lg/8 text-justify font-mono max-[700px]:text-xs/8">I’m Chelsea Banke, a <b>Software Engineer</b> passionate about building scalable applications and automating workflows. Currently finishing my <b>Master’s in Computer Engineering</b> at the University of Bamenda (graduating Dec 2025. I also hold a <b> Bachelor’s in Computer Engineering.</b> With hands-on experience developing AI-powered support systems, billing reconciliation platforms, and management dashboards using React, Node.js, Spring Boot, PostgreSQL, and Docker, I focus on creating smart, user-centered solutions that make technology work seamlessly.</p>
            </div>
        </section>
    )
}