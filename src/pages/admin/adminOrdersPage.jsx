
import axios from "axios";
import { useEffect, useState } from "react";
import LoadingAnimation from "../../components/loadingAnimation";
import {
    FiSearch,
    FiEye,
    FiChevronLeft,
    FiChevronRight,
    FiShoppingBag,
    FiRefreshCw,
    FiX,
    FiPackage,
    FiSun,
    FiMoon,
    FiSave,
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiCalendar,
    FiHash,
    FiTruck,
    FiCheckCircle,
    FiClock,
    FiFileText,
    FiArrowRight,
    FiShoppingCart
} from "react-icons/fi";

export default function AdminOrdersPage() {

    const [orders, setOrders] = useState([]);
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(null);

    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    // Order editing states
    const [editStatus, setEditStatus] = useState("pending");
    const [editNote, setEditNote] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");
    const [saveError, setSaveError] = useState("");

    // Theme state
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("adminOrdersTheme") === "dark";
    });

    function toggleTheme() {
        setDarkMode((previousMode) => {
            const newMode = !previousMode;

            localStorage.setItem(
                "adminOrdersTheme",
                newMode ? "dark" : "light"
            );

            return newMode;
        });
    }

    // Fetch orders
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            setError("Authentication token not found. Please log in again.");
            setIsLoaded(true);
            return;
        }

        setIsLoaded(false);
        setError("");

        axios.get(
            import.meta.env.VITE_API_URL + "/orders/" + pageSize + "/" + pageNumber,
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        ).then((response) => {

            setOrders(response.data.orders || []);
            setTotalPages(response.data.totalPages || 0);

        }).catch((error) => {

            console.log("Error fetching orders:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load orders. Please try again."
            );

        }).finally(() => {

            setIsLoaded(true);

        });

    }, [pageNumber, pageSize, refreshKey]);

    // Open order details
    function openOrderDetails(order) {

        setSelectedOrder(order);
        setEditStatus(order.status || "pending");
        setEditNote(order.note || "");
        setSaveMessage("");
        setSaveError("");

    }

    // Check whether admin made changes
    const hasChanges = selectedOrder && (
        editStatus !== (selectedOrder.status || "pending") ||
        editNote !== (selectedOrder.note || "")
    );

    // Save order status and note
    async function saveOrderChanges() {

        if (!selectedOrder || !hasChanges) {
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            setSaveError("Authentication token not found. Please log in again.");
            return;
        }

        setIsSaving(true);
        setSaveMessage("");
        setSaveError("");

        try {

            const response = await axios.put(
                import.meta.env.VITE_API_URL + "/orders/" + selectedOrder.orderId,
                {
                    status: editStatus,
                    note: editNote
                },
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            const updatedOrder = response.data.order || {
                ...selectedOrder,
                status: editStatus,
                note: editNote
            };

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.orderId === selectedOrder.orderId
                        ? updatedOrder
                        : order
                )
            );

            setSelectedOrder(updatedOrder);

            setEditStatus(updatedOrder.status || "pending");
            setEditNote(updatedOrder.note || "");

            setSaveMessage("Order updated successfully!");

        } catch (error) {

            console.log("Error updating order:", error);

            setSaveError(
                error.response?.data?.message ||
                "Failed to update order. Please try again."
            );

        } finally {

            setIsSaving(false);

        }

    }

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

    // Search and filter orders
    const filteredOrders = orders.filter((order) => {

        const searchValue = search.toLowerCase();

        const matchesSearch =
            order.orderId?.toLowerCase().includes(searchValue) ||
            order.firstName?.toLowerCase().includes(searchValue) ||
            order.lastName?.toLowerCase().includes(searchValue) ||
            order.email?.toLowerCase().includes(searchValue) ||
            order.phone?.toLowerCase().includes(searchValue);

        const matchesStatus =
            statusFilter === "All" ||
            order.status?.toLowerCase() === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;

    });

    // Calculate total items
    function getTotalItems(items) {

        return items?.reduce((total, item) => total + item.qty, 0) || 0;

    }

    // Theme classes
    const pageBg = darkMode ? "bg-[#111827]" : "bg-[#DCE6ED]";
    const panelBg = darkMode ? "bg-[#1F2937]" : "bg-[#F8FAFC]";
    const headerBg = darkMode ? "bg-[#243B50]" : "bg-[#B9D9E9]";
    const summaryBg = darkMode ? "bg-[#172334]" : "bg-[#D3E2EB]";
    const toolbarBg = darkMode ? "bg-[#1F2937]" : "bg-[#F8FAFC]";
    const tableHeaderBg = darkMode ? "bg-[#164E63]" : "bg-[#5BAACB]";
    const tableText = darkMode ? "text-gray-200" : "text-slate-800";
    const mutedText = darkMode ? "text-gray-400" : "text-slate-600";
    const borderColor = darkMode ? "border-gray-700" : "border-slate-300";

    const inputBg = darkMode
        ? "bg-[#273449] text-gray-100 border-gray-600"
        : "bg-white text-[#01303f] border-slate-300";

    // Modal theme classes
    const modalBg = darkMode ? "bg-[#172334]" : "bg-[#F4F8FB]";
    const cardBg = darkMode ? "bg-[#1F3044]" : "bg-white";
    const innerCardBg = darkMode ? "bg-[#26384D]" : "bg-[#F3F7FA]";
    const modalBorder = darkMode ? "border-gray-700" : "border-slate-200";
    const modalMuted = darkMode ? "text-slate-400" : "text-slate-500";

    return (

        <div className={`w-full h-full min-h-0 min-w-0 ${pageBg} p-1.5 overflow-hidden transition-colors duration-200`}>

            <div className={`w-full h-full min-h-0 ${panelBg} rounded-lg border ${borderColor} shadow-sm flex flex-col overflow-hidden transition-colors duration-200`}>

                {/* Header */}

                <div className={`h-[48px] shrink-0 px-4 flex items-center justify-between ${headerBg} border-b ${borderColor}`}>

                    <div>
                        <h2 className={`text-base font-bold ${tableText}`}>
                            Order Management
                        </h2>

                        <p className={`text-[10px] ${mutedText}`}>
                            Manage and track customer orders
                        </p>
                    </div>

                    <div className="flex items-center gap-2">

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition ${
                                darkMode
                                    ? "bg-amber-400 text-gray-900 hover:bg-amber-300"
                                    : "bg-[#334155] text-white hover:bg-[#1e293b]"
                            }`}
                        >
                            {darkMode ? <FiSun size={13} /> : <FiMoon size={13} />}
                            {darkMode ? "Light Mode" : "Dark Mode"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setRefreshKey(prev => prev + 1)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#075985] border border-[#0369a1] text-white text-[11px] font-semibold hover:bg-[#0369a1] transition"
                        >
                            <FiRefreshCw size={13} />
                            Refresh
                        </button>

                    </div>

                </div>

                {/* Summary Cards */}

                <div className={`shrink-0 grid grid-cols-3 gap-2 px-3 py-2 ${summaryBg}`}>

                    <div className={`${panelBg} border ${borderColor} rounded-md px-3 py-2 flex items-center justify-between`}>
                        <p className={`text-[10px] sm:text-xs ${mutedText}`}>Orders</p>
                        <h2 className={`text-base font-bold ${tableText}`}>{orders.length}</h2>
                    </div>

                    <div className={`${panelBg} border ${borderColor} rounded-md px-3 py-2 flex items-center justify-between`}>
                        <p className={`text-[10px] sm:text-xs ${mutedText}`}>Pending</p>
                        <h2 className="text-base font-bold text-amber-500">
                            {orders.filter(order => order.status?.toLowerCase() === "pending").length}
                        </h2>
                    </div>

                    <div className={`${panelBg} border ${borderColor} rounded-md px-3 py-2 flex items-center justify-between`}>
                        <p className={`text-[10px] sm:text-xs ${mutedText}`}>Total Pages</p>
                        <h2 className={`text-base font-bold ${tableText}`}>{totalPages}</h2>
                    </div>

                </div>

                {/* Search and Table Container */}

                <div className={`flex-1 min-h-0 w-full flex flex-col overflow-hidden ${panelBg}`}>

                    {/* Search and Filters */}

                    <div className={`shrink-0 px-3 py-2 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between border-b ${borderColor} ${toolbarBg}`}>

                        <div>
                            <h2 className={`text-xs font-bold ${tableText}`}>All Orders</h2>
                            <p className={`text-[9px] ${mutedText}`}>
                                View and manage customer purchases
                            </p>
                        </div>

                        <div className="flex flex-row gap-2">

                            <div className="relative flex-1">
                                <FiSearch
                                    className={`absolute left-2.5 top-1/2 -translate-y-1/2 ${mutedText}`}
                                    size={13}
                                />

                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className={`w-full sm:w-56 pl-8 pr-2 py-1.5 text-[11px] border rounded-md outline-none focus:border-[#02a9f7] focus:ring-2 focus:ring-[#02a9f7]/10 ${inputBg}`}
                                />
                            </div>

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className={`px-2 py-1.5 text-[11px] border rounded-md outline-none focus:border-[#02a9f7] ${inputBg}`}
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

                    {/* Loading / Error / Table */}

                    {!isLoaded ? (

                        <div className="flex-1 min-h-0 flex justify-center items-center">
                            <LoadingAnimation />
                        </div>

                    ) : error ? (

                        <div className="flex-1 min-h-0 flex flex-col justify-center items-center gap-3 text-center px-4">

                            <p className="text-sm text-red-500">{error}</p>

                            <button
                                type="button"
                                onClick={() => setRefreshKey(prev => prev + 1)}
                                className="px-4 py-2 bg-[#0284C7] hover:bg-[#0369a1] text-white rounded-lg text-sm"
                            >
                                Try Again
                            </button>

                        </div>

                    ) : (

                        <>

                            {/* Scrollable Orders Table */}

                            <div className="flex-1 min-h-0 w-full overflow-auto hide-scroll-track">

                                <table className="w-full min-w-[1050px] table-fixed text-left border-collapse">

                                    <thead className={`sticky top-0 z-20 ${tableHeaderBg}`}>
                                        <tr className="h-[32px] text-[10px] uppercase tracking-wide text-white">
                                            <th className="w-[12%] px-3 font-bold">Order ID</th>
                                            <th className="w-[16%] px-3 font-bold">Customer</th>
                                            <th className="w-[19%] px-3 font-bold">Contact</th>
                                            <th className="w-[9%] px-3 font-bold">Items</th>
                                            <th className="w-[13%] px-3 font-bold">Total</th>
                                            <th className="w-[11%] px-3 font-bold">Date</th>
                                            <th className="w-[11%] px-3 font-bold">Status</th>
                                            <th className="w-[9%] px-3 font-bold text-center">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className={`divide-y ${darkMode ? "divide-gray-700" : "divide-slate-200"}`}>

                                        {filteredOrders.length === 0 ? (

                                            <tr>
                                                <td colSpan="8" className={`text-center py-12 ${mutedText}`}>
                                                    <FiShoppingBag className="mx-auto text-3xl mb-2 opacity-50" />
                                                    <p className="text-sm font-semibold">No Orders Found</p>
                                                    <p className="text-xs opacity-70 mt-1">
                                                        No orders match your search.
                                                    </p>
                                                </td>
                                            </tr>

                                        ) : (

                                            filteredOrders.map((order, index) => (

                                                <tr
                                                    key={order._id}
                                                    className={`h-[38px] transition-colors ${
                                                        darkMode
                                                            ? index % 2 === 0
                                                                ? "bg-[#1F2937] hover:bg-[#334155]"
                                                                : "bg-[#243244] hover:bg-[#334155]"
                                                            : index % 2 === 0
                                                                ? "bg-white hover:bg-[#D4E8F2]"
                                                                : "bg-[#E7F0F5] hover:bg-[#D4E8F2]"
                                                    }`}
                                                >

                                                    <td className="px-3 py-1 text-[11px] font-semibold text-sky-500">
                                                        <span className="block truncate" title={order.orderId}>
                                                            {order.orderId}
                                                        </span>
                                                    </td>

                                                    <td className="px-3 py-1">
                                                        <p className={`text-[11px] font-semibold truncate ${tableText}`}>
                                                            {order.firstName} {order.lastName}
                                                        </p>
                                                        <p className={`text-[9px] truncate ${mutedText}`}>
                                                            {order.city}
                                                        </p>
                                                    </td>

                                                    <td className="px-3 py-1">
                                                        <p className={`text-[11px] truncate ${tableText}`} title={order.email}>
                                                            {order.email}
                                                        </p>
                                                        <p className={`text-[9px] ${mutedText}`}>
                                                            {order.phone}
                                                        </p>
                                                    </td>

                                                    <td className="px-3 py-1">
                                                        <span className={`inline-flex items-center gap-1 text-[11px] ${tableText}`}>
                                                            <FiPackage className="text-sky-500" size={12} />
                                                            {getTotalItems(order.items)}
                                                        </span>
                                                    </td>

                                                    <td className={`px-3 py-1 text-[11px] font-semibold whitespace-nowrap ${tableText}`}>
                                                        {formatPrice(order.total)}
                                                    </td>

                                                    <td className={`px-3 py-1 text-[11px] whitespace-nowrap ${mutedText}`}>
                                                        {formatDate(order.date)}
                                                    </td>

                                                    <td className="px-3 py-1">
                                                        <span className={`inline-flex px-2 py-1 rounded-full text-[9px] font-bold capitalize border ${getStatusStyle(order.status)}`}>
                                                            {order.status || "pending"}
                                                        </span>
                                                    </td>

                                                    <td className="px-3 py-1 text-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => openOrderDetails(order)}
                                                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition text-[10px] font-semibold ${
                                                                darkMode
                                                                    ? "bg-[#164E63] text-sky-200 hover:bg-sky-600 hover:text-white"
                                                                    : "bg-[#C5E3F0] text-[#01303f] hover:bg-[#028ac7] hover:text-white"
                                                            }`}
                                                        >
                                                            <FiEye size={12} />
                                                            View
                                                        </button>
                                                    </td>

                                                </tr>

                                            ))

                                        )}

                                    </tbody>

                                </table>

                            </div>

                            {/* Pagination */}

                            <div className={`h-[36px] shrink-0 flex items-center justify-between gap-2 px-3 border-t ${borderColor} ${darkMode ? "bg-[#172334]" : "bg-[#DCE6ED]"}`}>

                                <div className={`flex items-center gap-2 text-[10px] ${mutedText}`}>
                                    <span>Rows per page</span>

                                    <select
                                        value={pageSize}
                                        onChange={(e) => {
                                            setPageSize(Number(e.target.value));
                                            setPageNumber(1);
                                        }}
                                        className={`border rounded px-2 py-1 outline-none focus:border-[#02a9f7] ${inputBg}`}
                                    >
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">

                                    <span className={`text-[10px] ${mutedText}`}>
                                        Page {pageNumber} of {totalPages}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={pageNumber <= 1}
                                        onClick={() => setPageNumber(prev => prev - 1)}
                                        className={`p-1 border rounded transition disabled:opacity-40 disabled:cursor-not-allowed ${
                                            darkMode
                                                ? "border-gray-600 text-gray-200 hover:bg-gray-700"
                                                : "border-slate-300 text-slate-700 hover:bg-[#C5E3F0]"
                                        }`}
                                    >
                                        <FiChevronLeft size={13} />
                                    </button>

                                    <button
                                        type="button"
                                        disabled={pageNumber >= totalPages || totalPages === 0}
                                        onClick={() => setPageNumber(prev => prev + 1)}
                                        className={`p-1 border rounded transition disabled:opacity-40 disabled:cursor-not-allowed ${
                                            darkMode
                                                ? "border-gray-600 text-gray-200 hover:bg-gray-700"
                                                : "border-slate-300 text-slate-700 hover:bg-[#C5E3F0]"
                                        }`}
                                    >
                                        <FiChevronRight size={13} />
                                    </button>

                                </div>

                            </div>

                        </>

                    )}

                </div>

            </div>

            {/* Redesigned Order Details Modal */}

            {selectedOrder && (

                <div
                    onClick={() => !isSaving && setSelectedOrder(null)}
                    className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-md flex justify-center items-center p-2 sm:p-4"
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full max-w-5xl max-h-[94vh] overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col border ${
                            darkMode
                                ? "bg-[#111E2D] border-gray-700"
                                : "bg-[#F3F7FB] border-white"
                        }`}
                    >

                        {/* Modal Header */}

                        <div className={`relative shrink-0 px-5 sm:px-7 py-5 overflow-hidden ${
                            darkMode
                                ? "bg-gradient-to-r from-[#12344A] via-[#164E63] to-[#155E75]"
                                : "bg-gradient-to-r from-[#075985] via-[#0284C7] to-[#0EA5E9]"
                        }`}>

                            <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-white/5" />
                            <div className="absolute right-28 -bottom-24 w-48 h-48 rounded-full bg-white/5" />

                            <div className="relative flex items-start justify-between gap-4">

                                <div className="min-w-0">

                                    <div className="flex items-center gap-2 text-sky-100 text-xs font-semibold mb-2">
                                        <FiShoppingBag size={14} />
                                        ORDER MANAGEMENT
                                    </div>

                                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                                        Order Details
                                    </h2>

                                    <div className="flex flex-wrap items-center gap-3 mt-2">

                                        <span className="inline-flex items-center gap-1.5 text-sm text-sky-100 font-semibold">
                                            <FiHash size={14} />
                                            {selectedOrder.orderId}
                                        </span>

                                        <span className="text-sky-200/70">•</span>

                                        <span className="inline-flex items-center gap-1.5 text-sm text-sky-100">
                                            <FiCalendar size={14} />
                                            {formatDate(selectedOrder.date)}
                                        </span>

                                    </div>

                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedOrder(null)}
                                    disabled={isSaving}
                                    className="shrink-0 p-2.5 rounded-xl text-white bg-white/10 hover:bg-white/20 border border-white/20 transition disabled:opacity-50"
                                >
                                    <FiX size={20} />
                                </button>

                            </div>

                            <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">

                                <div className="flex items-center gap-2 text-xs text-sky-100">
                                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                                    Order information and management
                                </div>

                                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold capitalize border ${
                                    darkMode
                                        ? "bg-white/10 border-white/20 text-white"
                                        : "bg-white/20 border-white/30 text-white"
                                }`}>
                                    {getStatusIcon(selectedOrder.status)}
                                    {selectedOrder.status || "pending"}
                                </span>

                            </div>

                        </div>

                        {/* Modal Scrollable Content */}

                        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5">

                            {/* Overview Cards */}

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                                <div className={`${cardBg} border ${modalBorder} rounded-2xl p-4 flex items-center gap-3 shadow-sm`}>

                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center">
                                        <FiShoppingCart size={21} />
                                    </div>

                                    <div>
                                        <p className={`text-xs ${modalMuted}`}>Total Items</p>
                                        <p className={`text-xl font-bold ${tableText}`}>
                                            {getTotalItems(selectedOrder.items)}
                                        </p>
                                    </div>

                                </div>

                                <div className={`${cardBg} border ${modalBorder} rounded-2xl p-4 flex items-center gap-3 shadow-sm`}>

                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center">
                                        <FiCalendar size={21} />
                                    </div>

                                    <div>
                                        <p className={`text-xs ${modalMuted}`}>Order Date</p>
                                        <p className={`text-sm font-bold ${tableText}`}>
                                            {formatDate(selectedOrder.date)}
                                        </p>
                                    </div>

                                </div>

                                <div className={`${cardBg} border ${modalBorder} rounded-2xl p-4 flex items-center gap-3 shadow-sm`}>

                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                                        <FiPackage size={21} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className={`text-xs ${modalMuted}`}>Order Total</p>
                                        <p className={`text-lg font-bold truncate ${tableText}`}>
                                            {formatPrice(selectedOrder.total)}
                                        </p>
                                    </div>

                                </div>

                            </div>

                            {/* Customer Information */}

                            <section className={`${cardBg} border ${modalBorder} rounded-2xl overflow-hidden shadow-sm`}>

                                <div className={`px-4 sm:px-5 py-4 border-b ${modalBorder} flex items-center justify-between`}>

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center">
                                            <FiUser size={18} />
                                        </div>

                                        <div>
                                            <h3 className={`font-bold ${tableText}`}>
                                                Customer Information
                                            </h3>
                                            <p className={`text-xs ${modalMuted}`}>
                                                Customer contact and delivery details
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">

                                    <div className={`${innerCardBg} rounded-xl p-4`}>
                                        <div className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>
                                            <FiUser size={14} />
                                            CUSTOMER NAME
                                        </div>

                                        <p className={`font-semibold ${tableText}`}>
                                            {selectedOrder.firstName} {selectedOrder.lastName}
                                        </p>
                                    </div>

                                    <div className={`${innerCardBg} rounded-xl p-4`}>
                                        <div className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>
                                            <FiMail size={14} />
                                            EMAIL ADDRESS
                                        </div>

                                        <p className={`font-semibold text-sm break-all ${tableText}`}>
                                            {selectedOrder.email || "Not available"}
                                        </p>
                                    </div>

                                    <div className={`${innerCardBg} rounded-xl p-4`}>
                                        <div className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>
                                            <FiPhone size={14} />
                                            PHONE NUMBER
                                        </div>

                                        <p className={`font-semibold ${tableText}`}>
                                            {selectedOrder.phone || "Not available"}
                                        </p>
                                    </div>

                                    <div className={`${innerCardBg} rounded-xl p-4`}>
                                        <div className={`flex items-center gap-2 text-xs mb-2 ${modalMuted}`}>
                                            <FiMapPin size={14} />
                                            DELIVERY ADDRESS
                                        </div>

                                        <p className={`font-semibold text-sm leading-relaxed ${tableText}`}>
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

                            <section className={`${cardBg} border ${modalBorder} rounded-2xl overflow-hidden shadow-sm`}>

                                <div className={`px-4 sm:px-5 py-4 border-b ${modalBorder} flex items-center justify-between`}>

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center">
                                            <FiPackage size={18} />
                                        </div>

                                        <div>
                                            <h3 className={`font-bold ${tableText}`}>
                                                Ordered Products
                                            </h3>
                                            <p className={`text-xs ${modalMuted}`}>
                                                Products included in this order
                                            </p>
                                        </div>
                                    </div>

                                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                                        darkMode
                                            ? "bg-sky-900/50 text-sky-300"
                                            : "bg-sky-100 text-sky-700"
                                    }`}>
                                        {selectedOrder.items?.length || 0} Products
                                    </span>

                                </div>

                                <div className="p-4 sm:p-5 space-y-3">

                                    {selectedOrder.items?.length > 0 ? (

                                        selectedOrder.items.map((item, index) => (

                                            <div
                                                key={index}
                                                className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-xl border p-3 sm:p-4 transition ${
                                                    darkMode
                                                        ? "bg-[#26384D] border-gray-700 hover:border-sky-700"
                                                        : "bg-[#F7FAFC] border-slate-200 hover:border-sky-300"
                                                }`}
                                            >

                                                <div className={`w-20 h-20 shrink-0 rounded-xl overflow-hidden border ${
                                                    darkMode ? "border-gray-600 bg-gray-700" : "border-slate-200 bg-white"
                                                }`}>
                                                    <img
                                                        src={item.image || "https://via.placeholder.com/150"}
                                                        alt={item.name || "Product"}
                                                        className="w-full h-full object-contain p-1"
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">

                                                    <p className={`font-bold text-sm sm:text-base ${tableText}`}>
                                                        {item.name || "Unnamed Product"}
                                                    </p>

                                                    <p className={`text-xs mt-1 ${modalMuted}`}>
                                                        Product ID: {item.productId || "N/A"}
                                                    </p>

                                                    <div className="flex flex-wrap items-center gap-2 mt-3">

                                                        <span className={`text-xs px-2.5 py-1 rounded-lg ${
                                                            darkMode
                                                                ? "bg-slate-700 text-slate-200"
                                                                : "bg-slate-200 text-slate-700"
                                                        }`}>
                                                            Qty: {item.qty}
                                                        </span>

                                                        <span className={`text-xs ${modalMuted}`}>
                                                            {formatPrice(item.price)} per item
                                                        </span>

                                                    </div>

                                                </div>

                                                <div className="sm:text-right sm:min-w-[140px] border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-300/30">

                                                    <p className={`text-xs ${modalMuted}`}>
                                                        Item Total
                                                    </p>

                                                    <p className={`text-lg font-bold ${darkMode ? "text-sky-300" : "text-sky-700"}`}>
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

                            <section className={`rounded-2xl p-5 sm:p-6 border ${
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

                                <div className={`flex justify-between items-center text-sm mb-3 ${
                                    darkMode ? "text-slate-300" : "text-slate-600"
                                }`}>
                                    <span>Total products</span>
                                    <span className="font-semibold">
                                        {getTotalItems(selectedOrder.items)} items
                                    </span>
                                </div>

                                <div className={`flex justify-between items-center text-sm mb-4 ${
                                    darkMode ? "text-slate-300" : "text-slate-600"
                                }`}>
                                    <span>Delivery address</span>
                                    <span className="font-semibold text-right max-w-[60%]">
                                        {selectedOrder.city || "N/A"}
                                    </span>
                                </div>

                                <div className={`border-t pt-4 flex justify-between items-center ${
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
                                            Final order amount
                                        </p>
                                    </div>

                                    <p className={`text-2xl sm:text-3xl font-extrabold ${
                                        darkMode ? "text-white" : "text-sky-800"
                                    }`}>
                                        {formatPrice(selectedOrder.total)}
                                    </p>
                                </div>

                            </section>

                            {/* Order Management */}

                            <section className={`${cardBg} border ${modalBorder} rounded-2xl overflow-hidden shadow-sm`}>

                                <div className={`px-4 sm:px-5 py-4 border-b ${modalBorder} flex items-center gap-3`}>
                                    <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                                        <FiTruck size={18} />
                                    </div>

                                    <div>
                                        <h3 className={`font-bold ${tableText}`}>
                                            Order Management
                                        </h3>
                                        <p className={`text-xs ${modalMuted}`}>
                                            Update delivery progress and add an admin note
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-5 space-y-5">

                                    {/* Current and New Status */}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                        <div className={`${innerCardBg} rounded-xl p-4`}>
                                            <p className={`text-xs font-semibold mb-2 ${modalMuted}`}>
                                                CURRENT STATUS
                                            </p>

                                            <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold capitalize border ${getStatusStyle(selectedOrder.status)}`}>
                                                {getStatusIcon(selectedOrder.status)}
                                                {selectedOrder.status || "pending"}
                                            </span>
                                        </div>

                                        <div>
                                            <label className={`block text-xs font-bold mb-2 ${tableText}`}>
                                                <span className="flex items-center gap-2">
                                                    <FiArrowRight className="text-sky-500" />
                                                    CHANGE ORDER STATUS
                                                </span>
                                            </label>

                                            <select
                                                value={editStatus}
                                                onChange={(e) => {
                                                    setEditStatus(e.target.value);
                                                    setSaveMessage("");
                                                    setSaveError("");
                                                }}
                                                disabled={isSaving}
                                                className={`w-full px-4 py-3 border rounded-xl outline-none text-sm font-semibold focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition ${inputBg}`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </div>

                                    </div>

                                    {/* Admin Note */}

                                    <div>

                                        <label className={`flex items-center gap-2 text-xs font-bold mb-2 ${tableText}`}>
                                            <FiFileText className="text-sky-500" />
                                            ADMIN NOTE
                                        </label>

                                        <textarea
                                            rows={4}
                                            value={editNote}
                                            onChange={(e) => {
                                                setEditNote(e.target.value);
                                                setSaveMessage("");
                                                setSaveError("");
                                            }}
                                            disabled={isSaving}
                                            placeholder="Write an internal note about this order..."
                                            className={`w-full px-4 py-3 border rounded-xl outline-none resize-y text-sm focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition ${inputBg}`}
                                        />

                                        <p className={`text-xs mt-2 ${modalMuted}`}>
                                            Add useful information about delivery, customer requests, or order processing.
                                        </p>

                                    </div>

                                    {/* Save Feedback */}

                                    {saveMessage && (
                                        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-sm font-semibold">
                                            <FiCheckCircle size={17} />
                                            {saveMessage}
                                        </div>
                                    )}

                                    {saveError && (
                                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-semibold">
                                            <FiX size={17} />
                                            {saveError}
                                        </div>
                                    )}

                                    {/* Save Button - Only appears when changes are made */}

                                    {hasChanges && (

                                        <div className={`pt-4 border-t ${modalBorder} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>

                                            <p className={`text-xs ${modalMuted}`}>
                                                You have unsaved changes to this order.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={saveOrderChanges}
                                                disabled={isSaving}
                                                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-lg shadow-sky-600/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isSaving ? (
                                                    <>
                                                        <FiRefreshCw className="animate-spin" size={16} />
                                                        Saving Changes...
                                                    </>
                                                ) : (
                                                    <>
                                                        <FiSave size={16} />
                                                        Save Changes
                                                    </>
                                                )}
                                            </button>

                                        </div>

                                    )}

                                </div>

                            </section>

                        </div>

                        {/* Modal Footer */}

                        <div className={`shrink-0 px-4 sm:px-6 py-3 border-t flex items-center justify-between gap-3 ${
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
                                disabled={isSaving}
                                className={`ml-auto px-5 py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50 ${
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
