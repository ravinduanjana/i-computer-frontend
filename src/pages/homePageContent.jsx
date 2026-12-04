
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
    FiArrowRight,
    FiMonitor,
    FiCpu,
    FiSmartphone,
    FiShield,
    FiTruck,
    FiRefreshCw,
    FiShoppingBag,
    FiZap,
    FiCheckCircle,
    FiChevronRight
} from "react-icons/fi";

export default function HomePageContent() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API_URL}/products`);

            setProducts(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.products || []
            );

        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    // Product Categories
    const categories = [
        {
            title: "Laptops",
            description: "Powerful laptops for work and gaming.",
            icon: <FiMonitor />,
            category: "Laptops"
        },
        {
            title: "Desktops",
            description: "Performance systems for every need.",
            icon: <FiMonitor />,
            category: "Desktops"
        },
        {
            title: "Components",
            description: "Build and upgrade your computer.",
            icon: <FiCpu />,
            category: "Components"
        },
        {
            title: "Accessories",
            description: "Essential technology accessories.",
            icon: <FiSmartphone />,
            category: "Accessories"
        }
    ];

    // Why Choose Us
    const benefits = [
        {
            icon: <FiShield />,
            title: "Quality Products",
            description: "Explore computing products with clear product information."
        },
        {
            icon: <FiTruck />,
            title: "Convenient Ordering",
            description: "Browse products and place your orders online."
        },
        {
            icon: <FiShoppingBag />,
            title: "Customer Support",
            description: "Get assistance with your product and order enquiries."
        },
        {
            icon: <FiRefreshCw />,
            title: "Easy Shopping",
            description: "Enjoy a simple and organised online shopping experience."
        }
    ];

    // Product Lists
    const featuredProducts = products.slice(0, 8);
    const latestProducts = [...products].reverse().slice(0, 4);

    // Format Price
    const formatPrice = (price) =>
        Number(price || 0).toLocaleString("en-LK");

    // Product Card
    const ProductCard = ({ product }) => {
        const image = product.images?.[0];

        return (
            <Link
                to={`/overview/${product.productId}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#02a9f7] hover:shadow-xl hover:shadow-sky-100 transition-all duration-300"
            >
                {/* Product Image */}
                <div className="relative h-56 bg-[#f4fbfe] p-5 flex items-center justify-center overflow-hidden">

                    {image ? (
                        <img
                            src={image}
                            alt={product.name}
                            className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <FiMonitor className="text-6xl text-sky-300" />
                    )}

                    <span className="absolute top-4 left-4 bg-[#d4f0fc] text-[#01303f] text-[10px] font-bold px-3 py-1.5 rounded-full">
                        i-COMPUTERS
                    </span>

                </div>

                {/* Product Details */}
                <div className="p-5">

                    <p className="text-xs text-[#02a9f7] font-bold uppercase tracking-wider">
                        {product.brand || "Technology"}
                    </p>

                    <h3 className="font-bold text-[#01303f] mt-2 line-clamp-2 min-h-12 group-hover:text-[#02a9f7] transition-colors">
                        {product.name}
                    </h3>

                    <p className="text-xs text-slate-400 mt-2">
                        {product.model || "Standard"}
                    </p>

                    {/* Product Price */}
                    <div className="mt-5 flex items-center justify-between gap-2">

                        <div>
                            {Number(product.labelledPrice) > Number(product.price) && (
                                <p className="text-xs text-slate-400 line-through">
                                    LKR {formatPrice(product.labelledPrice)}
                                </p>
                            )}

                            <p className="text-lg font-extrabold text-[#01303f]">
                                LKR {formatPrice(product.price)}
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-xl bg-[#02a9f7] text-white flex items-center justify-center group-hover:bg-[#01303f] transition-colors">
                            <FiArrowRight />
                        </div>

                    </div>

                </div>

            </Link>
        );
    };

    return (

        <main className="w-full bg-white text-[#01303f] overflow-hidden">

            {/* HERO SECTION */}
            <section className="relative bg-[#d4f0fc]">

                <div className="absolute -right-32 -top-32 w-96 h-96 bg-[#02a9f7]/15 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-xs font-bold text-[#02a9f7] uppercase tracking-wider shadow-sm">
                                <FiZap />
                                Welcome to i-Computers
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] mt-7">
                                Upgrade Your
                                <span className="block text-[#02a9f7] mt-2">
                                    Digital World.
                                </span>
                            </h1>

                            <p className="text-slate-600 text-base sm:text-lg leading-8 mt-7 max-w-xl">
                                Discover computers, laptops, components and accessories. Find the technology you need to work smarter, create more and achieve more.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-9">

                                <Link
                                    to="/product"
                                    className="flex items-center gap-3 px-7 py-4 bg-[#02a9f7] text-white rounded-xl font-bold text-sm shadow-lg shadow-sky-200 hover:bg-[#01303f] transition-all hover:-translate-y-1"
                                >
                                    Shop Now
                                    <FiArrowRight size={18} />
                                </Link>

                                <Link
                                    to="/about"
                                    className="flex items-center gap-3 px-7 py-4 bg-white text-[#01303f] rounded-xl font-bold text-sm border border-sky-100 hover:border-[#02a9f7] transition-all"
                                >
                                    Discover More
                                    <FiChevronRight size={18} />
                                </Link>

                            </div>

                            <div className="flex flex-wrap gap-7 mt-10 pt-8 border-t border-sky-200">

                                <div>
                                    <p className="font-extrabold text-xl">i-Computers</p>
                                    <p className="text-xs text-slate-500 mt-1">Technology Store</p>
                                </div>

                                <div>
                                    <p className="font-extrabold text-xl">Easy</p>
                                    <p className="text-xs text-slate-500 mt-1">Online Shopping</p>
                                </div>

                                <div>
                                    <p className="font-extrabold text-xl">Smart</p>
                                    <p className="text-xs text-slate-500 mt-1">Technology Choices</p>
                                </div>

                            </div>

                        </div>

                        {/* HERO IMAGE */}
                        <div className="relative">

                            <div className="absolute inset-3 bg-[#02a9f7]/20 rounded-[35px] rotate-3" />

                            <div className="relative bg-gradient-to-br from-[#01303f] to-[#087ba5] rounded-[30px] p-8 sm:p-12 min-h-[400px] flex items-center justify-center overflow-hidden shadow-2xl">

                                <div className="absolute w-80 h-80 border border-white/10 rounded-full" />
                                <div className="absolute w-60 h-60 border border-white/10 rounded-full" />

                                <div className="relative z-10 text-center">

                                    <div className="flex justify-center gap-4 items-center">
                                        <FiMonitor className="text-[#d4f0fc] text-8xl sm:text-9xl" />
                                        <FiCpu className="text-[#02a9f7] text-6xl sm:text-7xl" />
                                    </div>

                                    <h2 className="text-white text-3xl sm:text-4xl font-extrabold mt-10">
                                        Technology Meets
                                        <span className="block text-[#75d5fa] mt-2">
                                            Possibility.
                                        </span>
                                    </h2>

                                    <p className="text-sky-100 mt-4 text-sm">
                                        Explore. Discover. Upgrade.
                                    </p>

                                </div>

                                <div className="absolute bottom-5 right-5 bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl">

                                    <div className="bg-[#d4f0fc] text-[#02a9f7] p-2 rounded-lg">
                                        <FiCheckCircle size={20} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold">Your Tech Store</p>
                                        <p className="text-[10px] text-slate-500">i-Computers</p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* CATEGORIES */}
            <section className="py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">

                        <div>
                            <span className="text-[#02a9f7] text-xs font-bold uppercase tracking-[3px]">
                                Explore Our Store
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                                Shop By Category
                            </h2>

                            <p className="text-slate-500 mt-4">
                                Find everything you need in one place.
                            </p>
                        </div>

                        <Link
                            to="/product"
                            className="flex items-center gap-2 text-[#02a9f7] font-bold text-sm hover:gap-4 transition-all"
                        >
                            View All Products
                            <FiArrowRight />
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {categories.map((item) => (

                            <Link
                                key={item.title}
                                to="/product"
                                className="group p-7 rounded-2xl border border-slate-200 hover:border-[#02a9f7] hover:shadow-xl hover:shadow-sky-100 transition-all duration-300 hover:-translate-y-2"
                            >

                                <div className="w-16 h-16 bg-[#d4f0fc] text-[#02a9f7] rounded-2xl flex items-center justify-center text-3xl group-hover:bg-[#02a9f7] group-hover:text-white transition-all">
                                    {item.icon}
                                </div>

                                <h3 className="font-bold text-lg mt-6 group-hover:text-[#02a9f7]">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-slate-500 mt-3 leading-7">
                                    {item.description}
                                </p>

                                <div className="flex items-center gap-2 text-[#02a9f7] text-xs font-bold mt-6">
                                    Explore Category
                                    <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>

            {/* FEATURED PRODUCTS */}
            <section className="bg-[#f3faff] py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">

                        <div>
                            <span className="text-[#02a9f7] text-xs font-bold uppercase tracking-[3px]">
                                Our Collection
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                                Featured Products
                            </h2>

                            <p className="text-slate-500 mt-4">
                                Discover technology for your everyday needs.
                            </p>
                        </div>

                        <Link
                            to="/product"
                            className="text-[#02a9f7] font-bold text-sm flex items-center gap-2"
                        >
                            Shop All
                            <FiArrowRight />
                        </Link>

                    </div>

                    {loading ? (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="h-80 rounded-2xl bg-slate-200 animate-pulse"
                                />
                            ))}
                        </div>

                    ) : featuredProducts.length > 0 ? (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                            {featuredProducts.map((product) => (
                                <ProductCard
                                    key={product.productId}
                                    product={product}
                                />
                            ))}

                        </div>

                    ) : (

                        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                            <FiShoppingBag className="mx-auto text-5xl text-sky-300" />

                            <h3 className="font-bold text-xl mt-5">
                                Products Coming Soon
                            </h3>

                            <p className="text-slate-500 text-sm mt-2">
                                Check back later for our latest products.
                            </p>
                        </div>

                    )}

                </div>

            </section>

            {/* PROMOTIONAL BANNER */}
            <section className="py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto bg-[#01303f] rounded-[30px] overflow-hidden relative">

                    <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-white/10" />

                    <div className="relative z-10 p-9 sm:p-14 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

                        <div className="max-w-2xl">

                            <span className="text-[#02a9f7] text-xs font-bold tracking-[3px] uppercase">
                                Find Your Next Upgrade
                            </span>

                            <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">
                                Better Technology.
                                <span className="block text-[#02a9f7] mt-2">
                                    Better Possibilities.
                                </span>
                            </h2>

                            <p className="text-slate-300 mt-5 leading-8">
                                Explore our collection and find computing products that match your needs.
                            </p>

                        </div>

                        <Link
                            to="/product"
                            className="inline-flex items-center justify-center gap-3 bg-[#02a9f7] text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-white hover:text-[#01303f] transition-all shrink-0"
                        >
                            Explore Products
                            <FiArrowRight />
                        </Link>

                    </div>

                </div>

            </section>

            {/* WHY CHOOSE US */}
            <section className="bg-[#d4f0fc]/50 py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-14">

                        <span className="text-[#02a9f7] text-xs font-bold uppercase tracking-[3px]">
                            Why i-Computers
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                            Shopping Made Simple
                        </h2>

                        <p className="text-slate-500 mt-5 leading-7">
                            We focus on providing an organised and convenient technology shopping experience.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {benefits.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white p-7 rounded-2xl border border-sky-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >

                                <div className="w-14 h-14 rounded-xl bg-[#d4f0fc] text-[#02a9f7] flex items-center justify-center text-2xl">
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

            {/* LATEST PRODUCTS */}
            <section className="py-20 px-5 sm:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">

                        <div>
                            <span className="text-[#02a9f7] text-xs font-bold uppercase tracking-[3px]">
                                Recently Added
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                                Latest Arrivals
                            </h2>

                            <p className="text-slate-500 mt-4">
                                Take a look at our recently added products.
                            </p>
                        </div>

                        <Link
                            to="/product"
                            className="text-[#02a9f7] font-bold text-sm flex items-center gap-2"
                        >
                            View Catalogue
                            <FiArrowRight />
                        </Link>

                    </div>

                    {!loading && latestProducts.length > 0 ? (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                            {latestProducts.map((product) => (
                                <ProductCard
                                    key={product.productId}
                                    product={product}
                                />
                            ))}

                        </div>

                    ) : (

                        <div className="text-center text-slate-500 py-10">
                            Explore our complete product catalogue.
                        </div>

                    )}

                </div>

            </section>

            {/* FINAL CTA */}
            <section className="px-5 sm:px-8 pb-20">

                <div className="max-w-7xl mx-auto bg-gradient-to-r from-[#01303f] to-[#02a9f7] rounded-[30px] p-9 sm:p-14 text-center">

                    <FiShoppingBag className="text-white text-5xl mx-auto" />

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-6">
                        Ready to Upgrade Your Setup?
                    </h2>

                    <p className="text-sky-100 mt-5 max-w-xl mx-auto leading-7">
                        Discover computers, components and accessories at i-Computers.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-9">

                        <Link
                            to="/product"
                            className="px-8 py-4 bg-white text-[#01303f] rounded-xl font-bold text-sm hover:bg-[#d4f0fc] transition-all flex items-center gap-3"
                        >
                            Start Shopping
                            <FiArrowRight />
                        </Link>

                        <Link
                            to="/contact"
                            className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all"
                        >
                            Contact Us
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}
