
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function FrogotPassword() {

    const [email, setEmail] = useState("");
    const [otpSend, setOtpSent] = useState(false);

    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [sendingOtp, setSendingOtp] = useState(false);
    const [resettingPassword, setResettingPassword] = useState(false);

    const navigate = useNavigate();


    // Send OTP

    async function sendOtp(e) {

        e.preventDefault();

        if (!email.trim()) {
            toast.error("Please enter your email");
            return;
        }

        try {

            setSendingOtp(true);

            await axios.post(
                import.meta.env.VITE_API_URL + "/users/send-otp",
                {
                    email: email.trim()
                }
            );

            setOtpSent(true);

            toast.success("OTP sent to your email");

        } catch (err) {

            toast.error(
                err?.response?.data?.message ||
                "Failed to send OTP"
            );

        } finally {

            setSendingOtp(false);

        }

    }


    // Reset Password

    async function resetPassword(e) {

        e.preventDefault();

        if (!otp.trim()) {
            toast.error("Please enter OTP");
            return;
        }

        if (!newPassword || !confirmPassword) {
            toast.error("Please fill all password fields");
            return;
        }

        if (newPassword.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {

            setResettingPassword(true);

            await axios.post(
                import.meta.env.VITE_API_URL + "/users/verify-otp",
                {
                    email: email.trim(),
                    otp: otp.trim(),
                    newPassword: newPassword
                }
            );

            toast.success("Password reset successful");

            navigate("/login");

        } catch (err) {

            toast.error(
                err?.response?.data?.message ||
                "Failed to reset password"
            );

        } finally {

            setResettingPassword(false);

        }

    }


    return (

        <div className="flex min-h-screen items-center justify-center bg-primary px-4 py-8">

            <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-2xl sm:p-9">

                {/* Title */}

                <div className="mb-7 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">

                        <span className="text-3xl text-accent">
                            {otpSend ? "🔐" : "✉️"}
                        </span>

                    </div>

                    <h1 className="text-2xl font-extrabold text-slate-800">
                        {otpSend ? "Reset Password" : "Forgot Password?"}
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        {otpSend
                            ? "Enter the OTP and your new password."
                            : "Enter your email to receive a password reset OTP."
                        }
                    </p>

                </div>


                {!otpSend ? (

                    // Email Form

                    <form onSubmit={sendOtp}>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        />

                        <button
                            type="submit"
                            disabled={sendingOtp}
                            className="w-full rounded-lg bg-accent p-3 font-bold text-white transition hover:bg-accent/80 disabled:opacity-50"
                        >
                            {sendingOtp ? "Sending OTP..." : "Send OTP"}
                        </button>

                    </form>

                ) : (

                    // Reset Password Form

                    <form onSubmit={resetPassword}>

                        <div className="mb-5 rounded-lg bg-sky-50 p-3">

                            <p className="text-xs text-slate-500">
                                OTP sent to
                            </p>

                            <p className="break-all font-semibold text-sky-700">
                                {email}
                            </p>

                        </div>


                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Enter OTP
                        </label>

                        <input
                            type="text"
                            placeholder="Enter 5-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength={5}
                            className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        />


                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            New Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                            minLength={8}
                            className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        />


                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={8}
                            className="mb-6 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        />


                        <button
                            type="submit"
                            disabled={resettingPassword}
                            className="w-full rounded-lg bg-accent p-3 font-bold text-white transition hover:bg-accent/80 disabled:opacity-50"
                        >
                            {resettingPassword
                                ? "Resetting..."
                                : "Reset Password"
                            }
                        </button>


                        <button
                            type="button"
                            onClick={() => {
                                setOtpSent(false);
                                setOtp("");
                                setNewPassword("");
                                setConfirmPassword("");
                            }}
                            className="mt-4 w-full text-sm font-semibold text-sky-600 hover:text-sky-800"
                        >
                            Change Email Address
                        </button>

                    </form>

                )}


                <div className="mt-6 border-t border-slate-100 pt-5 text-center">

                    <Link
                        to="/login"
                        className="text-sm font-semibold text-slate-500 transition hover:text-sky-600"
                    >
                        ← Back to Login
                    </Link>

                </div>

            </div>

        </div>

    );

}
