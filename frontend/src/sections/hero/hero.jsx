import resume from '../../assets/resume.pdf';
import Typewriter from 'typewriter-effect';

export const Hero = () => {
    return (
        <section className="hero h-screen w-full flex bg-app-yellow" id="home">
            <div className="w-4/6 bg-app-gray pt-40 px-40 text-white relative  max-[1000px]:px-20  max-[900px]:px-10">
                <h1 className="text-6xl font-semibold max-[900px]:text-5xl  max-[700px]:text-3xl">
                    <Typewriter
                        options={{
                            strings: ['Software', 'Engineer .'],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h1>
                <p className="mt-4 text-xl font-mono max-[900px]:text-base max-[900px]:text-justify max-[400px]:text-sm max-[700px]:text-left">Passionate about designing and building scalable applications, and delivering user-focused digital solutions that drive efficiency and impact.</p>
                <div className='w-fit'>
                    <a className="bg-white text-app-gray px-8 py-4 mt-4 font-semibold text-xl max-[900px]:text-base max-[700px]:text-sm max-[700px]:mt-5 block w-fit hover:bg-app-gray hover:text-white border max-[400px]:p-2" href={resume} download>Download Resume</a>
                    <a className="bg-app-gray text-white px-8 py-4 mt-4 font-semibold text-xl max-[900px]:text-base max-[700px]:text-sm max-[700px]:mt-5 block w-full text-center hover:bg-white hover:text-app-gray border max-[400px]:p-2" href="#contact">Contact Now! </a>
                </div>
                <img src="white-rect.png" className="absolute bottom-20  max-[700px]:bottom-0" alt="" />
                <img src="abstract-2.png" alt="" className="w-100 absolute right-0 hidden max-[700px]:block" />
            </div>
            <div className="flex-1 py-40 relative dotted-bg bg-app-yellow">
                <img src="profile.jpg" alt="" className="w-72 absolute left-[-30%] z-10 max-[900px]:w-40 max-[900px]:left-[-25px] dub" />
                <img src="abstract.png" alt="" className="w-100 absolute" />
            </div>
        </section>
    )
}