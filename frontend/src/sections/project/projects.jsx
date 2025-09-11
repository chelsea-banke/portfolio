export const Projects = ()=>{
    const project = [
        {
            name: 'Mednet',
            description: "Built a prepaid billing reconciliation system integrating ENEO's internal database with third-party payment platforms, ensuring seamless data synchronization Automated reconciliation tasks using Node.js and SQL",
            tools: ['react', 'tailwind', 'express'],
            code: '',
            design: '',
            live: ''
        }
    ]
    return(
        <section className="min-h-screen w-full py-40 bg-app-gray px-40 max-[1000px]:px-20 max-[900px]:px-20 max-[700px]:px-10" id="projects">
            <h2 className="text-5xl font-semibold text-app-yellow max-[900px]:text-4xl max-[700px]:text-4xl">My Works</h2>
            <div className="mt-10">
                {project.map(project =>{return (
                    <div className="flex gap-x-10 gap-y-5 max-[900px]:flex-col">
                        <div>
                            <img src="mednet.png" alt="" />
                        </div>
                        <div>
                            <h3 className="text-app-yellow text-3xl font-semibold max-[900px]:text-3xl">{project.name}</h3>
                            <p className="text-white font-mono text-justify mt-2 max-[900px]:text-sm">{project.description}</p>
                            <div className="mt-4">
                                {project.tools.map(tool => {return (
                                    <img src={`${tool}.svg`} alt="" className="w-6 inline mr-2"/>
                                )})}
                            </div>
                            <div className="mt-4 flex gap-4">
                                <a href={project.code} className="bg-white px-4 py-1 h-fit">Code</a>
                                <a href={project.design} className="bg-white px-4 py-1 h-fit">Design</a>
                                <a href={project.live} className="bg-white px-4 py-1 h-fit">Live</a>
                            </div>
                        </div>
                    </div>
                )})}
            </div>
        </section>
    )
}