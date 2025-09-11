export const Skills = ()=>{
    const tools = ['html', 'css', 'javascript', 'tailwind', 'react', 'typescript', 'java', 'springboot', 'express', 'postgresql', 'mysql', 'n8n']
    return (
        <section className="h-screen w-full pb-40 pl-40 flex">
            <div className="w-7/12 flex flex-col justify-between">
                <div className="flex justify-between">
                    <h2 className="mt-20 [writing-mode:vertical-rl] [text-orientation:upright] text-5xl tracking-[15px]">TooLS</h2>
                    <ul className="w-full ml-20 bg-app-light-gray text-2xl px-20 h-fit py-24 flex flex-col gap-5 font-mono">
                        <li>Frontend Devlopment</li>
                        <li>Mobile App Dev</li>
                        <li>Backend Development</li>
                        <li>API Intergration</li>
                        <li>AI Automation</li>
                    </ul>
                </div>
                <h2 className="text-5xl tracking-[50px]">&Skills</h2>
            </div>
            <div className="bg-app-gray flex-1 pr-40 py-20 pl-20 flex flex-wrap gap-5 gap-y-0">
                {tools.map(tool => {return (
                    <img src={`${tool}.svg`} alt="" className="mt-[-40px] w-12"/>
                )})}
            </div>
        </section>
    )
}