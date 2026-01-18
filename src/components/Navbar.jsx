import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        isActive
            ? "text-yellow-300 font-semibold"
            : "hover:text-gray-200";

    return (
        <nav className="bg-[#3d5787] text-white sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">

                    {/* LOGO */}
                    <NavLink to="/" className="flex items-center">
                        <img
                            src={logo}
                            alt="Logo"
                            className="h-16 w-auto object-contain"
                        />
                    </NavLink>

                    {/* DESKTOP MENU */}
                    <ul className="hidden md:flex gap-8 text-sm font-medium">
                        <NavLink to="/" className={linkClass}>HOME</NavLink>
                        <NavLink to="/about" className={linkClass}>ABOUT</NavLink>
                        <NavLink to="/service" className={linkClass}>SERVICE</NavLink>
                        <NavLink to="/gallery" className={linkClass}>GALLERY</NavLink>
                        <NavLink to="/appointment" className={linkClass}>APPOINTMENT</NavLink>
                        <NavLink to="/contact" className={linkClass}>CONTACT</NavLink>
                    </ul>

                    {/* MOBILE BUTTON */}
                    <button
                        className="md:hidden text-3xl"
                        onClick={() => setOpen(!open)}
                    >
                        ☰
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            {open && (
                <div className="md:hidden bg-[#3d5787] px-4 pb-4">
                    <ul className="flex flex-col gap-4 text-sm font-medium">
                        <NavLink to="/" onClick={() => setOpen(false)}>HOME</NavLink>
                        <NavLink to="/about" onClick={() => setOpen(false)}>ABOUT</NavLink>
                        <NavLink to="/service" onClick={() => setOpen(false)}>SERVICE</NavLink>
                        <NavLink to="/gallery" onClick={() => setOpen(false)}>GALLERY</NavLink>
                        <NavLink to="/appointment" onClick={() => setOpen(false)}>APPOINTMENT</NavLink>
                        <NavLink to="/contact" onClick={() => setOpen(false)}>CONTACT</NavLink>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
