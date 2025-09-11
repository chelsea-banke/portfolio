    export const Hero = () => {
    return (
        <section className="hero h-screen w-full flex">
            <div className="w-4/6 bg-app-gray pt-40 px-40 text-white relative">
                <h1 className="text-6xl font-semibold">Software <br/> Engineer .</h1>
                <p className="mt-4 text-xl font-mono">Passionate about designing and building scalable applications, and delivering user-focused digital solutions that drive efficiency and impact.</p>
                <button className="bg-white text-app-gray px-8 py-4 mt-4 font-semibold text-xl">Download Resume</button>
                <img src="white-rect.png" className="absolute bottom-20" alt="" />
            </div>
            <div className="flex-1 bg-app-yellow py-40 relative">
                <img src="profile.jpg" alt="" className="w-72 absolute left-[-30%] z-10" />
                <div className="absolute w-72 h-72 bg-app-gray left-[-25%] top-48" />
                <img src="abstract.png" alt="" className="w-100 absolute" />
            </div>
        </section>
    )
}