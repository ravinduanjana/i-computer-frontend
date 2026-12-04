
import { LuUsers, LuShoppingCart, LuPanelLeftClose } from "react-icons/lu";
import { Link, NavLink } from "react-router-dom";
import UserData from "./userData";
import { GiHamburgerMenu } from "react-icons/gi";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Header() {

    const [isOpen, setIsOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    // Check logged-in user's role
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            setIsAdmin(false);
            return;
        }

        axios.get(import.meta.env.VITE_API_URL + "/users/profile", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        .then((response) => {
            setIsAdmin(response.data.role === "admin");
        })
        .catch((error) => {
            console.error("Failed to fetch user profile:", error);
            setIsAdmin(false);
        });

    }, []);


    const navLinkClass = ({ isActive }) =>
        `relative px-3 py-2 text-[15px] font-semibold transition-all duration-200
        ${
            isActive
                ? "text-black"
                : "text-black hover:text-white"
        }
        after:absolute after:bottom-0 after:left-3 after:h-[2px]
        after:bg-black after:transition-all after:duration-300
        ${
            isActive
                ? "after:w-[calc(100%-24px)]"
                : "after:w-0 hover:after:w-[calc(100%-24px)]"
        }`;


    // Mobile navigation link style
    const mobileLinkClass =
        "rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30";


    return (

        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-accent shadow-sm backdrop-blur-md">

            {/* Mobile Menu Icon */}
            <GiHamburgerMenu
                onClick={() => setIsOpen(true)}
                color="black"
                className="absolute top-5 left-2 -translate-y-1/2 lg:hidden cursor-pointer text-xl"
            />


            <div className="mx-auto flex h-[85px] max-w-[1600px] items-center justify-between px-6 lg:px-10">

                {/* Logo and Brand */}
                <Link
                    to="/"
                    className="flex shrink-0 items-center gap-3"
                >

                    <img
                        src="/logo.png"
                        alt="i-Computers Logo"
                        className="h-[100px] w-[100px] text-white object-contain"
                    />

                    <div className="flex flex-col">

                        <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                            i-<span className="text-black">Computers</span>
                        </h1>

                        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-shadow-black">
                            Technology Store
                        </p>

                    </div>

                </Link>


                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-3 lg:flex">

                    <NavLink to="/" end className={navLinkClass}>
                        Home
                    </NavLink>

                    <NavLink to="/product" className={navLinkClass}>
                        Products
                    </NavLink>

                    <NavLink to="/about" className={navLinkClass}>
                        About
                    </NavLink>

                    <NavLink to="/contact" className={navLinkClass}>
                        Contact
                    </NavLink>


                    {/* Admin link - Only visible to admin users */}
                    {isAdmin && (
                        <NavLink to="/admin" className={navLinkClass}>
                            Admin
                        </NavLink>
                    )}


                    <NavLink
                        to="/cart"
                        className={({ isActive }) =>
                            `ml-1 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                isActive
                                    ? "bg-sky-100 text-sky-700"
                                    : "text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                            }`
                        }
                    >
                        <LuShoppingCart size={19} />
                        Cart
                    </NavLink>

                </nav>


                {/* Right Side Actions */}
                <div className="flex shrink-0 items-center gap-3 sm:gap-5">

                


                    {/* User Profile */}
                    <div className="flex items-center">
                        <UserData />
                    </div>

                </div>

            </div>


            {/* Mobile Sidebar */}
            {isOpen && (

                <div
                    className="fixed inset-0 z-[100] h-screen w-full bg-black/50"
                    onClick={() => setIsOpen(false)}
                >

                    <div
                        className="flex h-full w-[300px] max-w-[85%] flex-col bg-white shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Mobile Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">

                            <Link
                                to="/"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3"
                            >

                                <img
                                    src="/logo.png"
                                    alt="i-Computers Logo"
                                    className="h-[48px] w-[48px] object-contain"
                                />

                                <div className="flex flex-col">

                                    <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
                                        i<span className="text-sky-500">Computers</span>
                                    </h1>

                                    <p className="text-[9px] font-semibold uppercase tracking-[2px] text-slate-400">
                                        Technology Store
                                    </p>

                                </div>

                            </Link>

                            <LuPanelLeftClose
                                onClick={() => setIsOpen(false)}
                                className="cursor-pointer text-2xl text-slate-700 hover:text-sky-600"
                            />

                        </div>


                        {/* Mobile Navigation */}
                        <div className="relative m-1 flex flex-1 flex-col gap-1 overflow-y-auto bg-primary px-4 py-5">

                            <Link
                                to="/"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Home
                            </Link>


                            <Link
                                to="/product"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Products
                            </Link>


                            <Link
                                to="/about"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                About
                            </Link>


                            <Link
                                to="/contact"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Contact
                            </Link>


                        


                            <Link
                                to="/cart"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Cart
                            </Link>


                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Login
                            </Link>


                            <Link
                                to="/register"
                                onClick={() => setIsOpen(false)}
                                className={mobileLinkClass}
                            >
                                Register
                            </Link>


                            {/* User Profile */}
                            <div className="mt-auto flex min-h-[70px] items-center justify-center bg-accent px-2">
                                <UserData />
                            </div>

                        </div>

                    </div>

                </div>

            )}

        </header>

    );

}
