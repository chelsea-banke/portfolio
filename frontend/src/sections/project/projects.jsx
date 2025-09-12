export const Projects = ()=>{
    const project = [
        {
            name: 'Light Support',
            description: "A geolocation-based fault reporting and resolution platform that lets customers log issues in real time. An integrated AI agent handles first-level queries, dispatches field teams for on-site faults, and keeps users updated through a chat-style interface. The system reduces resolution times and minimizes manual intervention, giving businesses a scalable way to manage client support.",
            tools: ['react', 'tailwind', 'express', 'mysql'],
            code: 'https://github.com/chelsea-banke/Light_support',
            poster: 'light-support.png',
            design: '',
            live: ''
        },
        {
            name: 'Mednet',
            description: "A secure digital platform for storing and managing patient records. Mednet enables doctors, nurses, and administrators to access real-time patient data, streamline hospital workflows, and improve decision-making. Features include role-based access, appointment scheduling, and medical history tracking, all built with data privacy and compliance in mind.",
            tools: ['react', 'tailwind', 'springboot', 'postgresql'],
            poster: 'mednet.png',
            code: '',
            design: '',
            live: ''
        },
        {
            name: 'Log-R',
            description: "A centralized system that simplifies the process of assigning, monitoring, and evaluating interns. Log-R connects students, supervisors, and administrators in a single platform where tasks, progress reports, and evaluations can be tracked. It improves transparency, reduces administrative overhead, and provides students with structured feedback throughout their internship journey.",
            tools: ['react', 'tailwind', 'express', 'mysql'],
            poster: '',
            code: 'https://github.com/chelsea-banke/logr',
            design: '',
            live: ''
        },
    ]
    return(
        <section className="min-h-screen w-full py-40 bg-app-gray px-40 max-[1000px]:px-20 max-[900px]:px-20 max-[700px]:px-10" id="projects">
            <h2 className="text-5xl font-semibold text-app-yellow max-[900px]:text-4xl max-[700px]:text-4xl">My Works</h2>
            <div className="mt-10 flex flex-col gap-y-20">
                {project.map(project =>{return (
                    <div className="flex gap-x-10 gap-y-5 max-[900px]:flex-col">
                        <div className="w-1/3 max-[900px]:w-full overflow-hidden">
                        {project.poster == "" ?
                            <img src="empty-image.jpg" alt="" className="w-full border" />
                            : 
                            <img src={project.poster} alt="" className="w-full border hover:scale-125 hover:cursor-pointer" />
                        }
                        </div>
                        <div className="flex-1">
                            <h3 className="text-app-yellow text-3xl font-semibold max-[900px]:text-3xl">{project.name}</h3>
                            <p className="text-white font-mono text-justify mt-2 max-[900px]:text-sm">{project.description}</p>
                            <div className="flex gap-2">
                                <div className="mt-4 flex gap-4">
                                    <a href={project.code} className="bg-white px-4 text-sm py-1 h-fit hover:bg-app-gray hover:text-white border">Code</a>
                                    <a href={project.design} className="bg-white px-4 text-sm py-1 h-fit hover:bg-app-gray hover:text-white border">Design</a>
                                    <a href={project.live} className="bg-white px-4 text-sm py-1 h-fit hover:bg-app-gray hover:text-white border">Live</a>
                                </div>
                                <div className="mt-4">
                                    {project.tools.map(tool => {return (
                                        <img src={`${tool}.svg`} alt="" className="w-6 inline mr-2 hover:scale-110"/>
                                    )})}
                                </div>
                            </div>
                        </div>
                    </div>
                )})}
            </div>
        </section>
    )
}