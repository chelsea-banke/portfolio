import Typewriter from 'typewriter-effect';

export const Skills = ()=>{
    const tools = ['html', 'css', 'javascript', 'tailwind', 'react', 'typescript', 'java', 'springboot', 'express', 'postgresql', 'mysql', 'n8n']
    return (
        <section className="min-h-screen w-full pb-40 pl-40 flex max-[1000px]:pl-20  max-[700px]:flex-col max-[420px]:pl-10" id="skills">
            <div className="w-7/12 flex flex-col justify-between max-[700px]:w-full">
                <div className="flex justify-between">
                    <h2 className="mt-20 [writing-mode:vertical-rl] [text-orientation:upright] text-5xl tracking-[15px]  max-[700px]:text-3xl max-[700px]:font-semibold  max-[700px]:pr-10 max-[700px]:tracking-[35px]">TooLS</h2>
                    <ul className="w-full ml-20 bg-app-light-gray text-2xl px-20 h-fit py-24 flex flex-col gap-5 font-mono max-[1000px]:text-xl max-[1000px]:gap-3 max-[1000px]:px-10  max-[700px]:h-[95%] max-[700px]:ml-0  max-[700px]:pr-2 max-[372px]:pb-16 max-[372px]:text-lg">
                        <li>Frontend Devlopment</li>
                        <li>Mobile App Dev</li>
                        <li>Backend Development</li>
                        <li>API Intergration</li>
                        <li>AI Automation</li>
                    </ul>
                </div>
                <h2 className="text-5xl tracking-[50px]  max-[700px]:mb-5 max-[700px]:text-3xl  max-[700px]:font-semibold  max-[700px]:tracking-[30px] max-[400px]:tracking-[20px]">
                    <Typewriter
                        options={{
                            strings: ["&Skills"],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h2>
            </div>
            <div className="bg-app-gray flex-1 pr-40 py-20 pl-20 flex flex-wrap gap-5 gap-y-0 max-[1000px]:pl-10 max-[1000px]:pr-20 max-[700px]:gap-y-20 max-[700px]:pr-10">
                {tools.map(tool => {return (
                    <img src={`${tool}.svg`} alt="" className="mt-[-40px] w-12 max-[1000px]:w-8"/>
                )})}
            </div>
        </section>
    )
}