
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {
    FiEye,
    FiEyeOff,
    FiUser,
    FiMail,
    FiLock,
    FiUserPlus
} from "react-icons/fi";

export default function RegisterPage() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Signup function
    async function signup(e) {

        e.preventDefault();

        // Prevent empty fields
        if (
            !firstName.trim() ||
            !lastName.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {
            toast.error("Please fill all fields");
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            toast.error("Please enter a valid email address");
            return;
        }

        // Validate password length
        if (password.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        // Confirm password
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {

            setIsLoading(true);

            // Send registration request to backend
            const response = await axios.post(
                import.meta.env.VITE_API_URL + "/users/register",
                {
                    firstName: firstName.trim(),
                    lastName: lastName.trim(),
                    email: email.trim().toLowerCase(),
                    password: password
                }
            );

            console.log("Registration response:", response.data);

            toast.success("Registration successful!");

            // If backend returns a token, save it and log in automatically.
            if (response.data.token) {

                localStorage.setItem("token", response.data.token);

                if (response.data.role === "admin") {
                    navigate("/admin/");
                } else {
                    navigate("/");
                }

            } else {

                // If backend requires a separate login, go to login page.
                navigate("/login");

            }

        } catch (err) {

            console.log("Registration error:", err);

            toast.error(
                err?.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {

            setIsLoading(false);

        }
    }

    return (

        <div className="w-full min-h-screen bg-[url('/R.jpg')] bg-cover bg-no-repeat bg-center flex flex-col md:flex-row">

            {/* LEFT SIDE - LOGO / BRAND */}
            <div className="w-full md:w-[50%] min-h-[250px] md:min-h-screen flex justify-center items-center flex-col p-5">

                <img
                    src="/logo.png"
                    alt="Company Logo"
                    className="w-[250px] sm:w-[350px] md:w-[500px] lg:w-[650px] object-contain"
                />

                <h1 className="text-4xl md:text-5xl font-bold mt-5 text-accent text-center">
                    Welcome to i-Computers
                </h1>

                <p className="text-white text-center mt-3 text-lg">
                    Create your account and explore our products.
                </p>

            </div>


            {/* RIGHT SIDE - REGISTER FORM */}
            <div className="w-full md:w-[50%] min-h-screen flex justify-center items-center p-5">

                <form
                    onSubmit={signup}
                    className="w-full max-w-[450px] min-h-[600px] backdrop-blur-md bg-white/10 border border-white/30 shadow-2xl rounded-3xl flex flex-col justify-center p-6 sm:p-8"
                >

                    {/* FORM TITLE */}
                    <div className="text-center mb-5">

                        <div className="w-16 h-16 mx-auto rounded-full bg-accent flex justify-center items-center mb-3">

                            <FiUserPlus className="text-white text-3xl" />

                        </div>

                        <h2 className="text-3xl font-bold text-white">
                            Create Account
                        </h2>

                        <p className="text-white/80 mt-2">
                            Register to get started
                        </p>

                    </div>


                    {/* FIRST NAME AND LAST NAME */}
                    <div className="flex flex-col sm:flex-row gap-3">

                        <div className="w-full">

                            <label className="text-white text-sm font-semibold">
                                First Name
                            </label>

                            <div className="relative mt-2">

                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />

                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    placeholder="First name"
                                    autoComplete="given-name"
                                    maxLength={50}
                                    className="w-full h-[48px] pl-10 pr-3 rounded-lg border border-secondary outline-none bg-white/90 text-secondary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                                />

                            </div>

                        </div>


                        <div className="w-full">

                            <label className="text-white text-sm font-semibold">
                                Last Name
                            </label>

                            <div className="relative mt-2">

                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />

                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    placeholder="Last name"
                                    autoComplete="family-name"
                                    maxLength={50}
                                    className="w-full h-[48px] pl-10 pr-3 rounded-lg border border-secondary outline-none bg-white/90 text-secondary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                                />

                            </div>

                        </div>

                    </div>


                    {/* EMAIL */}
                    <div className="mt-4">

                        <label className="text-white text-sm font-semibold">
                            Email Address
                        </label>

                        <div className="relative mt-2">

                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="email"
                                className="w-full h-[48px] pl-10 pr-3 rounded-lg border border-secondary outline-none bg-white/90 text-secondary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                            />

                        </div>

                    </div>


                    {/* PASSWORD */}
                    <div className="mt-4">

                        <label className="text-white text-sm font-semibold">
                            Password
                        </label>

                        <div className="relative mt-2">

                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                autoComplete="new-password"
                                className="w-full h-[48px] pl-10 pr-12 rounded-lg border border-secondary outline-none bg-white/90 text-secondary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >

                                {showPassword ? <FiEyeOff /> : <FiEye />}

                            </button>

                        </div>

                        <p className="text-white/70 text-xs mt-1">
                            Use at least 8 characters.
                        </p>

                    </div>


                    {/* CONFIRM PASSWORD */}
                    <div className="mt-4">

                        <label className="text-white text-sm font-semibold">
                            Confirm Password
                        </label>

                        <div className="relative mt-2">

                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                                className="w-full h-[48px] pl-10 pr-12 rounded-lg border border-secondary outline-none bg-white/90 text-secondary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            >

                                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}

                            </button>

                        </div>

                    </div>


                    {/* SIGNUP BUTTON */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mt-6 w-full h-[50px] rounded-lg bg-accent text-white font-bold hover:bg-blue-500 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >

                        {isLoading ? "Creating Account..." : "Create Account"}

                    </button>


                    {/* LOGIN LINK */}
                    <p className="text-white font-semibold text-center mt-6">

                        Already have an account?

                        <Link
                            to="/login"
                            className="text-accent hover:text-blue-300 ml-2"
                        >
                            Login
                        </Link>

                    </p>


                    {/* FOOTER */}
                    <p className="text-white/60 text-xs text-center mt-5">
                        By creating an account, you agree to our terms and privacy policy.
                    </p>

                </form>

            </div>

        </div>

    );

}
