
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    FiArrowRight,
    FiCheckCircle,
    FiShield,
    FiTruck,
    FiHeadphones,
    FiAward,
    FiTarget,
    FiEye,
    FiHeart,
    FiUsers,
    FiShoppingBag,
    FiMonitor,
    FiCpu,
    FiSmartphone,
    FiChevronDown,
    FiMessageCircle,
    FiZap,
    FiRefreshCw,
    FiStar
} from "react-icons/fi";


export default function AboutPage() {

    const [activeFAQ, setActiveFAQ] = useState(0);

    const values = [
        {
            icon: <FiShield />,
            title: "Trust & Transparency",
            description:
                "We believe every customer deserves honest information, transparent pricing and a reliable shopping experience."
        },
        {
            icon: <FiAward />,
            title: "Quality First",
            description:
                "We focus on providing quality technology products that meet the needs of modern users."
        },
        {
            icon: <FiHeart />,
            title: "Customer Focus",
            description:
                "Your satisfaction matters. We aim to make every interaction simple, helpful and enjoyable."
        },
        {
            icon: <FiZap />,
            title: "Innovation",
            description:
                "Technology keeps evolving, and we are committed to helping customers discover the latest possibilities."
        }
    ];


    const benefits = [
        {
            icon: <FiShield />,
            title: "Reliable Shopping",
            description:
                "A straightforward shopping experience designed around clarity, convenience and customer confidence."
        },
        {
            icon: <FiTruck />,
            title: "Convenient Ordering",
            description:
                "Explore products, add your favourites to the cart and place your orders online with ease."
        },
        {
            icon: <FiHeadphones />,
            title: "Customer Assistance",
            description:
                "Our contact channels help customers get assistance with product and order-related questions."
        },
        {
            icon: <FiRefreshCw />,
            title: "Simple Experience",
            description:
                "Enjoy an organised online store with product information, account management and order tracking."
        }
    ];


    const categories = [
        {
            icon: <FiMonitor />,
            title: "Laptops & Desktops",
            description: "Computers for work, education and everyday productivity."
        },
        {
            icon: <FiCpu />,
            title: "Computer Components",
            description: "Explore components for building and upgrading computers."
        },
        {
            icon: <FiSmartphone />,
            title: "Accessories",
            description: "Useful technology accessories for your everyday needs."
        },
        {
            icon: <FiShoppingBag />,
            title: "Peripherals",
            description: "Discover devices that improve your computing experience."
        }
    ];


    const faqs = [
        {
            question: "What can I find at i Computers?",
            answer:
                "You can explore a range of technology products, including computers, laptops, components, accessories and peripherals. Product availability and specifications are displayed on the relevant product pages."
        },
        {
            question: "How can I place an order?",
            answer:
                "Browse our product catalogue, select a product, add it to your cart and proceed through the checkout process to submit your order."
        },
        {
            question: "Can I manage my orders online?",
            answer:
                "Yes. When you are signed in, you can visit the My Orders section to view the order information available through your account."
        },
        {
            question: "How can I contact i Computers?",
            answer:
                "Visit our Contact page to find the available contact options and send us your questions or enquiries."
        },
        {
            question: "Do I need an account to shop?",
            answer:
                "You can explore the product catalogue without an account. Creating an account allows you to access account features such as your profile and order history."
        }
    ];


    return (

        <div className="w-full bg-white text-[#01303F] overflow-hidden">


            {/* ===================================== */}
            {/* HERO SECTION */}
            {/* ===================================== */}

            <section className="relative bg-[#F1F7FA]">

                <div className="absolute inset-0 overflow-hidden pointer-events-none">

                    <div className="absolute -top-32 -right-20 w-[500px] h-[500px] rounded-full bg-[#02A9F7]/10 blur-3xl"></div>

                    <div className="absolute bottom-0 -left-32 w-[400px] h-[400px] rounded-full bg-[#75CFF0]/20 blur-3xl"></div>

                </div>


                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">


                        {/* Hero Content */}

                        <div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-100 text-[#0189C9] text-xs font-bold tracking-wider uppercase mb-7 shadow-sm">

                                <span className="w-2 h-2 rounded-full bg-[#02A9F7]"></span>

                                Welcome to i Computers

                            </div>


                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight">

                                Technology for

                                <span className="block text-[#02A9F7] mt-2">
                                    a Smarter Tomorrow.
                                </span>

                            </h1>


                            <p className="mt-7 text-base sm:text-lg text-slate-600 leading-8 max-w-xl">

                                Discover technology that moves you forward. At i Computers, we aim to make finding the right computing products easier, more convenient and more accessible.

                            </p>


                            <div className="flex flex-wrap gap-4 mt-9">

                                <Link
                                    to="/product"
                                    className="inline-flex items-center gap-3 px-7 py-4 bg-[#02A9F7] text-white rounded-xl font-bold text-sm hover:bg-[#0189C9] transition-all shadow-lg shadow-sky-200 hover:-translate-y-1"
                                >

                                    Explore Products

                                    <FiArrowRight size={18} />

                                </Link>


                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-3 px-7 py-4 bg-white border border-slate-200 text-[#01303F] rounded-xl font-bold text-sm hover:border-[#02A9F7] hover:text-[#02A9F7] transition-all"
                                >

                                    Contact Us

                                    <FiMessageCircle size={18} />

                                </Link>

                            </div>


                            <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-slate-200">

                                <div>

                                    <p className="text-sm font-bold text-[#01303F]">
                                        Your Technology Destination
                                    </p>

                                    <p className="text-xs text-slate-500 mt-1">
                                        Explore. Discover. Experience.
                                    </p>

                                </div>

                                <div className="h-10 w-px bg-slate-300"></div>

                                <div>

                                    <div className="flex items-center gap-1 text-[#02A9F7]">

                                        {[1, 2, 3, 4, 5].map((item) => (
                                            <FiStar key={item} size={15} />
                                        ))}

                                    </div>

                                    <p className="text-xs text-slate-500 mt-1">
                                        Built around your needs
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Hero Visual */}

                        <div className="relative">

                            <div className="absolute inset-5 bg-[#02A9F7]/10 rounded-[40px] rotate-6"></div>

                            <div className="relative bg-gradient-to-br from-[#01303F] via-[#075B78] to-[#02A9F7] rounded-[32px] p-7 sm:p-10 min-h-[420px] flex items-center justify-center overflow-hidden shadow-2xl shadow-sky-900/20">

                                <div className="absolute w-72 h-72 rounded-full border border-white/10 top-[-70px] right-[-50px]"></div>

                                <div className="absolute w-56 h-56 rounded-full border border-white/10 bottom-[-90px] left-[-40px]"></div>


                                <div className="relative w-full max-w-md">

                                    <div className="grid grid-cols-2 gap-4">


                                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white">

                                            <FiMonitor size={38} />

                                            <p className="font-bold text-lg mt-5">
                                                Computers
                                            </p>

                                            <p className="text-xs text-sky-100 mt-1">
                                                Power your productivity
                                            </p>

                                        </div>


                                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white mt-10">

                                            <FiCpu size={38} />

                                            <p className="font-bold text-lg mt-5">
                                                Components
                                            </p>

                                            <p className="text-xs text-sky-100 mt-1">
                                                Build your potential
                                            </p>

                                        </div>


                                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white">

                                            <FiSmartphone size={38} />

                                            <p className="font-bold text-lg mt-5">
                                                Accessories
                                            </p>

                                            <p className="text-xs text-sky-100 mt-1">
                                                Everyday essentials
                                            </p>

                                        </div>


                                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white mt-10">

                                            <FiZap size={38} />

                                            <p className="font-bold text-lg mt-5">
                                                Technology
                                            </p>

                                            <p className="text-xs text-sky-100 mt-1">
                                                Move forward
                                            </p>

                                        </div>

                                    </div>


                                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-xl px-5 py-3 shadow-xl flex items-center gap-3 whitespace-nowrap">

                                        <div className="w-9 h-9 rounded-lg bg-[#DDF3FC] flex items-center justify-center text-[#02A9F7]">

                                            <FiCheckCircle size={20} />

                                        </div>

                                        <div>

                                            <p className="text-xs font-bold text-[#01303F]">
                                                Your Technology Journey
                                            </p>

                                            <p className="text-[10px] text-slate-500">
                                                Starts here
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* INTRODUCTION */}
            {/* ===================================== */}

            <section className="py-20 lg:py-28 px-5 sm:px-8">

                <div className="max-w-5xl mx-auto text-center">

                    <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                        Who We Are
                    </span>


                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">

                        Making Technology

                        <span className="text-[#02A9F7]"> Easier to Discover.</span>

                    </h2>


                    <p className="text-slate-500 text-base sm:text-lg leading-8 mt-7 max-w-4xl mx-auto">

                        i Computers is an online technology shopping platform designed to bring computing products together in one convenient place. Whether you are exploring laptops, upgrading a desktop or searching for everyday accessories, our goal is to help you discover products that suit your requirements.

                    </p>


                    <p className="text-slate-500 text-base leading-8 mt-5 max-w-4xl mx-auto">

                        We believe technology should empower people. That is why we focus on an organised product catalogue, a simple shopping experience and accessible customer assistance.

                    </p>

                </div>

            </section>



            {/* ===================================== */}
            {/* MISSION AND VISION */}
            {/* ===================================== */}

            <section className="bg-[#F1F7FA] py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">

                        <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                            Our Direction
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                            What Drives Us
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">


                        {/* Mission */}

                        <div className="group bg-[#01303F] text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden">

                            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#02A9F7]/15 group-hover:scale-125 transition-transform duration-700"></div>


                            <div className="relative z-10">

                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#75CFF0]">

                                    <FiTarget size={28} />

                                </div>


                                <h3 className="text-2xl font-bold mt-7">
                                    Our Mission
                                </h3>


                                <p className="text-slate-300 leading-8 mt-5">
                                    To make technology shopping more convenient and accessible by bringing useful computing products, clear product information and a customer-focused online experience together.
                                </p>

                            </div>

                        </div>



                        {/* Vision */}

                        <div className="group bg-white border border-slate-200 p-8 sm:p-10 rounded-3xl relative overflow-hidden">

                            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#02A9F7]/10 group-hover:scale-125 transition-transform duration-700"></div>


                            <div className="relative z-10">

                                <div className="w-14 h-14 rounded-2xl bg-[#DDF3FC] flex items-center justify-center text-[#02A9F7]">

                                    <FiEye size={28} />

                                </div>


                                <h3 className="text-2xl font-bold mt-7">
                                    Our Vision
                                </h3>


                                <p className="text-slate-500 leading-8 mt-5">
                                    To become a trusted destination for technology products, continuously improving how people discover, choose and experience computing solutions.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* OUR VALUES */}
            {/* ===================================== */}

            <section className="py-20 lg:py-28 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">


                    <div className="max-w-2xl mb-14">

                        <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                            What Matters to Us
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                            The Values Behind Our Brand
                        </h2>

                        <p className="text-slate-500 mt-5 leading-7">
                            Our values shape the way we approach products, customer service and every part of the shopping experience.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {values.map((item, index) => (

                            <div
                                key={index}
                                className="group p-7 rounded-2xl border border-slate-200 bg-white hover:border-[#02A9F7] hover:shadow-xl hover:shadow-sky-100 transition-all duration-300 hover:-translate-y-2"
                            >

                                <div className="w-14 h-14 rounded-2xl bg-[#DDF3FC] text-[#02A9F7] flex items-center justify-center text-2xl group-hover:bg-[#02A9F7] group-hover:text-white transition-all">

                                    {item.icon}

                                </div>


                                <h3 className="font-bold text-lg mt-6">
                                    {item.title}
                                </h3>


                                <p className="text-sm text-slate-500 leading-7 mt-3">
                                    {item.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* PRODUCT CATEGORIES */}
            {/* ===================================== */}

            <section className="bg-[#F1F7FA] py-20 lg:py-24 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">


                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">

                        <div>

                            <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                                Explore Our Store
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                                Technology for Every Need
                            </h2>

                            <p className="text-slate-500 mt-4 max-w-xl leading-7">
                                Discover different product categories designed to support your work, creativity and everyday computing.
                            </p>

                        </div>


                        <Link
                            to="/product"
                            className="inline-flex items-center gap-2 text-[#02A9F7] font-bold text-sm hover:gap-4 transition-all"
                        >

                            Browse All Products

                            <FiArrowRight />

                        </Link>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {categories.map((item, index) => (

                            <Link
                                to="/product"
                                key={index}
                                className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#02A9F7] hover:shadow-lg transition-all duration-300"
                            >

                                <div className="w-14 h-14 bg-[#DDF3FC] rounded-2xl flex items-center justify-center text-[#02A9F7] text-2xl group-hover:bg-[#02A9F7] group-hover:text-white transition-all">

                                    {item.icon}

                                </div>


                                <h3 className="font-bold text-lg mt-6 group-hover:text-[#02A9F7] transition-colors">
                                    {item.title}
                                </h3>


                                <p className="text-sm text-slate-500 mt-3 leading-7">
                                    {item.description}
                                </p>


                                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#02A9F7]">

                                    Explore Category

                                    <FiArrowRight className="group-hover:translate-x-2 transition-transform" />

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* WHY CHOOSE US */}
            {/* ===================================== */}

            <section className="py-20 lg:py-28 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">


                        <div>

                            <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                                The i Computers Experience
                            </span>


                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">

                                A Better Way to

                                <span className="text-[#02A9F7]"> Shop Technology.</span>

                            </h2>


                            <p className="text-slate-500 leading-8 mt-6">
                                We want every step of your shopping journey to feel simple and organised, from discovering products to managing your orders.
                            </p>


                            <div className="mt-9 space-y-7">

                                {benefits.map((item, index) => (

                                    <div key={index} className="flex gap-4">

                                        <div className="w-12 h-12 shrink-0 rounded-xl bg-[#DDF3FC] text-[#02A9F7] flex items-center justify-center text-xl">

                                            {item.icon}

                                        </div>


                                        <div>

                                            <h3 className="font-bold text-base">
                                                {item.title}
                                            </h3>

                                            <p className="text-sm text-slate-500 leading-7 mt-2">
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>



                        {/* Experience Card */}

                        <div className="relative">

                            <div className="absolute inset-0 bg-[#02A9F7]/10 rounded-[35px] rotate-3"></div>


                            <div className="relative rounded-[30px] bg-[#01303F] p-8 sm:p-10 text-white overflow-hidden">

                                <div className="absolute -right-20 -top-20 w-72 h-72 bg-[#02A9F7]/20 rounded-full blur-2xl"></div>


                                <div className="relative z-10">

                                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg text-xs font-bold text-sky-200">

                                        <FiShoppingBag />

                                        SHOP WITH CONFIDENCE

                                    </div>


                                    <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-8">

                                        Your Needs.

                                        <span className="block text-[#75CFF0]">
                                            Our Focus.
                                        </span>

                                    </h3>


                                    <p className="text-slate-300 leading-8 mt-5">
                                        Whether you are a student, professional, creator or technology enthusiast, explore products that help you get more from your everyday digital life.
                                    </p>


                                    <div className="mt-10 space-y-5">

                                        <div className="flex items-center gap-3">

                                            <FiCheckCircle className="text-[#75CFF0]" size={20} />

                                            <span className="text-sm text-slate-200">
                                                Organised product discovery
                                            </span>

                                        </div>


                                        <div className="flex items-center gap-3">

                                            <FiCheckCircle className="text-[#75CFF0]" size={20} />

                                            <span className="text-sm text-slate-200">
                                                Convenient online ordering
                                            </span>

                                        </div>


                                        <div className="flex items-center gap-3">

                                            <FiCheckCircle className="text-[#75CFF0]" size={20} />

                                            <span className="text-sm text-slate-200">
                                                Accessible customer assistance
                                            </span>

                                        </div>

                                    </div>


                                    <Link
                                        to="/product"
                                        className="inline-flex items-center gap-3 mt-10 bg-[#02A9F7] hover:bg-white hover:text-[#01303F] text-white px-6 py-4 rounded-xl font-bold text-sm transition-all"
                                    >

                                        Start Exploring

                                        <FiArrowRight />

                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* CUSTOMER EXPERIENCE */}
            {/* ===================================== */}

            <section className="bg-[#F1F7FA] py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto text-center">


                    <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                        Designed Around You
                    </span>


                    <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                        Everything in One Place
                    </h2>


                    <p className="max-w-2xl mx-auto text-slate-500 mt-5 leading-7">
                        Your online shopping experience is designed to make product discovery and account management straightforward.
                    </p>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">


                        {[
                            {
                                number: "01",
                                title: "Discover",
                                text: "Explore our organised product catalogue."
                            },
                            {
                                number: "02",
                                title: "Compare",
                                text: "Review product information before choosing."
                            },
                            {
                                number: "03",
                                title: "Order",
                                text: "Add products to your cart and checkout."
                            },
                            {
                                number: "04",
                                title: "Manage",
                                text: "Access your account and available order details."
                            }
                        ].map((item) => (

                            <div
                                key={item.number}
                                className="bg-white border border-slate-200 rounded-2xl p-7 text-left hover:shadow-lg transition-all"
                            >

                                <span className="text-4xl font-extrabold text-[#02A9F7]/25">
                                    {item.number}
                                </span>


                                <h3 className="font-bold text-xl mt-5">
                                    {item.title}
                                </h3>


                                <p className="text-sm text-slate-500 leading-7 mt-3">
                                    {item.text}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* FAQ SECTION */}
            {/* ===================================== */}

            <section className="py-20 lg:py-28 px-5 sm:px-8">

                <div className="max-w-4xl mx-auto">


                    <div className="text-center mb-12">

                        <span className="text-[#02A9F7] font-bold text-xs uppercase tracking-[3px]">
                            Need to Know?
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                            Frequently Asked Questions
                        </h2>

                        <p className="text-slate-500 mt-4">
                            Find answers to some common questions about i Computers.
                        </p>

                    </div>



                    <div className="space-y-3">

                        {faqs.map((item, index) => (

                            <div
                                key={index}
                                className={`border rounded-2xl overflow-hidden transition-all ${
                                    activeFAQ === index
                                        ? "border-[#02A9F7] shadow-md shadow-sky-100"
                                        : "border-slate-200"
                                }`}
                            >

                                <button
                                    type="button"
                                    onClick={() => setActiveFAQ(
                                        activeFAQ === index ? -1 : index
                                    )}
                                    className="w-full flex items-center justify-between gap-5 p-5 sm:p-6 text-left"
                                >

                                    <span className="font-bold text-sm sm:text-base">
                                        {item.question}
                                    </span>


                                    <FiChevronDown
                                        size={20}
                                        className={`shrink-0 text-[#02A9F7] transition-transform ${
                                            activeFAQ === index ? "rotate-180" : ""
                                        }`}
                                    />

                                </button>


                                {activeFAQ === index && (

                                    <div className="px-5 sm:px-6 pb-6">

                                        <p className="text-sm text-slate-500 leading-7 border-t border-slate-100 pt-4">
                                            {item.answer}
                                        </p>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </section>



            {/* ===================================== */}
            {/* FINAL CTA */}
            {/* ===================================== */}

            <section className="px-5 sm:px-8 pb-20">

                <div className="max-w-7xl mx-auto rounded-[30px] bg-gradient-to-r from-[#01303F] via-[#075B78] to-[#02A9F7] p-9 sm:p-14 lg:p-16 relative overflow-hidden">


                    <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-white/10"></div>

                    <div className="absolute right-20 -bottom-52 w-96 h-96 rounded-full border border-white/10"></div>


                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-9">

                        <div className="max-w-2xl">

                            <span className="text-sky-200 text-xs font-bold tracking-[3px] uppercase">
                                Your Next Upgrade Starts Here
                            </span>


                            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-extrabold mt-5 leading-tight">
                                Ready to Discover Something Better?
                            </h2>


                            <p className="text-sky-100 leading-8 mt-5">
                                Explore our product collection and find technology that fits your needs.
                            </p>

                        </div>


                        <div className="flex flex-col sm:flex-row gap-4 shrink-0">

                            <Link
                                to="/product"
                                className="inline-flex items-center justify-center gap-3 bg-white text-[#01303F] px-7 py-4 rounded-xl font-bold text-sm hover:bg-[#DDF3FC] transition-all"
                            >

                                Shop Now

                                <FiArrowRight />

                            </Link>


                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/30 text-white px-7 py-4 rounded-xl font-bold text-sm hover:bg-white/20 transition-all"
                            >

                                Contact Us

                                <FiMessageCircle />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>


        </div>

    );

}
