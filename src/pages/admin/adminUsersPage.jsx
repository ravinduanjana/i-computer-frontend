
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
    FiSearch,
    FiUsers,
    FiShield,
    FiUser,
    FiLock,
    FiUnlock,
    FiChevronLeft,
    FiChevronRight,
    FiRefreshCw,
    FiMail,
    FiX,
    FiEye,
    FiCalendar,
    FiPhone,
    FiMapPin,
    FiHash,
    FiCheckCircle,
    FiAlertCircle
} from "react-icons/fi";

export default function AdminUsersPage() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const [totalUsers, setTotalUsers] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const [updatingUser, setUpdatingUser] = useState(null);

    // Selected user for details modal
    const [selectedUser, setSelectedUser] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem("token");


    // Format date
    const formatDate = (date) => {

        if (!date) {
            return "Not available";
        }

        const formattedDate = new Date(date);

        if (isNaN(formattedDate.getTime())) {
            return "Not available";
        }

        return formattedDate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };


    // Get all users
    const getUsers = async () => {

        if (!token) {
            toast.error("Please log in to access user management.");
            setLoading(false);
            return;
        }

        try {

            setLoading(true);

            const response = await axios.get(
                `${API_URL}/users/admin/users`,
                {
                    params: {
                        page,
                        limit,
                        search,
                        role: roleFilter,
                        status: statusFilter
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data.users || []);
            setTotalUsers(response.data.totalUsers || 0);
            setTotalPages(response.data.totalPages || 1);

        } catch (error) {

            console.error(
                "Get users error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to load users"
            );

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        getUsers();
    }, [page, limit, search, roleFilter, statusFilter]);


    // Block / unblock user
    const updateBlockStatus = async (user) => {

        if (!token) {
            toast.error("Please log in again.");
            return;
        }

        const newStatus = !user.isBlocked;
        const action = newStatus ? "block" : "unblock";

        const loadingToast = toast.loading(
            `${newStatus ? "Blocking" : "Unblocking"} ${user.firstName}...`
        );

        try {

            setUpdatingUser(user._id);

            await axios.patch(
                `${API_URL}/users/admin/users/${user._id}/block`,
                {
                    isBlocked: newStatus
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(
                newStatus
                    ? "User blocked successfully"
                    : "User unblocked successfully",
                { id: loadingToast }
            );

            // Update selected user in modal too
            setSelectedUser(prev =>
                prev && prev._id === user._id
                    ? { ...prev, isBlocked: newStatus }
                    : prev
            );

            await getUsers();

        } catch (error) {

            console.error(
                "Update block status error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                `Unable to ${action} user`,
                { id: loadingToast }
            );

        } finally {
            setUpdatingUser(null);
        }
    };


    // Change user role
    const changeUserRole = async (user, newRole) => {

        if (user.role === newRole) {
            return;
        }

        if (!token) {
            toast.error("Please log in again.");
            return;
        }

        const loadingToast = toast.loading("Updating user role...");

        try {

            setUpdatingUser(user._id);

            await axios.patch(
                `${API_URL}/users/admin/users/${user._id}/role`,
                {
                    role: newRole
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(
                `User role changed to ${newRole} successfully`,
                { id: loadingToast }
            );

            setSelectedUser(prev =>
                prev && prev._id === user._id
                    ? { ...prev, role: newRole }
                    : prev
            );

            await getUsers();

        } catch (error) {

            console.error(
                "Change role error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to update user role",
                { id: loadingToast }
            );

            await getUsers();

        } finally {
            setUpdatingUser(null);
        }
    };


    const startIndex = totalUsers === 0
        ? 0
        : (page - 1) * limit + 1;

    const endIndex = Math.min(page * limit, totalUsers);


    return (

        <div className="w-full h-full min-h-0 flex flex-col gap-2 text-secondary overflow-hidden">

            {/* Header */}

            <div className="flex items-center justify-between gap-2 shrink-0">

                <div>
                    <h1 className="text-lg md:text-xl font-bold">
                        Users Management
                    </h1>

                    <p className="text-secondary/60 text-[11px]">
                        Manage customer accounts, permissions and access.
                    </p>
                </div>

                <button
                    onClick={getUsers}
                    disabled={loading}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-primary text-xs hover:bg-secondary/90 transition disabled:opacity-50 shrink-0"
                >
                    <FiRefreshCw className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>

            </div>


            {/* Statistics */}

            <div className="grid grid-cols-3 gap-2 shrink-0">

                <div className="bg-white rounded-lg border border-secondary/10 px-2.5 py-2 flex items-center gap-2 shadow-sm">

                    <div className="w-7 h-7 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                        <FiUsers className="text-accent text-sm" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] text-secondary/60 truncate">
                            Total users
                        </p>

                        <h2 className="text-base font-bold leading-tight">
                            {totalUsers}
                        </h2>
                    </div>

                </div>


                <div className="bg-white rounded-lg border border-secondary/10 px-2.5 py-2 flex items-center gap-2 shadow-sm">

                    <div className="w-7 h-7 rounded-md bg-green-100 flex items-center justify-center shrink-0">
                        <FiUser className="text-green-700 text-sm" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] text-secondary/60 truncate">
                            Customers on this page
                        </p>

                        <h2 className="text-base font-bold leading-tight">
                            {users.filter(user => user.role === "customer").length}
                        </h2>
                    </div>

                </div>


                <div className="bg-white rounded-lg border border-secondary/10 px-2.5 py-2 flex items-center gap-2 shadow-sm">

                    <div className="w-7 h-7 rounded-md bg-purple-100 flex items-center justify-center shrink-0">
                        <FiShield className="text-purple-700 text-sm" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] text-secondary/60 truncate">
                            Admins on this page
                        </p>

                        <h2 className="text-base font-bold leading-tight">
                            {users.filter(user => user.role === "admin").length}
                        </h2>
                    </div>

                </div>

            </div>


            {/* Search and filters */}

            <div className="bg-white border border-secondary/10 rounded-lg px-2.5 py-1.5 shadow-sm shrink-0">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">

                    <div className="relative xl:col-span-2">

                        <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-secondary/50 text-sm" />

                        <input
                            type="text"
                            placeholder="Search name or email..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            className="w-full pl-8 pr-8 py-1.5 text-xs rounded-md border border-secondary/20 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
                        />

                        {search && (
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setPage(1);
                                }}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-secondary/50 hover:text-secondary"
                            >
                                <FiX size={13} />
                            </button>
                        )}

                    </div>


                    <select
                        value={roleFilter}
                        onChange={(e) => {
                            setRoleFilter(e.target.value);
                            setPage(1);
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-secondary/20 outline-none focus:border-accent bg-white"
                    >
                        <option value="all">All roles</option>
                        <option value="customer">Customers</option>
                        <option value="admin">Admins</option>
                    </select>


                    <select
                        value={statusFilter}
                        onChange={(e) => {
                            setStatusFilter(e.target.value);
                            setPage(1);
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-secondary/20 outline-none focus:border-accent bg-white"
                    >
                        <option value="all">All statuses</option>
                        <option value="active">Active</option>
                        <option value="blocked">Blocked</option>
                    </select>

                </div>

            </div>


            {/* Users table */}

            <div className="flex-1 min-h-0 bg-white rounded-lg border border-secondary/10 shadow-sm overflow-hidden flex flex-col">

                {/* Table title */}

                <div className="px-3 py-1.5 border-b border-secondary/10 flex justify-between items-center shrink-0">

                    <h2 className="font-bold text-xs">
                        Registered Users
                    </h2>

                    <span className="text-[10px] text-secondary/60">
                        {totalUsers} users found
                    </span>

                </div>


                {/* Table content */}

                <div className="flex-1 min-h-0 overflow-auto">

                    <table className="w-full text-left border-collapse min-w-[950px]">

                        <thead className="bg-secondary text-primary sticky top-0 z-10">

                            <tr>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    User
                                </th>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    Email
                                </th>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    Role
                                </th>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    Email verification
                                </th>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    Status
                                </th>

                                <th className="px-3 py-2 text-[10px] uppercase tracking-wider">
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody className="divide-y divide-secondary/10">

                            {loading ? (

                                <tr>
                                    <td colSpan="6" className="text-center py-10">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-7 h-7 border-4 border-accent/25 border-t-accent rounded-full animate-spin"></div>
                                            <p className="text-xs text-secondary/60">
                                                Loading users...
                                            </p>
                                        </div>
                                    </td>
                                </tr>

                            ) : users.length === 0 ? (

                                <tr>
                                    <td colSpan="6" className="text-center py-10">
                                        <FiUsers className="mx-auto text-3xl text-secondary/30 mb-2" />
                                        <p className="font-semibold text-sm">
                                            No users found
                                        </p>
                                        <p className="text-xs text-secondary/50 mt-1">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>

                            ) : (

                                users.map((user) => (

                                    <tr
                                        key={user._id}
                                        className="hover:bg-primary/60 transition-colors"
                                    >

                                        {/* User */}

                                        <td className="px-3 py-1">

                                            <div className="flex items-center gap-2">

                                                <img
                                                    src={
                                                        user.image ||
                                                        "/images/default-profile.png"
                                                    }
                                                    alt=""
                                                    onError={(e) => {
                                                        e.currentTarget.src =
                                                            "/images/default-profile.png";
                                                    }}
                                                    className="w-7 h-7 rounded-full object-cover border border-secondary/10 shrink-0"
                                                />

                                                <div>
                                                    <p className="font-semibold text-[11px] leading-tight">
                                                        {user.firstName} {user.lastName}
                                                    </p>

                                                    <p className="text-[9px] text-secondary/50 leading-tight mt-0.5">
                                                        ID: {user._id.slice(-8)}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>


                                        {/* Email */}

                                        <td className="px-3 py-1">

                                            <div className="flex items-center gap-1.5 text-[11px]">
                                                <FiMail className="text-secondary/40 shrink-0" />
                                                {user.email}
                                            </div>

                                        </td>


                                        {/* Role */}

                                        <td className="px-3 py-1">

                                            <select
                                                value={user.role}
                                                disabled={updatingUser === user._id}
                                                onChange={(e) => changeUserRole(user, e.target.value)}
                                                className={`px-2 py-1 rounded-md text-[10px] font-bold border outline-none cursor-pointer disabled:opacity-50 ${
                                                    user.role === "admin"
                                                        ? "bg-purple-50 text-purple-700 border-purple-200"
                                                        : "bg-blue-50 text-blue-700 border-blue-200"
                                                }`}
                                            >

                                                <option value="customer">
                                                    Customer
                                                </option>

                                                <option value="admin">
                                                    Admin
                                                </option>

                                            </select>

                                        </td>


                                        {/* Email verification */}

                                        <td className="px-3 py-1">

                                            <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                                                user.isEmailVerified
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}>
                                                {user.isEmailVerified
                                                    ? "Verified"
                                                    : "Not verified"}
                                            </span>

                                        </td>


                                        {/* Status */}

                                        <td className="px-3 py-1">

                                            <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                                                user.isBlocked
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}>
                                                {user.isBlocked ? "Blocked" : "Active"}
                                            </span>

                                        </td>


                                        {/* Actions */}

                                        <td className="px-3 py-1">

                                            <div className="flex items-center gap-1.5">

                                                {/* View details button */}

                                                <button
                                                    onClick={() => setSelectedUser(user)}
                                                    title="View user details"
                                                    className="flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-semibold bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                                                >
                                                    <FiEye size={11} />
                                                    View
                                                </button>


                                                {/* Block / unblock button */}

                                                <button
                                                    onClick={() => updateBlockStatus(user)}
                                                    disabled={updatingUser === user._id}
                                                    className={`flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-semibold transition disabled:opacity-50 ${
                                                        user.isBlocked
                                                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                            : "bg-red-100 text-red-700 hover:bg-red-200"
                                                    }`}
                                                >

                                                    {user.isBlocked ? (
                                                        <>
                                                            <FiUnlock size={11} />
                                                            Unblock
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FiLock size={11} />
                                                            Block
                                                        </>
                                                    )}

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>


                {/* Pagination */}

                <div className="border-t border-secondary/10 px-3 py-1.5 flex flex-col sm:flex-row justify-between items-center gap-1 bg-primary/40 shrink-0">

                    <div className="flex items-center gap-2.5 text-[10px]">

                        <span className="text-secondary/65">
                            Rows per page
                        </span>

                        <select
                            value={limit}
                            onChange={(e) => {
                                setLimit(Number(e.target.value));
                                setPage(1);
                            }}
                            className="px-1.5 py-1 rounded-md border border-secondary/20 bg-white outline-none text-[10px]"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>

                        <span className="text-secondary/60">
                            {startIndex}-{endIndex} of {totalUsers}
                        </span>

                    </div>


                    <div className="flex items-center gap-1.5">

                        <button
                            onClick={() => setPage(prev => Math.max(1, prev - 1))}
                            disabled={page <= 1 || loading}
                            className="w-7 h-7 flex items-center justify-center rounded-md border border-secondary/20 bg-white hover:bg-accent hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-secondary"
                        >
                            <FiChevronLeft size={13} />
                        </button>


                        <span className="text-[10px] font-semibold px-1.5">
                            Page {page} of {totalPages}
                        </span>


                        <button
                            onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={page >= totalPages || loading}
                            className="w-7 h-7 flex items-center justify-center rounded-md border border-secondary/20 bg-white hover:bg-accent hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-secondary"
                        >
                            <FiChevronRight size={13} />
                        </button>

                    </div>

                </div>

            </div>


            {/* View User Details Modal */}

            {selectedUser && (

                <div
                    className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 md:p-5"
                    onClick={() => setSelectedUser(null)}
                >

                    <div
                        className="bg-white w-full max-w-xl rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Modal header */}

                        <div className="bg-secondary text-primary px-4 py-3 flex items-center justify-between shrink-0">

                            <div>
                                <h2 className="font-bold text-sm md:text-base">
                                    User Details
                                </h2>

                                <p className="text-[10px] text-primary/60 mt-0.5">
                                    Complete account information
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedUser(null)}
                                className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-white/15 transition"
                            >
                                <FiX size={17} />
                            </button>

                        </div>


                        {/* Modal content */}

                        <div className="overflow-y-auto p-4 space-y-4">

                            {/* Profile section */}

                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 rounded-lg bg-primary/40 border border-secondary/10">

                                <img
                                    src={
                                        selectedUser.image ||
                                        "/images/default-profile.png"
                                    }
                                    alt="User profile"
                                    onError={(e) => {
                                        e.currentTarget.src =
                                            "/images/default-profile.png";
                                    }}
                                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm"
                                />

                                <div className="text-center sm:text-left flex-1 min-w-0">

                                    <h3 className="font-bold text-lg">
                                        {selectedUser.firstName || ""} {selectedUser.lastName || ""}
                                    </h3>

                                    <p className="text-xs text-secondary/60 break-all">
                                        {selectedUser.email || "No email available"}
                                    </p>

                                    <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-2">

                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                            selectedUser.role === "admin"
                                                ? "bg-purple-100 text-purple-700"
                                                : "bg-blue-100 text-blue-700"
                                        }`}>
                                            {selectedUser.role || "Customer"}
                                        </span>

                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                            selectedUser.isBlocked
                                                ? "bg-red-100 text-red-700"
                                                : "bg-green-100 text-green-700"
                                        }`}>
                                            {selectedUser.isBlocked ? "Blocked" : "Active"}
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* Account information */}

                            <div>

                                <h3 className="text-xs font-bold uppercase tracking-wider text-secondary/60 mb-2">
                                    Account Information
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

                                    <div className="p-3 rounded-lg border border-secondary/10">
                                        <div className="flex items-center gap-2 text-secondary/50 mb-1">
                                            <FiHash size={13} />
                                            <span className="text-[10px]">User ID</span>
                                        </div>

                                        <p className="text-xs font-semibold break-all">
                                            {selectedUser._id || "Not available"}
                                        </p>
                                    </div>


                                    <div className="p-3 rounded-lg border border-secondary/10">
                                        <div className="flex items-center gap-2 text-secondary/50 mb-1">
                                            <FiUser size={13} />
                                            <span className="text-[10px]">Username</span>
                                        </div>

                                        <p className="text-xs font-semibold break-all">
                                            {selectedUser.username || "Not available"}
                                        </p>
                                    </div>


                                    <div className="p-3 rounded-lg border border-secondary/10">
                                        <div className="flex items-center gap-2 text-secondary/50 mb-1">
                                            <FiMail size={13} />
                                            <span className="text-[10px]">Email address</span>
                                        </div>

                                        <p className="text-xs font-semibold break-all">
                                            {selectedUser.email || "Not available"}
                                        </p>
                                    </div>


                                    <div className="p-3 rounded-lg border border-secondary/10">
                                        <div className="flex items-center gap-2 text-secondary/50 mb-1">
                                            <FiPhone size={13} />
                                            <span className="text-[10px]">Phone number</span>
                                        </div>

                                        <p className="text-xs font-semibold">
                                            {selectedUser.phone ||
                                                selectedUser.phoneNumber ||
                                                "Not available"}
                                        </p>
                                    </div>


                                    <div className="p-3 rounded-lg border border-secondary/10 sm:col-span-2">
                                        <div className="flex items-center gap-2 text-secondary/50 mb-1">
                                            <FiMapPin size={13} />
                                            <span className="text-[10px]">Address</span>
                                        </div>

                                        <p className="text-xs font-semibold">
                                            {selectedUser.address ||
                                                selectedUser.streetAddress ||
                                                "Not available"}
                                        </p>
                                    </div>

                                </div>

                            </div>


                            {/* Account status */}

                            <div>

                                <h3 className="text-xs font-bold uppercase tracking-wider text-secondary/60 mb-2">
                                    Account Status
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

                                    <div className="p-3 rounded-lg border border-secondary/10 flex items-center gap-2">

                                        {selectedUser.isEmailVerified ? (
                                            <FiCheckCircle className="text-green-600 text-lg shrink-0" />
                                        ) : (
                                            <FiAlertCircle className="text-orange-500 text-lg shrink-0" />
                                        )}

                                        <div>
                                            <p className="text-[10px] text-secondary/50">
                                                Email verification
                                            </p>

                                            <p className={`text-xs font-bold ${
                                                selectedUser.isEmailVerified
                                                    ? "text-green-700"
                                                    : "text-orange-600"
                                            }`}>
                                                {selectedUser.isEmailVerified
                                                    ? "Verified"
                                                    : "Not verified"}
                                            </p>
                                        </div>

                                    </div>


                                    <div className="p-3 rounded-lg border border-secondary/10 flex items-center gap-2">

                                        {selectedUser.role === "admin" ? (
                                            <FiShield className="text-purple-600 text-lg shrink-0" />
                                        ) : (
                                            <FiUser className="text-blue-600 text-lg shrink-0" />
                                        )}

                                        <div>
                                            <p className="text-[10px] text-secondary/50">
                                                Account role
                                            </p>

                                            <p className="text-xs font-bold capitalize">
                                                {selectedUser.role || "Customer"}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* Registration information */}

                            <div>

                                <h3 className="text-xs font-bold uppercase tracking-wider text-secondary/60 mb-2">
                                    Registration Information
                                </h3>

                                <div className="p-3 rounded-lg border border-secondary/10 flex items-center gap-2">

                                    <FiCalendar className="text-accent text-lg shrink-0" />

                                    <div>
                                        <p className="text-[10px] text-secondary/50">
                                            Account created
                                        </p>

                                        <p className="text-xs font-semibold">
                                            {formatDate(selectedUser.createdAt)}
                                        </p>
                                    </div>

                                </div>

                            </div>


                            {/* Modal actions */}

                            <div className="pt-2 border-t border-secondary/10 flex flex-col sm:flex-row gap-2">

                                <button
                                    onClick={() => changeUserRole(
                                        selectedUser,
                                        selectedUser.role === "admin"
                                            ? "customer"
                                            : "admin"
                                    )}
                                    disabled={updatingUser === selectedUser._id}
                                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs font-semibold transition disabled:opacity-50"
                                >
                                    <FiShield size={14} />

                                    {selectedUser.role === "admin"
                                        ? "Change to Customer"
                                        : "Make Admin"}
                                </button>


                                <button
                                    onClick={() => updateBlockStatus(selectedUser)}
                                    disabled={updatingUser === selectedUser._id}
                                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition disabled:opacity-50 ${
                                        selectedUser.isBlocked
                                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                                            : "bg-red-100 text-red-700 hover:bg-red-200"
                                    }`}
                                >

                                    {selectedUser.isBlocked ? (
                                        <>
                                            <FiUnlock size={14} />
                                            Unblock User
                                        </>
                                    ) : (
                                        <>
                                            <FiLock size={14} />
                                            Block User
                                        </>
                                    )}

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}
