export const About = () => {
    return (
        <section className="about bg-app-gray w-full px-40 pt-20 pb-40" id="about">
            <h2 className="text-5xl font-semibold text-app-yellow">Who Is Banke</h2>
            <div className="flex">
                <div className="text-white relative">
                    <img src="question-profile.png" alt="" className="w-80 h-80 block mt-5" />
                    <div className="absolute w-80 h-80 top-14 left-10 bg-transparent border-2 border-app-light-gray" />
                </div>
                <p className="flex-1 ml-20 text-white mt-10 text-lg/8 text-justify font-mono">I’m Chelsea Banke, a <b>Software Engineer</b> passionate about building scalable applications and automating workflows. Currently finishing my <b>Master’s in Computer Engineering</b> at the University of Bamenda (graduating Dec 2025. I also hold a <b> Bachelor’s in Computer Engineering.</b> With hands-on experience developing AI-powered support systems, billing reconciliation platforms, and management dashboards using React, Node.js, Spring Boot, PostgreSQL, and Docker, I focus on creating smart, user-centered solutions that make technology work seamlessly.</p>
            </div>
        </section>
    )
}