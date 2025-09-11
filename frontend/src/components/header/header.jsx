export const Header = () => {
    return (
        <header className="header w-full flex justify-between px-28 py-8 fixed z-50 backdrop-blur-md">
            <div className="w-2/3 flex justify-between">
                <h1 className="text-4xl font-bold text-app-yellow text-blend">Banke</h1>
                <nav>
                    <ul className="flex gap-8 text-lg mt-2 px-10 text-white text-blend">
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills/Tools</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
            <ul className="flex gap-8">
                <li className="bg-app-yellow p-1"><a href="#about"><img src="linkedin.svg" alt="" /></a></li>
                <li className="bg-app-yellow p-1"><a href="#projects"><img src="github.svg" alt="" /></a></li>
                <li className="bg-app-yellow p-1"><a href="#contact"><img src="x.svg" alt="" /></a></li>
            </ul>
        </header>
    )
}