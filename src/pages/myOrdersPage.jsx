
import axios from "axios";
import { useEffect, useState } from "react";

import LoadingAnimation from "../components/loadingAnimation";

import {
    FiPackage,
    FiShoppingBag,
    FiSearch,
    FiEye,
    FiChevronLeft,
    FiChevronRight,
    FiRefreshCw,
    FiX,
    FiSun,
    FiMoon,
    FiCalendar,
    FiHash,
    FiMapPin,
    FiPhone,
    FiMail,
    FiTruck,
    FiCheckCircle,
    FiClock,
    FiShoppingCart,
    FiFileText
} from "react-icons/fi";

export default function MyOrdersPage() {

    const [orders, setOrders] = useState([]);

    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);

    const [isLoaded, setIsLoaded] = useState(false);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [selectedOrder, setSelectedOrder] = useState(null);

    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    // Theme state
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("myOrdersTheme") === "dark";
    });

    // Toggle theme
    function toggleTheme() {

        setDarkMode((previousMode) => {

            const newMode = !previousMode;

            localStorage.setItem(
                "myOrdersTheme",
                newMode ? "dark" : "light"
            );

            return newMode;

        });

    }

    // Fetch logged-in user's orders
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {

            setError("Please log in to view your orders.");
            setIsLoaded(true);

            return;

        }

        setIsLoaded(false);
        setError("");

        axios.get(
            import.meta.env.VITE_API_URL +
            "/orders/" +
            pageSize +
            "/" +
            pageNumber,
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        )
        .then((response) => {

            setOrders(response.data.orders || []);
            setTotalPages(response.data.totalPages || 0);
            setTotalOrders(response.data.totalOrders || 0);

        })
        .catch((error) => {

            console.log("Error fetching my orders:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load your orders. Please try again."
            );

        })
        .finally(() => {

            setIsLoaded(true);

        });

    }, [pageNumber, pageSize, refreshKey]);

    // Format price
    function formatPrice(price) {

        return new Intl.NumberFormat("en-LK", {
            style: "currency",
            currency: "LKR",
            maximumFractionDigits: 2
        }).format(price || 0);

    }

    // Format date
    function formatDate(date) {

        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    }

    // Format date and time
    function formatDateTime(date) {

        if (!date) return "N/A";

        return new Date(date).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    }

    // Status styling
    function getStatusStyle(status) {

        switch (status?.toLowerCase()) {

            case "pending":
                return darkMode
                    ? "bg-amber-900/60 text-amber-300 border-amber-700"
                    : "bg-amber-100 text-amber-800 border-amber-200";

            case "processing":
                return darkMode
                    ? "bg-blue-900/60 text-blue-300 border-blue-700"
                    : "bg-blue-100 text-blue-800 border-blue-200";

            case "shipped":
                return darkMode
                    ? "bg-purple-900/60 text-purple-300 border-purple-700"
                    : "bg-purple-100 text-purple-800 border-purple-200";

            case "delivered":
                return darkMode
                    ? "bg-emerald-900/60 text-emerald-300 border-emerald-700"
                    : "bg-emerald-100 text-emerald-800 border-emerald-200";

            case "cancelled":
                return darkMode
                    ? "bg-red-900/60 text-red-300 border-red-700"
                    : "bg-red-100 text-red-800 border-red-200";

            default:
                return darkMode
                    ? "bg-gray-700 text-gray-300 border-gray-600"
                    : "bg-gray-100 text-gray-700 border-gray-200";

        }

    }

    // Status icon
    function getStatusIcon(status) {

        switch (status?.toLowerCase()) {

            case "pending":
                return <FiClock size={15} />;

            case "processing":
                return <FiPackage size={15} />;

            case "shipped":
                return <FiTruck size={15} />;

            case "delivered":
                return <FiCheckCircle size={15} />;

            case "cancelled":
                return <FiX size={15} />;

            default:
                return <FiPackage size={15} />;

        }

    }

    // Calculate total items
    function getTotalItems(items) {

        return items?.reduce(
            (total, item) => total + (Number(item.qty) || 0),
            0
        ) || 0;

    }

    // Search and filter orders
    const filteredOrders = orders.filter((order) => {

        const searchValue = search.toLowerCase();

        const matchesSearch =
            order.orderId?.toLowerCase().includes(searchValue) ||
            order.items?.some((item) =>
                item.name?.toLowerCase().includes(searchValue) ||
                item.productId?.toLowerCase().includes(searchValue)
            );

        const matchesStatus =
            statusFilter === "All" ||
            order.status?.toLowerCase() === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;

    });

    // Theme classes
    const pageBg = darkMode
        ? "bg-[#111827]"
        : "bg-[#DCE6ED]";

    const panelBg = darkMode
        ? "bg-[#1F2937]"
        : "bg-[#F8FAFC]";

    const headerBg = darkMode
        ? "bg-[#243B50]"
        : "bg-[#B9D9E9]";

    const summaryBg = darkMode
        ? "bg-[#172334]"
        : "bg-[#D3E2EB]";

    const tableHeaderBg = darkMode
        ? "bg-[#164E63]"
        : "bg-[#5BAACB]";

    const tableText = darkMode
        ? "text-gray-200"
        : "text-slate-800";

    const mutedText = darkMode
        ? "text-gray-400"
        : "text-slate-600";

    const borderColor = darkMode
        ? "border-gray-700"
        : "border-slate-300";

    const inputBg = darkMode
        ? "bg-[#273449] text-gray-100 border-gray-600"
        : "bg-white text-[#01303f] border-slate-300";

    const cardBg = darkMode
        ? "bg-[#1F3044]"
        : "bg-white";

    const innerCardBg = darkMode
        ? "bg-[#26384D]"
        : "bg-[#F3F7FA]";

    const modalBorder = darkMode
        ? "border-gray-700"
        : "border-slate-200";

    const modalMuted = darkMode
        ? "text-slate-400"
        : "text-slate-500";

    return (

        <div className={`w-full min-h-screen ${pageBg} p-3 sm:p-5 transition-colors  duration-200`}>

            <div className={`w-full max-w-7xl mx-auto rounded-xl border ${borderColor} ${panelBg} shadow-sm overflow-hidden`}>

                {/* Page Header */}

                <div className={`px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 ${headerBg} border-b ${borderColor}`}>

                    <div>

                        <div className="flex items-center gap-2">

                            <FiShoppingBag className="text-sky-600" size={20} />

                            <h2 className={`text-lg sm:text-xl font-bold ${tableText}`}>
                                My Orders
                            </h2>

                        </div>

                        <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                            View and track your purchases
                        </p>

                    </div>

                    <div className="flex items-center gap-2">

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                                darkMode
                                    ? "bg-amber-400 text-gray-900 hover:bg-amber-300"
                                    : "bg-[#334155] text-white hover:bg-[#1e293b]"
                            }`}
                        >

                            {darkMode
                                ? <FiSun size={15} />
                                : <FiMoon size={15} />
                            }

                            {darkMode ? "Light Mode" : "Dark Mode"}

                        </button>

                        <button
                            type="button"
                            onClick={() => setRefreshKey(prev => prev + 1)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#075985] hover:bg-[#0369a1] text-white text-xs font-semibold transition"
                        >

                            <FiRefreshCw size={14} />

                            Refresh

                        </button>

                    </div>

                </div>

                {/* Summary Cards */}

                <div className={`grid grid-cols-2 gap-3 px-3 sm:px-5 py-4 ${summaryBg}`}>

                    <div className={`${panelBg} border ${borderColor} rounded-lg p-4`}>

                        <div className="flex items-center justify-between">

                            <div>

                                <p className={`text-xs ${mutedText}`}>
                                    Total Orders
                                </p>

                                <h3 className={`text-2xl font-bold mt-1 ${tableText}`}>
                                    {totalOrders}
                                </h3>

                            </div>

                            <div className="w-10 h-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">

                                <FiShoppingBag size={21} />

                            </div>

                        </div>

                    </div>

                    <div className={`${panelBg} border ${borderColor} rounded-lg p-4`}>

                        <div className="flex items-center justify-between">

                            <div>

                                <p className={`text-xs ${mutedText}`}>
                                    Pending Orders
                                </p>

                                <h3 className="text-2xl font-bold mt-1 text-amber-500">

                                    {orders.filter(
                                        order => order.status?.toLowerCase() === "pending"
                                    ).length}

                                </h3>

                            </div>

                            <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center">

                                <FiClock size={21} />

                            </div>

                        </div>

                    </div>

                </div>

                {/* Orders Section */}

                <div className="p-3 sm:p-5">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">

                        <div>

                            <h3 className={`font-bold ${tableText}`}>
                                Your Order History
                            </h3>

                            <p className={`text-xs mt-1 ${mutedText}`}>
                                Your purchases are displayed below.
                            </p>

                        </div>

                        {/* Search and Filter */}

                        <div className="flex flex-col sm:flex-row gap-2">

                            <div className="relative">

                                <FiSearch
                                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
                                    size={15}
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search order or product..."
                                    className={`w-full sm:w-64 pl-9 pr-3 py-2 text-xs border rounded-lg outline-none focus:border-sky-500 ${inputBg}`}
                                />

                            </div>

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className={`px-3 py-2 text-xs border rounded-lg outline-none focus:border-sky-500 ${inputBg}`}
                            >

                                <option value="All">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>

                            </select>

                        </div>

                    </div>

                    {/* Loading */}

                    {!isLoaded ? (

                        <div className="min-h-[300px] flex items-center justify-center">

                            <LoadingAnimation />

                        </div>

                    ) : error ? (

                        <div className="min-h-[300px] flex flex-col items-center justify-center text-center gap-3">

                            <FiX size={35} className="text-red-500" />

                            <p className="text-sm text-red-500">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() => setRefreshKey(prev => prev + 1)}
                                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold"
                            >
                                Try Again
                            </button>

                        </div>

                    ) : (

                        <>

                            {/* Orders Table */}

                            <div className="w-full overflow-x-auto rounded-lg border border-slate-300/40">

                                <table className="w-full min-w-[850px] text-left border-collapse">

                                    <thead className={`${tableHeaderBg} text-white`}>

                                        <tr className="h-11 text-[10px] sm:text-xs uppercase tracking-wide">

                                            <th className="px-4">Order ID</th>

                                            <th className="px-4">Products</th>

                                            <th className="px-4">Items</th>

                                            <th className="px-4">Total</th>

                                            <th className="px-4">Order Date</th>

                                            <th className="px-4">Status</th>

                                            <th className="px-4 text-center">Action</th>

                                        </tr>

                                    </thead>

                                    <tbody className={`divide-y ${darkMode ? "divide-gray-700" : "divide-slate-200"}`}>

                                        {filteredOrders.length === 0 ? (

                                            <tr>

                                                <td
                                                    colSpan="7"
                                                    className={`text-center py-16 ${mutedText}`}
                                                >

                                                    <FiShoppingBag className="mx-auto text-4xl mb-3 opacity-50" />

                                                    <p className="font-bold text-sm">
                                                        No Orders Found
                                                    </p>

                                                    <p className="text-xs mt-1">
                                                        {orders.length === 0
                                                            ? "You have not placed any orders yet."
                                                            : "No orders match your search or selected filter."
                                                        }
                                                    </p>

                                                </td>

                                            </tr>

                                        ) : (

                                            filteredOrders.map((order, index) => (

                                                <tr
                                                    key={order._id}
                                                    className={`h-16 transition-colors ${
                                                        darkMode
                                                            ? index % 2 === 0
                                                                ? "bg-[#1F2937] hover:bg-[#334155]"
                                                                : "bg-[#243244] hover:bg-[#334155]"
                                                            : index % 2 === 0
                                                                ? "bg-white hover:bg-[#D4E8F2]"
                                                                : "bg-[#E7F0F5] hover:bg-[#D4E8F2]"
                                                    }`}
                                                >

                                                    <td className="px-4">

                                                        <span className="text-xs font-bold text-sky-500">
                                                            {order.orderId}
                                                        </span>

                                                    </td>

                                                    <td className="px-4">

                                                        <div className={`text-xs font-semibold ${tableText}`}>

                                                            {order.items?.[0]?.name || "Product"}

                                                        </div>

                                                        {order.items?.length > 1 && (

                                                            <p className={`text-[10px] mt-1 ${mutedText}`}>

                                                                + {order.items.length - 1} more product(s)

                                                            </p>

                                                        )}

                                                    </td>

                                                    <td className="px-4">

                                                        <span className={`inline-flex items-center gap-2 text-xs ${tableText}`}>

                                                            <FiPackage className="text-sky-500" />

                                                            {getTotalItems(order.items)}

                                                        </span>

                                                    </td>

                                                    <td className={`px-4 text-xs font-bold whitespace-nowrap ${tableText}`}>

                                                        {formatPrice(order.total)}

                                                    </td>

                                                    <td className={`px-4 text-xs whitespace-nowrap ${mutedText}`}>

                                                        {formatDate(order.date)}

                                                    </td>

                                                    <td className="px-4">

                                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold capitalize border ${getStatusStyle(order.status)}`}>

                                                            {getStatusIcon(order.status)}

                                                            {order.status || "pending"}

                                                        </span>

                                                    </td>

                                                    <td className="px-4 text-center">

                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedOrder(order)}
                                                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition"
                                                        >

                                                            <FiEye size={13} />

                                                            View Details

                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                        )}

                                    </tbody>

                                </table>

                            </div>

                            {/* Pagination */}

                            <div className={`mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-2 py-3 border-t ${borderColor}`}>

                                <div className={`flex items-center gap-2 text-xs ${mutedText}`}>

                                    <span>Rows per page</span>

                                    <select
                                        value={pageSize}
                                        onChange={(e) => {
                                            setPageSize(Number(e.target.value));
                                            setPageNumber(1);
                                        }}
                                        className={`border rounded px-2 py-1.5 outline-none ${inputBg}`}
                                    >

                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>

                                    </select>

                                </div>

                                <div className="flex items-center gap-3">

                                    <span className={`text-xs ${mutedText}`}>

                                        Page {pageNumber} of {totalPages}

                                    </span>

                                    <button
                                        type="button"
                                        disabled={pageNumber <= 1}
                                        onClick={() => setPageNumber(prev => prev - 1)}
                                        className={`p-2 border rounded-lg disabled:opacity-40 disabled:cursor-not-allowed ${
                                            darkMode
                                                ? "border-gray-600 text-gray-200 hover:bg-gray-700"
                                                : "border-slate-300 text-slate-700 hover:bg-slate-200"
                                        }`}
                                    >

                                        <FiChevronLeft size={15} />

                                    </button>

                                    <button
                                        type="button"
                                        disabled={pageNumber >= totalPages || totalPages === 0}
                                        onClick={() => setPageNumber(prev => prev + 1)}
                                        className={`p-2 border rounded-lg disabled:opacity-40 disabled:cursor-not-allowed ${
                                            darkMode
                                                ? "border-gray-600 text-gray-200 hover:bg-gray-700"
                                                : "border-slate-300 text-slate-700 hover:bg-slate-200"
                                        }`}
                                    >

                                        <FiChevronRight size={15} />

                                    </button>

                                </div>

                            </div>

                        </>

                    )}

                </div>

            </div>

            {/* Order Details Modal */}

            {selectedOrder && (

                <div
                    onClick={() => setSelectedOrder(null)}
                    className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex justify-center items-center p-2 sm:p-4"
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full max-w-4xl max-h-[94vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col border ${
                            darkMode
                                ? "bg-[#111E2D] border-gray-700"
                                : "bg-[#F3F7FB] border-white"
                        }`}
                    >

                        {/* Modal Header */}

                        <div className="shrink-0 px-5 py-5 bg-gradient-to-r from-[#075985] via-[#0284C7] to-[#0EA5E9] text-white">

                            <div className="flex items-start justify-between gap-3">

                                <div>

                                    <div className="flex items-center gap-2 text-sky-100 text-xs font-semibold mb-2">

                                        <FiShoppingBag size={15} />

                                        ORDER DETAILS

                                    </div>

                                    <h2 className="text-xl sm:text-2xl font-bold">
                                        Your Order
                                    </h2>

                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-sky-100">

                                        <span className="flex items-center gap-1.5">

                                            <FiHash size={14} />

                                            {selectedOrder.orderId}

                                        </span>

                                        <span className="flex items-center gap-1.5">

                                            <FiCalendar size={14} />

                                            {formatDate(selectedOrder.date)}

                                        </span>

                                    </div>

                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedOrder(null)}
                                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                                >

                                    <FiX size={20} />

                                </button>

                            </div>

                            <div className="mt-4">

                                <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-sm font-bold capitalize">

                                    {getStatusIcon(selectedOrder.status)}

                                    {selectedOrder.status || "pending"}

                                </span>

                            </div>

                        </div>

                        {/* Modal Content */}

                        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5">

                            {/* Overview */}

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                                <div className={`${cardBg} border ${modalBorder} rounded-xl p-4`}>

                                    <p className={`text-xs ${modalMuted}`}>
                                        Total Items
                                    </p>

                                    <p className={`text-xl font-bold mt-1 ${tableText}`}>
                                        {getTotalItems(selectedOrder.items)}
                                    </p>

                                </div>

                                <div className={`${cardBg} border ${modalBorder} rounded-xl p-4`}>

                                    <p className={`text-xs ${modalMuted}`}>
                                        Order Date
                                    </p>

                                    <p className={`text-sm font-bold mt-2 ${tableText}`}>
                                        {formatDateTime(selectedOrder.date)}
                                    </p>

                                </div>

                                <div className={`${cardBg} border ${modalBorder} rounded-xl p-4`}>

                                    <p className={`text-xs ${modalMuted}`}>
                                        Total Amount
                                    </p>

                                    <p className="text-lg font-bold mt-1 text-sky-500">
                                        {formatPrice(selectedOrder.total)}
                                    </p>

                                </div>

                            </div>

                            {/* Delivery Information */}

                            <section className={`${cardBg} border ${modalBorder} rounded-xl overflow-hidden`}>

                                <div className={`px-4 py-4 border-b ${modalBorder} flex items-center gap-3`}>

                                    <div className="w-9 h-9 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">

                                        <FiMapPin size={18} />

                                    </div>

                                    <div>

                                        <h3 className={`font-bold ${tableText}`}>
                                            Delivery Information
                                        </h3>

                                        <p className={`text-xs ${modalMuted}`}>
                                            Your delivery and contact details
                                        </p>

                                    </div>

                                </div>

                                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">

                                    <div className={`${innerCardBg} rounded-lg p-4`}>

                                        <p className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>

                                            <FiMail />

                                            EMAIL ADDRESS

                                        </p>

                                        <p className={`text-sm font-semibold break-all ${tableText}`}>
                                            {selectedOrder.email || "Not available"}
                                        </p>

                                    </div>

                                    <div className={`${innerCardBg} rounded-lg p-4`}>

                                        <p className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>

                                            <FiPhone />

                                            PHONE NUMBER

                                        </p>

                                        <p className={`text-sm font-semibold ${tableText}`}>
                                            {selectedOrder.phone || "Not available"}
                                        </p>

                                    </div>

                                    <div className={`${innerCardBg} rounded-lg p-4 sm:col-span-2`}>

                                        <p className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>

                                            <FiMapPin />

                                            DELIVERY ADDRESS

                                        </p>

                                        <p className={`text-sm font-semibold leading-relaxed ${tableText}`}>

                                            {[
                                                selectedOrder.addressLine1,
                                                selectedOrder.addressLine2,
                                                selectedOrder.city,
                                                selectedOrder.postalCode,
                                                selectedOrder.country
                                            ].filter(Boolean).join(", ") || "Not available"}

                                        </p>

                                    </div>

                                </div>

                            </section>

                            {/* Ordered Products */}

                            <section className={`${cardBg} border ${modalBorder} rounded-xl overflow-hidden`}>

                                <div className={`px-4 py-4 border-b ${modalBorder} flex items-center justify-between`}>

                                    <div className="flex items-center gap-3">

                                        <div className="w-9 h-9 rounded-lg bg-violet-500/15 text-violet-500 flex items-center justify-center">

                                            <FiPackage size={18} />

                                        </div>

                                        <div>

                                            <h3 className={`font-bold ${tableText}`}>
                                                Ordered Products
                                            </h3>

                                            <p className={`text-xs ${modalMuted}`}>
                                                Products in this purchase
                                            </p>

                                        </div>

                                    </div>

                                    <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-500">

                                        {selectedOrder.items?.length || 0} Products

                                    </span>

                                </div>

                                <div className="p-4 space-y-3">

                                    {selectedOrder.items?.length > 0 ? (

                                        selectedOrder.items.map((item, index) => (

                                            <div
                                                key={index}
                                                className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border ${
                                                    darkMode
                                                        ? "bg-[#26384D] border-gray-700"
                                                        : "bg-[#F7FAFC] border-slate-200"
                                                }`}
                                            >

                                                <div className={`w-20 h-20 shrink-0 rounded-lg border overflow-hidden ${
                                                    darkMode
                                                        ? "bg-gray-700 border-gray-600"
                                                        : "bg-white border-slate-200"
                                                }`}>

                                                    <img
                                                        src={item.image || "/images/default-product.png"}
                                                        alt={item.name || "Product"}
                                                        onError={(e) => {
                                                            e.currentTarget.onerror = null;
                                                            e.currentTarget.src = "/images/default-product.png";
                                                        }}
                                                        className="w-full h-full object-contain p-1"
                                                    />

                                                </div>

                                                <div className="flex-1 min-w-0">

                                                    <p className={`text-sm font-bold ${tableText}`}>
                                                        {item.name || "Unnamed Product"}
                                                    </p>

                                                    <p className={`text-xs mt-1 ${modalMuted}`}>
                                                        Product ID: {item.productId || "N/A"}
                                                    </p>

                                                    <div className="flex flex-wrap items-center gap-3 mt-3">

                                                        <span className={`text-xs px-2.5 py-1 rounded-lg ${
                                                            darkMode
                                                                ? "bg-slate-700 text-slate-200"
                                                                : "bg-slate-200 text-slate-700"
                                                        }`}>
                                                            Quantity: {item.qty}
                                                        </span>

                                                        <span className={`text-xs ${modalMuted}`}>
                                                            {formatPrice(item.price)} per item
                                                        </span>

                                                    </div>

                                                </div>

                                                <div className="sm:text-right sm:min-w-[130px]">

                                                    <p className={`text-xs ${modalMuted}`}>
                                                        Item Total
                                                    </p>

                                                    <p className="text-lg font-bold text-sky-500">
                                                        {formatPrice(item.price * item.qty)}
                                                    </p>

                                                </div>

                                            </div>

                                        ))

                                    ) : (

                                        <p className={`text-center py-8 text-sm ${modalMuted}`}>
                                            No products found in this order.
                                        </p>

                                    )}

                                </div>

                            </section>

                            {/* Order Summary */}

                            <section className={`rounded-xl p-5 border ${
                                darkMode
                                    ? "bg-gradient-to-br from-[#12344A] to-[#164E63] border-sky-800"
                                    : "bg-gradient-to-br from-[#E0F2FE] to-[#CDEBFA] border-sky-200"
                            }`}>

                                <div className="flex items-center gap-2 mb-4">

                                    <FiFileText className={darkMode ? "text-sky-300" : "text-sky-700"} size={18} />

                                    <h3 className={`font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>
                                        Order Summary
                                    </h3>

                                </div>

                                <div className={`flex justify-between text-sm mb-3 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>

                                    <span>Total Items</span>

                                    <span className="font-semibold">
                                        {getTotalItems(selectedOrder.items)}
                                    </span>

                                </div>

                                <div className={`flex justify-between text-sm mb-4 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>

                                    <span>Delivery City</span>

                                    <span className="font-semibold">
                                        {selectedOrder.city || "N/A"}
                                    </span>

                                </div>

                                <div className={`border-t pt-4 flex justify-between items-center gap-3 ${
                                    darkMode ? "border-sky-700" : "border-sky-300"
                                }`}>

                                    <div>

                                        <p className={`text-sm font-semibold ${
                                            darkMode ? "text-sky-100" : "text-slate-700"
                                        }`}>
                                            Grand Total
                                        </p>

                                        <p className={`text-xs mt-1 ${
                                            darkMode ? "text-sky-200/70" : "text-slate-500"
                                        }`}>
                                            Total amount of your order
                                        </p>

                                    </div>

                                    <p className={`text-xl sm:text-2xl font-extrabold ${
                                        darkMode ? "text-white" : "text-sky-800"
                                    }`}>
                                        {formatPrice(selectedOrder.total)}
                                    </p>

                                </div>

                            </section>

                            {/* Order Status */}

                            <section className={`${cardBg} border ${modalBorder} rounded-xl p-4`}>

                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center">

                                        <FiTruck size={20} />

                                    </div>

                                    <div>

                                        <h3 className={`font-bold ${tableText}`}>
                                            Order Status
                                        </h3>

                                        <p className={`text-xs ${modalMuted}`}>
                                            Current progress of your order
                                        </p>

                                    </div>

                                </div>

                                <div className="mt-4">

                                    <span className={`inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-bold capitalize border ${getStatusStyle(selectedOrder.status)}`}>

                                        {getStatusIcon(selectedOrder.status)}

                                        {selectedOrder.status || "pending"}

                                    </span>

                                </div>

                                {selectedOrder.status?.toLowerCase() === "delivered" && (

                                    <p className="mt-3 text-xs text-emerald-500 flex items-center gap-2">

                                        <FiCheckCircle />

                                        Your order has been delivered.

                                    </p>

                                )}

                                {selectedOrder.status?.toLowerCase() === "cancelled" && (

                                    <p className="mt-3 text-xs text-red-500 flex items-center gap-2">

                                        <FiX />

                                        This order has been cancelled.

                                    </p>

                                )}

                            </section>

                        </div>

                        {/* Modal Footer */}

                        <div className={`shrink-0 px-5 py-3 border-t flex justify-between items-center ${
                            darkMode
                                ? "bg-[#172334] border-gray-700"
                                : "bg-white border-slate-200"
                        }`}>

                            <p className={`hidden sm:block text-xs ${modalMuted}`}>
                                Order ID: {selectedOrder.orderId}
                            </p>

                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                                className={`ml-auto px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
                                    darkMode
                                        ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                                        : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                                }`}
                            >

                                Close Details

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}
