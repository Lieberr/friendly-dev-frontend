import { NavLink } from "react-router";
import { FaLaptopCode } from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";



const NavBar = () => {
    const base = 'transition hover:text-blue-400';
    const active = 'text-blue-400 font-semibold'

    const [isOpen, setIsOpen] = useState(false)

    return ( 
        <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink to='/' className="flex items-center gap-2 text-lg font-bold text-blue-300">
                    <FaLaptopCode className="text-blue-400 text-xl" />
                    <span>Portfólio Project</span>
                </NavLink>


                {/* DESKTOP */}

                <div className="hidden md:flex items-center gap-6">
                    <div className="space-x-6 text-sm text-gray-300">
                        <NavLink className={({ isActive }) => isActive ? active : base } to='/'>Home</NavLink>
                        <NavLink className={({ isActive }) => isActive ? active : base } to='/projects'>Projects</NavLink>
                        <NavLink className={({ isActive }) => isActive ? active : base } to='/blog'>Blog</NavLink>
                        <NavLink className={({ isActive }) => isActive ? active : base } to='/about'>About</NavLink>
                        <NavLink className={({ isActive }) => isActive ? active : base } to='/contact'>Contact</NavLink>
                    </div>
                </div>


                {/* MOBILE */}

                <div className="md:hidden flex items-center">
                    <button onClick={() => setIsOpen(!isOpen)} 
                    className="text-blue-400 text-xl cursor-pointer" title="menu">
                        {isOpen ? <IoMdClose /> : <RxHamburgerMenu />}
                    </button>
                </div>
            </div>


            {
                isOpen && (
                    <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center">
                        <NavLink onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? active : base } to='/'>Home</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? active : base } to='/projects'>Projects</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? active : base } to='/blog'>Blog</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? active : base } to='/about'>About</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? active : base } to='/contact'>Contact</NavLink>
                    </div>
                )
            }
        </nav>
     );
}
 
export default NavBar;