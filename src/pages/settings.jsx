
import axios from "axios";
import { useEffect, useState } from "react";
import {
    FiUser,
    FiLock,
    FiShield,
    FiCamera,
    FiUpload,
    FiEye,
    FiEyeOff,
    FiCheckCircle,
    FiAlertCircle,
    FiSave,
    FiRefreshCw,
    FiX,
    FiKey,
    FiMail,
    FiSettings
} from "react-icons/fi";
import uploadFile from "../utils/mediaUpload";
import toast from "react-hot-toast";

export default function SettingsPage() {

    const API_URL = import.meta.env.VITE_API_URL;

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [existingImageUrl, setExistingImageUrl] = useState("");
    const [file, setFile] = useState(null);
    const [previewImage, setPreviewImage] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(true);

    const [activeSection, setActiveSection] = useState("profile");

    // Load user details
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "/login";
            return;
        }

        axios.get(API_URL + "/users/profile", {
            headers: {
                Authorization: "Bearer " + token
            }
        })
        .then((response) => {

            setFirstName(response.data.firstName || "");
            setLastName(response.data.lastName || "");
            setEmail(response.data.email || "");
            setExistingImageUrl(response.data.image || "");

        })
        .catch((error) => {

            console.log(error);
            toast.error(
                error.response?.data?.message || "Unable to load account details"
            );

        })
        .finally(() => {
            setProfileLoading(false);
        });

    }, []);

    // Image preview
    useEffect(() => {

        if (!file) {
            setPreviewImage("");
            return;
        }

        const imageURL = URL.createObjectURL(file);
        setPreviewImage(imageURL);

        return () => {
            URL.revokeObjectURL(imageURL);
        };

    }, [file]);

    // Password strength
    const passwordStrength = (() => {

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        return score;

    })();

    const strengthLabel = [
        "Enter a password",
        "Very weak",
        "Weak",
        "Fair",
        "Good",
        "Strong"
    ][passwordStrength];

    // Update profile
    async function updateProfile(e) {

        e.preventDefault();

        if (!firstName.trim() || !lastName.trim()) {
            toast.error("Please enter your first and last name");
            return;
        }

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            let imageURL = existingImageUrl;

            if (file) {
                imageURL = await uploadFile(file);
            }

            const updatedInfo = {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                image: imageURL
            };

            const response = await axios.put(
                API_URL + "/users",
                updatedInfo,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
            }

            setExistingImageUrl(imageURL);
            setFile(null);

            toast.success("Profile updated successfully");
            window.location.reload();

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message || "Profile update failed"
            );

        } finally {
            setLoading(false);
        }

    }

    // Change password
    async function changePassword(e) {

        e.preventDefault();

        if (!currentPassword || !password || !confirmPassword) {
            toast.error("Please complete all password fields");
            return;
        }

        if (password.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (currentPassword === password) {
            toast.error("Choose a different new password");
            return;
        }

        try {

            setPasswordLoading(true);

            const token = localStorage.getItem("token");

            await axios.post(
                API_URL + "/users/update_password",
                {
                    currentPassword: currentPassword,
                    newPassword: password
                },
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            toast.success("Password changed successfully");

            setCurrentPassword("");
            setPassword("");
            setConfirmPassword("");

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message || "Password update failed"
            );

        } finally {
            setPasswordLoading(false);
        }

    }

    // Remove selected image
    function removeImage() {

        setFile(null);
        setExistingImageUrl("");

    }

    const profileImage =
        previewImage ||
        existingImageUrl ||
        "/images/default-profile.png";

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    return (

        <div className="min-h-screen bg-[#F1F7FA] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Page heading */}
                <div className="mb-8">

                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-sky-600">
                        <FiSettings />
                        Account management
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
                        Account Settings
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Manage your personal information, update your profile,
                        and protect your i-Computers account.
                    </p>

                </div>

                {profileLoading ? (

                    <div className="flex min-h-[350px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
                        <div className="flex flex-col items-center gap-3">
                            <FiRefreshCw className="animate-spin text-3xl text-sky-600" />
                            <p className="text-sm font-medium text-slate-500">
                                Loading account settings...
                            </p>
                        </div>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[280px_1fr]">

                        {/* Left sidebar */}
                        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                            <div className="flex flex-col items-center border-b border-slate-100 pb-6 text-center">

                                <div className="relative">

                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        onError={(e) => {
                                            e.currentTarget.src = "/images/default-profile.png";
                                        }}
                                        className="h-24 w-24 rounded-full border-4 border-sky-100 object-cover"
                                    />

                                    <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sky-500 text-white">
                                        <FiCamera size={14} />
                                    </div>

                                </div>

                                <h2 className="mt-4 text-lg font-bold text-slate-800">
                                    {firstName} {lastName}
                                </h2>

                                <p className="mt-1 break-all text-xs text-slate-500">
                                    {email}
                                </p>

                                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                    <FiCheckCircle />
                                    Account settings
                                </span>

                            </div>

                            {/* Navigation */}
                            <nav className="mt-5 space-y-2">

                                <button
                                    type="button"
                                    onClick={() => setActiveSection("profile")}
                                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                                        activeSection === "profile"
                                            ? "bg-sky-100 text-sky-700"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <FiUser size={18} />
                                    Personal Information
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setActiveSection("security")}
                                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                                        activeSection === "security"
                                            ? "bg-sky-100 text-sky-700"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <FiLock size={18} />
                                    Password & Security
                                </button>

                            </nav>

                            {/* Security information */}
                            <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50 p-4">

                                <div className="flex items-center gap-2 text-sm font-bold text-sky-800">
                                    <FiShield />
                                    Account protection
                                </div>

                                <p className="mt-2 text-xs leading-5 text-sky-700">
                                    Keep your account information up to date
                                    and use a strong, unique password.
                                </p>

                            </div>

                        </aside>

                        {/* Main content */}
                        <main className="min-w-0 space-y-6">

                            {activeSection === "profile" && (

                                <>

                                    {/* Profile information */}
                                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                                        <div className="border-b border-slate-100 px-6 py-5 sm:px-8">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                                                    <FiUser size={20} />
                                                </div>

                                                <div>
                                                    <h2 className="text-lg font-bold text-slate-800">
                                                        Personal Information
                                                    </h2>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Update your personal details and profile picture.
                                                    </p>
                                                </div>

                                            </div>

                                        </div>

                                        <form onSubmit={updateProfile}>

                                            <div className="space-y-7 p-6 sm:p-8">

                                                {/* Profile image */}
                                                <div>

                                                    <h3 className="mb-4 text-sm font-bold text-slate-800">
                                                        Profile Picture
                                                    </h3>

                                                    <div className="flex flex-col gap-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 sm:flex-row sm:items-center">

                                                        <img
                                                            src={profileImage}
                                                            alt="Profile preview"
                                                            onError={(e) => {
                                                                e.currentTarget.src = "/images/default-profile.png";
                                                            }}
                                                            className="h-24 w-24 rounded-2xl border border-slate-200 object-cover"
                                                        />

                                                        <div className="flex-1">

                                                            <p className="text-sm font-semibold text-slate-800">
                                                                Upload a new profile picture
                                                            </p>

                                                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                                                Choose an image from your device to personalize your account.
                                                            </p>

                                                            <div className="mt-4 flex flex-wrap gap-3">

                                                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700">
                                                                    <FiUpload size={15} />
                                                                    Choose Image

                                                                    <input
                                                                        type="file"
                                                                        accept="image/png,image/jpeg,image/webp"
                                                                        className="hidden"
                                                                        onChange={(e) => {
                                                                            const selectedFile = e.target.files?.[0];

                                                                            if (!selectedFile) return;

                                                                            if (selectedFile.size > 5 * 1024 * 1024) {
                                                                                toast.error("Image must be smaller than 5 MB");
                                                                                e.target.value = "";
                                                                                return;
                                                                            }

                                                                            setFile(selectedFile);
                                                                        }}
                                                                    />
                                                                </label>

                                                                {(file || existingImageUrl) && (

                                                                    <button
                                                                        type="button"
                                                                        onClick={removeImage}
                                                                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                                                                    >
                                                                        <FiX size={15} />
                                                                        Remove Image
                                                                    </button>

                                                                )}

                                                            </div>

                                                            {file && (
                                                                <p className="mt-3 break-all text-xs text-sky-700">
                                                                    Selected: {file.name}
                                                                </p>
                                                            )}

                                                        </div>

                                                    </div>

                                                </div>

                                                {/* Divider */}
                                                <div className="border-t border-slate-100"></div>

                                                {/* Name fields */}
                                                <div>

                                                    <h3 className="mb-4 text-sm font-bold text-slate-800">
                                                        Basic Details
                                                    </h3>

                                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                                        <div>
                                                            <label className={labelClass}>
                                                                First Name
                                                            </label>

                                                            <input
                                                                type="text"
                                                                value={firstName}
                                                                onChange={(e) => setFirstName(e.target.value)}
                                                                placeholder="Enter first name"
                                                                required
                                                                maxLength={50}
                                                                className={inputClass}
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className={labelClass}>
                                                                Last Name
                                                            </label>

                                                            <input
                                                                type="text"
                                                                value={lastName}
                                                                onChange={(e) => setLastName(e.target.value)}
                                                                placeholder="Enter last name"
                                                                required
                                                                maxLength={50}
                                                                className={inputClass}
                                                            />
                                                        </div>

                                                    </div>

                                                </div>

                                                {/* Email */}
                                                <div className="border-t border-slate-100 pt-6">

                                                    <label className={labelClass}>
                                                        Email Address
                                                    </label>

                                                    <div className="relative">

                                                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                                        <input
                                                            type="email"
                                                            value={email}
                                                            readOnly
                                                            className={`${inputClass} cursor-not-allowed pl-11 text-slate-500`}
                                                        />

                                                    </div>

                                                    <p className="mt-2 text-xs text-slate-400">
                                                        Your email address is currently read-only.
                                                    </p>

                                                </div>

                                            </div>

                                            {/* Footer */}
                                            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">

                                                <p className="text-xs text-slate-500">
                                                    Make sure your details are correct before saving.
                                                </p>

                                                <button
                                                    type="submit"
                                                    disabled={loading}
                                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {loading ? (
                                                        <>
                                                            <FiRefreshCw className="animate-spin" />
                                                            Saving Changes...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FiSave />
                                                            Save Changes
                                                        </>
                                                    )}
                                                </button>

                                            </div>

                                        </form>

                                    </section>

                                </>

                            )}

                            {activeSection === "security" && (

                                <>

                                    {/* Password section */}
                                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                                        <div className="border-b border-slate-100 px-6 py-5 sm:px-8">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                                                    <FiLock size={20} />
                                                </div>

                                                <div>
                                                    <h2 className="text-lg font-bold text-slate-800">
                                                        Password & Security
                                                    </h2>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Update your password to keep your account secure.
                                                    </p>
                                                </div>

                                            </div>

                                        </div>

                                        <form onSubmit={changePassword}>

                                            <div className="space-y-6 p-6 sm:p-8">

                                                {/* Current password */}
                                                <div>

                                                    <label className={labelClass}>
                                                        Current Password
                                                    </label>

                                                    <div className="relative">

                                                        <input
                                                            type={showCurrentPassword ? "text" : "password"}
                                                            value={currentPassword}
                                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                                            placeholder="Enter your current password"
                                                            required
                                                            autoComplete="current-password"
                                                            className={`${inputClass} pr-12`}
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                                            aria-label={showCurrentPassword ? "Hide current password" : "Show current password"}
                                                        >
                                                            {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                                                        </button>

                                                    </div>

                                                </div>

                                                <div className="border-t border-slate-100"></div>

                                                {/* New password */}
                                                <div>

                                                    <label className={labelClass}>
                                                        New Password
                                                    </label>

                                                    <div className="relative">

                                                        <input
                                                            type={showPassword ? "text" : "password"}
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                            placeholder="Create a new password"
                                                            required
                                                            minLength={8}
                                                            autoComplete="new-password"
                                                            className={`${inputClass} pr-12`}
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                                            aria-label={showPassword ? "Hide new password" : "Show new password"}
                                                        >
                                                            {showPassword ? <FiEyeOff /> : <FiEye />}
                                                        </button>

                                                    </div>

                                                    {/* Password strength */}
                                                    {password && (

                                                        <div className="mt-4">

                                                            <div className="mb-2 flex items-center justify-between">

                                                                <span className="text-xs font-semibold text-slate-600">
                                                                    Password strength
                                                                </span>

                                                                <span className="text-xs font-bold text-slate-700">
                                                                    {strengthLabel}
                                                                </span>

                                                            </div>

                                                            <div className="flex gap-1.5">

                                                                {[1, 2, 3, 4, 5].map((level) => (

                                                                    <div
                                                                        key={level}
                                                                        className={`h-1.5 flex-1 rounded-full ${
                                                                            passwordStrength >= level
                                                                                ? passwordStrength <= 2
                                                                                    ? "bg-red-500"
                                                                                    : passwordStrength <= 3
                                                                                        ? "bg-amber-500"
                                                                                        : "bg-emerald-500"
                                                                                : "bg-slate-200"
                                                                        }`}
                                                                    ></div>

                                                                ))}

                                                            </div>

                                                            <p className="mt-2 text-xs text-slate-400">
                                                                Use at least 8 characters, including uppercase and lowercase letters, numbers, and symbols.
                                                            </p>

                                                        </div>

                                                    )}

                                                </div>

                                                {/* Confirm password */}
                                                <div>

                                                    <label className={labelClass}>
                                                        Confirm New Password
                                                    </label>

                                                    <div className="relative">

                                                        <input
                                                            type={showConfirmPassword ? "text" : "password"}
                                                            value={confirmPassword}
                                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                                            placeholder="Enter your new password again"
                                                            required
                                                            autoComplete="new-password"
                                                            className={`${inputClass} pr-12`}
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                                            aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"}
                                                        >
                                                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                                                        </button>

                                                    </div>

                                                    {confirmPassword && (
                                                        <p className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
                                                            password === confirmPassword
                                                                ? "text-emerald-600"
                                                                : "text-red-500"
                                                        }`}>
                                                            {password === confirmPassword
                                                                ? <FiCheckCircle />
                                                                : <FiAlertCircle />
                                                            }

                                                            {password === confirmPassword
                                                                ? "Passwords match"
                                                                : "Passwords do not match"
                                                            }
                                                        </p>
                                                    )}

                                                </div>

                                                {/* Security tips */}
                                                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">

                                                    <div className="flex items-center gap-2 text-sm font-bold text-indigo-800">
                                                        <FiShield />
                                                        Password security tips
                                                    </div>

                                                    <ul className="mt-3 space-y-2 text-xs leading-5 text-indigo-700">

                                                        <li className="flex gap-2">
                                                            <FiCheckCircle className="mt-0.5 shrink-0" />
                                                            Use a unique password that you do not use elsewhere.
                                                        </li>

                                                        <li className="flex gap-2">
                                                            <FiCheckCircle className="mt-0.5 shrink-0" />
                                                            Avoid using easily guessed personal information.
                                                        </li>

                                                        <li className="flex gap-2">
                                                            <FiCheckCircle className="mt-0.5 shrink-0" />
                                                            Never share your password with anyone.
                                                        </li>

                                                    </ul>

                                                </div>

                                            </div>

                                            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">

                                                <p className="text-xs text-slate-500">
                                                    Your current password is required to make this change.
                                                </p>

                                                <button
                                                    type="submit"
                                                    disabled={passwordLoading}
                                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {passwordLoading ? (
                                                        <>
                                                            <FiRefreshCw className="animate-spin" />
                                                            Updating Password...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FiKey />
                                                            Update Password
                                                        </>
                                                    )}
                                                </button>

                                            </div>

                                        </form>

                                    </section>

                                </>

                            )}

                        </main>

                    </div>

                )}

            </div>

        </div>

    );

}
