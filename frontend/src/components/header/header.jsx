import { useState } from "react"

export const Header = () => {
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<header className="header w-full flex justify-between items-center px-28 py-8 fixed z-50 backdrop-blur-md max-[1000px]:px-10">
			<div className="w-2/3 flex justify-between items-center">
				<h1 className="text-4xl font-bold text-app-yellow text-blend max-[900px]:text-3xl hover:cursor-pointer hover:text-white tr">
                    <a href="#home">Banke</a>
                </h1>

				{/* Desktop Nav */}
				<nav className="max-[700px]:hidden">
					<ul className="flex text-lg mt-2 px-10 text-white text-blend max-[900px]:text-sm">
						<li className="hover:text-app-gray px-4 hover:bg-white hover:font-semibold transition-all"><a href="#about">About</a></li>
						<li className="hover:text-app-gray px-4 hover:bg-white hover:font-semibold transition-all"><a href="#skills">Skills/Tools</a></li>
						<li className="hover:text-app-gray px-4 hover:bg-white hover:font-semibold transition-all"><a href="#projects">Projects</a></li>
						<li className="hover:text-app-gray px-4 hover:bg-white hover:font-semibold transition-all"><a href="#contact">Contact</a></li>
					</ul>
				</nav>
			</div>

			{/* Social Links */}
			<ul className="flex gap-8 max-[700px]:gap-x-4 max-[700px]:bg-app-yellow">
				<li className="bg-app-yellow p-1 hover:bg-white"><a target="_blank" href="https://www.linkedin.com/in/chelsea-banke"><img src="linkedin.svg" className="max-[900px]:w-8" alt="" /></a></li>
				<li className="bg-app-yellow p-1 hover:bg-white"><a target="_blank" href="https://github.com/chelsea-banke"><img src="github.svg" className="max-[900px]:w-8" alt="" /></a></li>
				<li className="bg-app-yellow p-1 hover:bg-white"><a target="_blank" href="https://x.com/ChelseaBanke"><img src="x.svg" className="max-[900px]:w-8" alt="" /></a></li>
			</ul>

			{/* Hamburger Button */}
			<button
				className="hidden max-[700px]:block ml-4 text-app-gray bg-app-yellow focus:outline-none"
				onClick={() => setMenuOpen(!menuOpen)}
			>
				{
					menuOpen ? 
					<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
					</svg>
					:
					<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				}
			</button>

			{/* Mobile Menu */}
			{menuOpen && (
				<div className="absolute top-full left-0 w-full h-screen bg-black text-white shadow-lg max-[700px]:flex hidden flex-col justify-between pb-40">
					<ul className="flex flex-col gap-6 p-6 text-lg px-10">
						<li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
						<li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills/Tools</a></li>
						<li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
						<li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
					</ul>
                    <button className="text-xl border-2 rounded-full p-4 px-6 w-fit mx-auto" onClick={
                        () => setMenuOpen(false)
                    }>x</button>
				</div>
			)}
		</header>
	)
}
