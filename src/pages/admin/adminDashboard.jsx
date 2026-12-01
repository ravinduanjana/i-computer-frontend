
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    FiDollarSign,
    FiShoppingBag,
    FiPackage,
    FiTrendingUp,
    FiRefreshCw,
    FiArrowUpRight,
    FiBarChart2,
    FiArrowRight,
    FiMenu,
    FiX,
    FiHome,
    FiActivity,
    FiLayers,
    FiClock
} from "react-icons/fi";


const API_URL = import.meta.env.VITE_API_URL;


// -------------------- HELPERS --------------------

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
        maximumFractionDigits: 0
    }).format(Number(amount) || 0);
};


const formatNumber = (number) => {
    return new Intl.NumberFormat("en-LK").format(
        Number(number) || 0
    );
};


const normalizeStatus = (status) => {
    return String(status || "pending").trim().toLowerCase();
};


const getOrderDate = (order) => {
    const date = new Date(order.date);

    return Number.isNaN(date.getTime()) ? null : date;
};


const getLocalDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};


const getLocalMonthKey = (date) => {
    return `${date.getFullYear()}-${String(
        date.getMonth() + 1
    ).padStart(2, "0")}`;
};


const getQuantity = (item) => {
    return Math.max(0, Number(item.qty) || 0);
};


const getPrice = (item) => {
    return Math.max(0, Number(item.price) || 0);
};


// -------------------- DASHBOARD --------------------

export default function AdminDashboard() {

    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [dateRange, setDateRange] = useState("30");
    const [refreshCount, setRefreshCount] = useState(0);

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const token = localStorage.getItem("token");


    // -------------------- FETCH DATA --------------------

    useEffect(() => {

        let cancelled = false;

        const fetchDashboardData = async () => {

            try {

                setLoading(true);
                setError("");

                if (!token) {
                    throw new Error("Please log in to access the dashboard.");
                }

                const headers = {
                    Authorization: `Bearer ${token}`
                };


                // Fetch products
                const productPromise = axios.get(
                    `${API_URL}/products`,
                    { headers }
                );


                // Fetch first order page
                const firstResponse = await axios.get(
                    `${API_URL}/orders/100/1`,
                    { headers }
                );


                const firstData = firstResponse.data;

                const firstOrders = Array.isArray(firstData)
                    ? firstData
                    : firstData.orders || [];

                const totalPages = Math.max(
                    1,
                    Number(firstData.totalPages) || 1
                );


                // Fetch remaining pages
                const orderPromises = [];

                for (let page = 2; page <= totalPages; page++) {

                    orderPromises.push(
                        axios.get(
                            `${API_URL}/orders/100/${page}`,
                            { headers }
                        )
                    );

                }


                const [productResponse, ...remainingResponses] =
                    await Promise.all([
                        productPromise,
                        ...orderPromises
                    ]);


                const productData = productResponse.data;

                const allProducts = Array.isArray(productData)
                    ? productData
                    : productData.products || [];


                const allOrders = [
                    ...firstOrders,
                    ...remainingResponses.flatMap(response => {

                        const data = response.data;

                        return Array.isArray(data)
                            ? data
                            : data.orders || [];

                    })
                ];


                if (!cancelled) {

                    setProducts(allProducts);
                    setOrders(allOrders);

                }

            } catch (err) {

                console.error("Dashboard error:", err);

                if (!cancelled) {

                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to load dashboard data."
                    );

                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        };


        fetchDashboardData();


        return () => {
            cancelled = true;
        };

    }, [token, refreshCount]);


    // -------------------- ANALYTICS --------------------

    const dashboard = useMemo(() => {

        const now = new Date();


        // Completed orders
        const completedOrders = orders.filter(
            order => normalizeStatus(order.status) === "completed"
        );


        // Revenue
        const totalRevenue = completedOrders.reduce(
            (sum, order) => sum + (Number(order.total) || 0),
            0
        );


        // Units sold
        const totalUnitsSold = completedOrders.reduce(
            (sum, order) => {

                const items = Array.isArray(order.items)
                    ? order.items
                    : [];

                return sum + items.reduce(
                    (itemSum, item) => itemSum + getQuantity(item),
                    0
                );

            },
            0
        );


        const completedCount = completedOrders.length;

        const averageOrderValue = completedCount > 0
            ? totalRevenue / completedCount
            : 0;


        const completionRate = orders.length > 0
            ? (completedCount / orders.length) * 100
            : 0;


        // Product visibility
        const visibleProducts = products.filter(
            product =>
                product.isVisible === true ||
                product.isVisible === "true"
        ).length;


        const hiddenProducts = products.length - visibleProducts;


        // ---------------- DATE FILTER ----------------

        const days = dateRange === "all"
            ? null
            : Number(dateRange);


        const startDate = days
            ? new Date(now.getTime() - days * 86400000)
            : null;


        const filteredCompletedOrders = completedOrders.filter(order => {

            const date = getOrderDate(order);

            if (!date) return false;

            return !startDate || date >= startDate;

        });


        // ---------------- REVENUE TREND ----------------

        const trendMap = new Map();


        if (days === 7 || days === 30) {

            // Daily chart
            for (let i = days - 1; i >= 0; i--) {

                const date = new Date();

                date.setHours(0, 0, 0, 0);
                date.setDate(date.getDate() - i);

                const key = getLocalDateKey(date);

                trendMap.set(key, {
                    label: date.toLocaleDateString("en", {
                        day: "numeric",
                        month: "short"
                    }),
                    revenue: 0
                });

            }


            filteredCompletedOrders.forEach(order => {

                const date = getOrderDate(order);

                if (!date) return;

                const key = getLocalDateKey(date);

                if (trendMap.has(key)) {

                    trendMap.get(key).revenue +=
                        Number(order.total) || 0;

                }

            });

        } else {

            // Monthly chart
            const monthsToShow = days === 90 ? 3 : 12;

            const monthCount = days === null
                ? 0
                : monthsToShow;


            filteredCompletedOrders.forEach(order => {

                const date = getOrderDate(order);

                if (!date) return;

                const key = getLocalMonthKey(date);

                if (!trendMap.has(key)) {

                    trendMap.set(key, {
                        label: date.toLocaleDateString("en", {
                            month: "short",
                            year: "2-digit"
                        }),
                        revenue: 0
                    });

                }

                trendMap.get(key).revenue +=
                    Number(order.total) || 0;

            });


            if (days !== null) {

                const monthEntries = [];

                for (let i = monthCount - 1; i >= 0; i--) {

                    const date = new Date();

                    date.setDate(1);
                    date.setHours(0, 0, 0, 0);
                    date.setMonth(date.getMonth() - i);

                    const key = getLocalMonthKey(date);

                    monthEntries.push([
                        key,
                        {
                            label: date.toLocaleDateString("en", {
                                month: "short",
                                year: "2-digit"
                            }),
                            revenue: trendMap.get(key)?.revenue || 0
                        }
                    ]);

                }

                trendMap.clear();

                monthEntries.forEach(([key, value]) => {
                    trendMap.set(key, value);
                });

            }

        }


        const revenueTrend = Array.from(
            trendMap.values()
        );


        // ---------------- ORDER STATUS ----------------

        const statusMap = {};

        orders.forEach(order => {

            const status = normalizeStatus(order.status);

            statusMap[status] = (statusMap[status] || 0) + 1;

        });


        const statusData = Object.entries(statusMap).map(
            ([status, count]) => ({
                status,
                count,
                percentage: orders.length > 0
                    ? (count / orders.length) * 100
                    : 0
            })
        );


        // ---------------- PRODUCT LOOKUP ----------------

        const productLookup = new Map();

        products.forEach(product => {

            productLookup.set(
                String(product.productId),
                product
            );

        });


        // ---------------- BEST SELLING PRODUCTS ----------------

        const productSalesMap = new Map();


        completedOrders.forEach(order => {

            const items = Array.isArray(order.items)
                ? order.items
                : [];


            items.forEach(item => {

                const id = String(
                    item.productId || item.name || "unknown"
                );


                const existing = productSalesMap.get(id) || {
                    productId: item.productId,
                    name: item.name || "Unknown product",
                    quantity: 0,
                    revenue: 0,
                    image: item.image || ""
                };


                existing.quantity += getQuantity(item);

                existing.revenue +=
                    getPrice(item) * getQuantity(item);


                productSalesMap.set(id, existing);

            });

        });


        const allProductSales = Array.from(
            productSalesMap.values()
        ).map(item => {

            const product = productLookup.get(
                String(item.productId)
            );

            return {
                ...item,
                category: product?.category || "Uncategorized",
                image: item.image || product?.images?.[0] || ""
            };

        });


        const bestSellingProducts = [...allProductSales]
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, 5);


        // ---------------- CATEGORY SALES ----------------

        const categoryMap = new Map();


        allProductSales.forEach(item => {

            const category = item.category || "Uncategorized";

            const existing = categoryMap.get(category) || {
                category,
                quantity: 0,
                revenue: 0
            };


            existing.quantity += item.quantity;
            existing.revenue += item.revenue;

            categoryMap.set(category, existing);

        });


        const categorySales = Array.from(
            categoryMap.values()
        ).sort((a, b) => b.revenue - a.revenue);


        // ---------------- RECENT ORDERS ----------------

        const recentOrders = [...orders]
            .sort((a, b) => {

                const dateA = getOrderDate(a)?.getTime() || 0;
                const dateB = getOrderDate(b)?.getTime() || 0;

                return dateB - dateA;

            })
            .slice(0, 6);


        return {
            totalRevenue,
            totalOrders: orders.length,
            completedCount,
            totalUnitsSold,
            averageOrderValue,
            completionRate,
            visibleProducts,
            hiddenProducts,
            revenueTrend,
            statusData,
            bestSellingProducts,
            categorySales,
            recentOrders
        };

    }, [orders, products, dateRange]);


    const maxRevenue = Math.max(
        1,
        ...dashboard.revenueTrend.map(item => item.revenue)
    );


    const maxCategoryRevenue = Math.max(
        1,
        ...dashboard.categorySales.map(item => item.revenue)
    );


    // -------------------- NAVIGATION --------------------

    const navigation = [
        {
            label: "Overview",
            id: "overview",
            icon: <FiHome />
        },
        {
            label: "Revenue",
            id: "revenue",
            icon: <FiDollarSign />
        },
        {
            label: "Orders",
            id: "order-analytics",
            icon: <FiShoppingBag />
        },
        {
            label: "Products",
            id: "products",
            icon: <FiPackage />
        },
        {
            label: "Categories",
            id: "categories",
            icon: <FiLayers />
        },
        {
            label: "Recent Orders",
            id: "recent-orders",
            icon: <FiClock />
        }
    ];


    const scrollToSection = (id) => {

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        setMobileMenuOpen(false);

    };


    // -------------------- LOADING --------------------

    if (loading) {

        return (

            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#F1F7FA]">

                <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-600 rounded-full animate-spin" />

                <p className="mt-4 text-sm font-medium text-slate-600">
                    Loading dashboard analytics...
                </p>

            </div>

        );

    }


    // -------------------- MAIN UI --------------------

    return (

        <div className="min-h-screen bg-[#F1F7FA] text-slate-800">

            {/* HEADER */}

            <div
                id="overview"
                className="px-4 md:px-6 pt-5 pb-4"
            >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                    <div>

                        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
                            i-Computers Administration
                        </p>

                        <h1 className="text-2xl md:text-3xl font-bold mt-1">
                            Dashboard Overview
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Store performance and sales analytics
                        </p>

                    </div>


                    <div className="flex flex-wrap items-center gap-2">

                        <Link
                            to="/admin"
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-semibold hover:bg-slate-50"
                        >
                            <FiShoppingBag />
                            Orders
                        </Link>


                        <Link
                            to="/admin/products"
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-semibold hover:bg-slate-50"
                        >
                            <FiPackage />
                            Products
                        </Link>


                        <button
                            onClick={() => setRefreshCount(value => value + 1)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
                        >
                            <FiRefreshCw />
                            Refresh
                        </button>

                    </div>

                </div>

            </div>


            {/* STICKY NAVIGATION */}

            <div className="sticky top-0 z-40 bg-white border-y border-slate-200 shadow-sm">

                <div className="px-3 md:px-6">

                    <div className="hidden md:flex items-center gap-1 overflow-x-auto">

                        {navigation.map(item => (

                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-600 hover:text-sky-700 hover:bg-sky-50 border-b-2 border-transparent hover:border-sky-500 whitespace-nowrap transition"
                            >
                                {item.icon}
                                {item.label}
                            </button>

                        ))}

                        <div className="ml-auto flex items-center gap-2">

                            <span className="w-2 h-2 rounded-full bg-emerald-500" />

                            <span className="text-xs text-slate-500">
                                Dashboard
                            </span>

                        </div>

                    </div>


                    {/* MOBILE NAVIGATION */}

                    <div className="md:hidden">

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="flex items-center justify-between w-full py-3 font-semibold text-sm"
                        >

                            <span className="flex items-center gap-2">
                                <FiMenu />
                                Dashboard Navigation
                            </span>

                            {mobileMenuOpen ? <FiX /> : <FiMenu />}

                        </button>


                        {mobileMenuOpen && (

                            <div className="grid grid-cols-2 gap-2 pb-3">

                                {navigation.map(item => (

                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className="flex items-center gap-2 p-3 rounded-lg bg-[#F1F7FA] text-sm font-medium text-slate-700 hover:bg-sky-100"
                                    >
                                        {item.icon}
                                        {item.label}
                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                </div>

            </div>


            <main className="px-3 md:px-6 py-4 space-y-5">

                {/* ERROR */}

                {error && (

                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                        {error}
                    </div>

                )}


                {/* MAIN STATISTICS */}

                <section className="grid grid-cols-2 xl:grid-cols-4 gap-3">

                    {/* REVENUE */}

                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                <FiDollarSign size={19} />
                            </div>

                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 rounded-full px-2 py-1">
                                Revenue
                            </span>

                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Total Revenue
                        </p>

                        <h2 className="text-lg md:text-xl font-bold mt-1 break-words">
                            {formatCurrency(dashboard.totalRevenue)}
                        </h2>

                        <p className="text-[10px] text-slate-400 mt-1">
                            Completed orders only
                        </p>

                    </div>


                    {/* ORDERS */}

                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">

                        <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                            <FiShoppingBag size={19} />
                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Total Orders
                        </p>

                        <h2 className="text-xl md:text-2xl font-bold mt-1">
                            {formatNumber(dashboard.totalOrders)}
                        </h2>

                        <p className="text-[10px] text-slate-400 mt-1">
                            All order statuses
                        </p>

                    </div>


                    {/* PRODUCTS */}

                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">

                        <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                            <FiPackage size={19} />
                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Total Products
                        </p>

                        <h2 className="text-xl md:text-2xl font-bold mt-1">
                            {formatNumber(products.length)}
                        </h2>

                        <p className="text-[10px] text-slate-400 mt-1">
                            {dashboard.visibleProducts} visible / {dashboard.hiddenProducts} hidden
                        </p>

                    </div>


                    {/* UNITS SOLD */}

                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">

                        <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center">
                            <FiTrendingUp size={19} />
                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Units Sold
                        </p>

                        <h2 className="text-xl md:text-2xl font-bold mt-1">
                            {formatNumber(dashboard.totalUnitsSold)}
                        </h2>

                        <p className="text-[10px] text-slate-400 mt-1">
                            Completed orders only
                        </p>

                    </div>

                </section>


                {/* SECONDARY STATISTICS */}

                <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                    <div className="bg-white rounded-xl border border-slate-200 p-4">

                        <p className="text-xs text-slate-500">
                            Average Order Value
                        </p>

                        <h3 className="text-lg font-bold mt-1">
                            {formatCurrency(dashboard.averageOrderValue)}
                        </h3>

                    </div>


                    <div className="bg-white rounded-xl border border-slate-200 p-4">

                        <p className="text-xs text-slate-500">
                            Completion Rate
                        </p>

                        <h3 className="text-lg font-bold mt-1">
                            {dashboard.completionRate.toFixed(1)}%
                        </h3>

                        <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">

                            <div
                                className="h-full bg-emerald-500 rounded-full"
                                style={{
                                    width: `${Math.min(dashboard.completionRate, 100)}%`
                                }}
                            />

                        </div>

                    </div>


                    <div className="bg-white rounded-xl border border-slate-200 p-4">

                        <p className="text-xs text-slate-500">
                            Completed Orders
                        </p>

                        <h3 className="text-lg font-bold mt-1">
                            {formatNumber(dashboard.completedCount)}
                        </h3>

                    </div>

                </section>


                {/* REVENUE SECTION */}

                <section
                    id="revenue"
                    className="scroll-mt-16 bg-white border border-slate-200 rounded-xl p-4"
                >

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">

                        <div>

                            <h2 className="font-bold text-lg flex items-center gap-2">
                                <FiBarChart2 className="text-sky-600" />
                                Revenue Analytics
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Revenue from completed orders
                            </p>

                        </div>


                        <select
                            value={dateRange}
                            onChange={e => setDateRange(e.target.value)}
                            className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-[#F8FAFC] outline-none focus:ring-2 focus:ring-sky-300"
                        >
                            <option value="7">Last 7 days</option>
                            <option value="30">Last 30 days</option>
                            <option value="90">Last 90 days</option>
                            <option value="365">Last 12 months</option>
                            <option value="all">All time</option>
                        </select>

                    </div>


                    {dashboard.revenueTrend.length > 0 ? (

                        <div className="h-56 flex items-end gap-1 sm:gap-2 border-b border-slate-200 pb-2">

                            {dashboard.revenueTrend.map((item, index) => {

                                const height = item.revenue > 0
                                    ? Math.max(
                                        (item.revenue / maxRevenue) * 100,
                                        3
                                    )
                                    : 0;

                                return (

                                    <div
                                        key={index}
                                        className="flex-1 min-w-0 h-full flex flex-col justify-end items-center group"
                                    >

                                        <div className="relative w-full flex-1 flex items-end justify-center">

                                            <div
                                                title={`${item.label}: ${formatCurrency(item.revenue)}`}
                                                className="w-full max-w-10 rounded-t-md bg-sky-500 hover:bg-sky-700 transition"
                                                style={{
                                                    height: `${height}%`
                                                }}
                                            />

                                            <div className="absolute bottom-full mb-1 hidden group-hover:block z-20 whitespace-nowrap bg-slate-800 text-white rounded px-2 py-1 text-[10px]">
                                                {formatCurrency(item.revenue)}
                                            </div>

                                        </div>


                                        <span className="text-[9px] sm:text-xs text-slate-500 mt-2 truncate w-full text-center">
                                            {item.label}
                                        </span>

                                    </div>

                                );

                            })}

                        </div>

                    ) : (

                        <div className="h-48 flex items-center justify-center text-sm text-slate-400">
                            No revenue data available.
                        </div>

                    )}


                    <div className="flex justify-between items-center mt-3">

                        <span className="text-xs text-slate-500">
                            Selected period revenue
                        </span>

                        <span className="font-bold text-sm">
                            {formatCurrency(
                                dashboard.revenueTrend.reduce(
                                    (sum, item) => sum + item.revenue,
                                    0
                                )
                            )}
                        </span>

                    </div>

                </section>


                {/* ORDER ANALYTICS */}

                <section
                    id="order-analytics"
                    className="scroll-mt-16 grid grid-cols-1 xl:grid-cols-2 gap-4"
                >

                    {/* ORDER STATUS */}

                    <div className="bg-white border border-slate-200 rounded-xl p-4">

                        <h2 className="font-bold text-lg">
                            Order Status
                        </h2>

                        <p className="text-xs text-slate-500 mt-1 mb-5">
                            Distribution of all orders
                        </p>


                        {dashboard.statusData.length > 0 ? (

                            <div className="space-y-4">

                                {dashboard.statusData.map(item => {

                                    const colors = {
                                        completed: "bg-emerald-500",
                                        pending: "bg-amber-500",
                                        processing: "bg-blue-500",
                                        shipped: "bg-purple-500",
                                        cancelled: "bg-red-500",
                                        delivered: "bg-teal-500"
                                    };

                                    const color = colors[item.status] || "bg-slate-500";


                                    return (

                                        <div key={item.status}>

                                            <div className="flex justify-between text-sm mb-1.5">

                                                <span className="capitalize font-medium text-slate-700">
                                                    {item.status}
                                                </span>

                                                <span className="font-bold">
                                                    {item.count}
                                                </span>

                                            </div>


                                            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">

                                                <div
                                                    className={`h-full rounded-full ${color}`}
                                                    style={{
                                                        width: `${item.percentage}%`
                                                    }}
                                                />

                                            </div>

                                        </div>

                                    );

                                })}

                            </div>

                        ) : (

                            <div className="py-12 text-center text-slate-400 text-sm">
                                No orders available.
                            </div>

                        )}

                    </div>


                    {/* ORDER SUMMARY */}

                    <div className="bg-white border border-slate-200 rounded-xl p-4">

                        <h2 className="font-bold text-lg">
                            Order Summary
                        </h2>

                        <p className="text-xs text-slate-500 mt-1 mb-4">
                            Overall order performance
                        </p>


                        <div className="grid grid-cols-2 gap-3">

                            <div className="bg-[#F1F7FA] rounded-lg p-3">

                                <p className="text-xs text-slate-500">
                                    Total orders
                                </p>

                                <h3 className="text-xl font-bold mt-1">
                                    {formatNumber(dashboard.totalOrders)}
                                </h3>

                            </div>


                            <div className="bg-emerald-50 rounded-lg p-3">

                                <p className="text-xs text-emerald-700">
                                    Completed
                                </p>

                                <h3 className="text-xl font-bold text-emerald-800 mt-1">
                                    {formatNumber(dashboard.completedCount)}
                                </h3>

                            </div>


                            <div className="bg-blue-50 rounded-lg p-3">

                                <p className="text-xs text-blue-700">
                                    Average value
                                </p>

                                <h3 className="text-lg font-bold text-blue-800 mt-1">
                                    {formatCurrency(dashboard.averageOrderValue)}
                                </h3>

                            </div>


                            <div className="bg-purple-50 rounded-lg p-3">

                                <p className="text-xs text-purple-700">
                                    Completion rate
                                </p>

                                <h3 className="text-xl font-bold text-purple-800 mt-1">
                                    {dashboard.completionRate.toFixed(1)}%
                                </h3>

                            </div>

                        </div>


                        <Link
                            to="/admin"
                            className="mt-4 flex items-center justify-between rounded-lg bg-slate-800 text-white px-4 py-3 text-sm font-semibold hover:bg-slate-700"
                        >
                            Manage all orders
                            <FiArrowRight />
                        </Link>

                    </div>

                </section>


                {/* PRODUCT ANALYTICS */}

                <section
                    id="products"
                    className="scroll-mt-16 grid grid-cols-1 xl:grid-cols-2 gap-4"
                >

                    {/* BEST SELLERS */}

                    <div className="bg-white border border-slate-200 rounded-xl p-4">

                        <div className="flex items-center justify-between mb-4">

                            <div>

                                <h2 className="font-bold text-lg">
                                    Best Selling Products
                                </h2>

                                <p className="text-xs text-slate-500 mt-1">
                                    Ranked by units sold
                                </p>

                            </div>

                            <FiTrendingUp className="text-xl text-sky-600" />

                        </div>


                        {dashboard.bestSellingProducts.length > 0 ? (

                            <div className="space-y-3">

                                {dashboard.bestSellingProducts.map((product, index) => (

                                    <div
                                        key={`${product.productId || product.name}-${index}`}
                                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50"
                                    >

                                        <div className="w-7 h-7 flex-shrink-0 rounded-md bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
                                            {index + 1}
                                        </div>


                                        <div className="w-12 h-12 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center">

                                            {product.image ? (

                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-contain"
                                                />

                                            ) : (

                                                <FiPackage className="text-xl text-slate-400" />

                                            )}

                                        </div>


                                        <div className="flex-1 min-w-0">

                                            <p className="font-semibold text-sm truncate">
                                                {product.name}
                                            </p>

                                            <p className="text-xs text-slate-500 mt-1">
                                                {product.category}
                                            </p>

                                        </div>


                                        <div className="text-right">

                                            <p className="font-bold text-sm">
                                                {formatNumber(product.quantity)}
                                            </p>

                                            <p className="text-[10px] text-slate-500">
                                                Sold
                                            </p>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <div className="py-12 text-center text-sm text-slate-400">
                                No completed product sales available.
                            </div>

                        )}

                    </div>


                    {/* INVENTORY */}

                    <div className="bg-white border border-slate-200 rounded-xl p-4">

                        <h2 className="font-bold text-lg">
                            Product Inventory
                        </h2>

                        <p className="text-xs text-slate-500 mt-1 mb-5">
                            Current product visibility
                        </p>


                        <div className="grid grid-cols-2 gap-3">

                            <div className="rounded-lg bg-emerald-50 p-4">

                                <p className="text-xs text-emerald-700">
                                    Visible products
                                </p>

                                <h3 className="text-2xl font-bold text-emerald-800 mt-2">
                                    {formatNumber(dashboard.visibleProducts)}
                                </h3>

                            </div>


                            <div className="rounded-lg bg-slate-100 p-4">

                                <p className="text-xs text-slate-600">
                                    Hidden products
                                </p>

                                <h3 className="text-2xl font-bold text-slate-800 mt-2">
                                    {formatNumber(dashboard.hiddenProducts)}
                                </h3>

                            </div>

                        </div>


                        <div className="mt-5">

                            <div className="flex justify-between text-xs mb-2">

                                <span className="text-slate-500">
                                    Product visibility
                                </span>

                                <span className="font-bold">
                                    {products.length > 0
                                        ? ((dashboard.visibleProducts / products.length) * 100).toFixed(1)
                                        : "0.0"}%
                                </span>

                            </div>


                            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex">

                                <div
                                    className="h-full bg-emerald-500"
                                    style={{
                                        width: `${products.length > 0
                                            ? (dashboard.visibleProducts / products.length) * 100
                                            : 0}%`
                                    }}
                                />

                            </div>

                        </div>


                        <Link
                            to="/admin/products"
                            className="mt-5 flex items-center justify-between rounded-lg bg-sky-600 text-white px-4 py-3 text-sm font-semibold hover:bg-sky-700"
                        >
                            Manage products
                            <FiArrowRight />
                        </Link>

                    </div>

                </section>


                {/* CATEGORY ANALYTICS */}

                <section
                    id="categories"
                    className="scroll-mt-16 bg-white border border-slate-200 rounded-xl p-4"
                >

                    <h2 className="font-bold text-lg">
                        Category Performance
                    </h2>

                    <p className="text-xs text-slate-500 mt-1 mb-5">
                        Revenue generated by each product category
                    </p>


                    {dashboard.categorySales.length > 0 ? (

                        <div className="space-y-4">

                            {dashboard.categorySales.slice(0, 8).map(item => (

                                <div key={item.category}>

                                    <div className="flex justify-between gap-3 mb-1.5">

                                        <span className="text-sm font-medium text-slate-700">
                                            {item.category}
                                        </span>

                                        <span className="text-sm font-bold text-slate-800">
                                            {formatCurrency(item.revenue)}
                                        </span>

                                    </div>


                                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">

                                        <div
                                            className="h-full rounded-full bg-sky-500"
                                            style={{
                                                width: `${(item.revenue / maxCategoryRevenue) * 100}%`
                                            }}
                                        />

                                    </div>


                                    <p className="text-[10px] text-slate-400 mt-1">
                                        {formatNumber(item.quantity)} units sold
                                    </p>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="py-12 text-center text-sm text-slate-400">
                            No category sales available.
                        </div>

                    )}

                </section>


                {/* RECENT ORDERS */}

                <section
                    id="recent-orders"
                    className="scroll-mt-16 bg-white border border-slate-200 rounded-xl overflow-hidden"
                >

                    <div className="p-4 flex items-center justify-between gap-3">

                        <div>

                            <h2 className="font-bold text-lg">
                                Recent Orders
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Latest customer orders
                            </p>

                        </div>


                        <Link
                            to="/admin"
                            className="flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
                        >
                            View all
                            <FiArrowRight />
                        </Link>

                    </div>


                    {dashboard.recentOrders.length > 0 ? (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-[#F1F7FA] text-[10px] uppercase tracking-wider text-slate-500">

                                    <tr>

                                        <th className="px-4 py-3">Order ID</th>
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Amount</th>
                                        <th className="px-4 py-3">Status</th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y divide-slate-100">

                                    {dashboard.recentOrders.map((order, index) => {

                                        const status = normalizeStatus(order.status);

                                        const statusColors = {
                                            completed: "bg-emerald-100 text-emerald-700",
                                            pending: "bg-amber-100 text-amber-700",
                                            processing: "bg-blue-100 text-blue-700",
                                            shipped: "bg-purple-100 text-purple-700",
                                            cancelled: "bg-red-100 text-red-700",
                                            delivered: "bg-teal-100 text-teal-700"
                                        };


                                        return (

                                            <tr
                                                key={order.orderId || index}
                                                className="hover:bg-slate-50"
                                            >

                                                <td className="px-4 py-3 text-sm font-semibold whitespace-nowrap">
                                                    {order.orderId || "N/A"}
                                                </td>


                                                <td className="px-4 py-3">

                                                    <p className="text-sm font-medium whitespace-nowrap">
                                                        {order.firstName} {order.lastName}
                                                    </p>

                                                    <p className="text-[10px] text-slate-400">
                                                        {order.email}
                                                    </p>

                                                </td>


                                                <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                                                    {getOrderDate(order)?.toLocaleDateString("en-LK") || "N/A"}
                                                </td>


                                                <td className="px-4 py-3 text-sm font-semibold whitespace-nowrap">
                                                    {formatCurrency(order.total)}
                                                </td>


                                                <td className="px-4 py-3">

                                                    <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold capitalize whitespace-nowrap ${
                                                        statusColors[status] ||
                                                        "bg-slate-100 text-slate-600"
                                                    }`}>
                                                        {status}
                                                    </span>

                                                </td>

                                            </tr>

                                        );

                                    })}

                                </tbody>

                            </table>

                        </div>

                    ) : (

                        <div className="py-12 text-center text-sm text-slate-400">
                            No recent orders found.
                        </div>

                    )}

                </section>


                {/* FOOTER */}

                <footer className="flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-400 py-2">

                    <p>
                        i-Computers Admin Dashboard
                    </p>

                    <p>
                        Analytics calculated from available store data
                    </p>

                </footer>

            </main>

        </div>

    );

}
