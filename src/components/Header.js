import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function Header() {
    const [toggleMenu, setToggleMenu] = useState(false);

    return (
        <header className="flex justify-between items-center px-5 py-2 bg-primary shadow-md">
            <a className="font-bold text-black text-lg hover:text-black transition-colors duration-300" href="#">
                My Resume
            </a>
            
            {/* Desktop Nav */}
            <nav className="hidden md:block">
                <ul className="flex gap-6 text-white font-medium">
                    <li><a className="hover:text-black transition-colors duration-300" href="/">Home</a></li>
                    <li><a className="hover:text-black transition-colors duration-300" href="/#about">About</a></li>
                    <li><a className="hover:text-black transition-colors duration-300" href="/#projects">Projects</a></li>
                    <li><a className="hover:text-black transition-colors duration-300" href="/#resume">Resume</a></li>
                    <li><a className="hover:text-black transition-colors duration-300" href="/#contact">Contact</a></li>
                </ul>
            </nav>

            {/* Mobile Nav */}
            {toggleMenu && (
                <nav className="absolute top-14 right-5 bg-primary rounded-lg shadow-lg md:hidden">
                    <ul
                        onClick={() => setToggleMenu(!toggleMenu)}
                        className="flex flex-col text-white p-4 space-y-3"
                    >
                        <li><a className="hover:text-black transition-colors duration-300" href="#">Home</a></li>
                        <li><a className="hover:text-black transition-colors duration-300" href="#about">About</a></li>
                        <li><a className="hover:text-black transition-colors duration-300" href="#projects">Projects</a></li>
                        <li><a className="hover:text-black transition-colors duration-300" href="#resume">Resume</a></li>
                        <li><a className="hover:text-black transition-colors duration-300" href="#contact">Contact</a></li>
                    </ul>
                </nav>
            )}

            {/* Menu button (mobile) */}
            <button
                onClick={() => setToggleMenu(!toggleMenu)}
                className="block md:hidden p-2 rounded hover:bg-white/10"
            >
                <Bars3Icon className="text-white h-6" />
            </button>
        </header>
    )
}
