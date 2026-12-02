import { LuUsers, LuShoppingCart, LuPanelLeftClose } from "react-icons/lu";
import { Link, NavLink } from "react-router-dom";
import UserData from "./userData";
import DeleteModel from "./deleteModel";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

export default function Header() {

    const [isOpen, setIsOpen] = useState(false);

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


                {/* Navigation */}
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

                    {/* Admin */}
                    <Link
                        to="/admin"
                        className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 sm:flex"
                    >
                        <LuUsers size={18} />
                        <span>Admin</span>
                    </Link>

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
                        <div className="flex flex-col bg-primary gap-1 px-4 py-5 m-1">

                            <a
                                href="/"
                                className=" rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Home
                            </a>

                            <a
                                href="/product"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Products
                            </a>

                            <a
                                href="/about"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                About
                            </a>

                            <a
                                href="/contact"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Contact
                            </a>

                            <a
                                href="/cart"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Cart
                            </a>

                            <a
                                href="/login"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Log out
                            </a>

                            <a
                                href="/register"
                                className="rounded-lg px-4 py-3 text-lg font-semibold text-secondary hover:bg-secondary/30"
                            >
                                Register
                            </a>

                            <div className="left-0  text-lg text-secondary hover:bg-secondary/30 absolute bottom-1 h-15 w-75 bg-accent "><UserData /></div>

                        </div>

                    </div>

                </div>

            )}

        </header>

    );

}
