// src/app/(auth)/login/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaTruck,
  FaShieldHalved,
  FaClock,
  FaGoogle,
  FaFacebook,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUsers,
  FaStar,
  FaSpinner,
} from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, loginSchema } from "@/schemas/login.schema";
import { signIn } from "next-auth/react";
import { redirect } from "next/dist/server/api-utils";
import { showError, showSuccess } from "@/lib/toast";
import { useRouter } from "next/navigation";

const features = [
  { icon: FaTruck, text: "Free Delivery" },
  { icon: FaShieldHalved, text: "Secure Payment" },
  { icon: FaClock, text: "24/7 Support" },
];

const trust = [
  { icon: FaLock, text: "SSL Secured" },
  { icon: FaUsers, text: "50K+ Users" },
  { icon: FaStar, text: "4.9 Rating" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const router = useRouter();
  async function onSubmit(values: LoginFormData) {
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (res?.error) {
      showError("Login failed", res.error);
      return;
    }

    showSuccess("Welcome back!", "Redirecting you...");
    router.push("/");
    router.refresh();
  }

  return (
    <div className="container py-16 mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: illustration */}
        <section className="hidden lg:block text-center space-y-6">
          <Image
            src="/Login.png"
            alt="Fresh vegetables and fruits"
            width={800}
            height={384}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>
            <ul className="flex items-center justify-center gap-8 text-sm text-gray-500">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center">
                  <Icon className="text-primary-600 me-2" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: card */}
        <section className="w-full bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <span className="text-3xl font-bold text-primary-600">
              Fresh<span className="text-gray-800">Cart</span>
            </span>
            <h1 className="text-2xl font-bold text-gray-800 mt-4 mb-2">
              Welcome Back!
            </h1>
            <p className="text-gray-600">
              Sign in to continue your fresh shopping experience
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
            >
              <FaGoogle className="text-red-500 text-lg" aria-hidden />
              <span className="font-medium text-gray-700">
                Continue with Google
              </span>
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
            >
              <FaFacebook className="text-blue-600 text-lg" aria-hidden />
              <span className="font-medium text-gray-700">
                Continue with Facebook
              </span>
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">
                OR CONTINUE WITH EMAIL
              </span>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="w-full px-4 py-3 ps-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                />
                <FaEnvelope
                  className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-hidden
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Password
                </label>
                <Link
                  href="/forget-password"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 ps-12 pe-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                />
                <FaLock
                  className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-hidden
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <FaEyeSlash aria-hidden />
                  ) : (
                    <FaEye aria-hidden />
                  )}
                </button>
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password?.message}
                </p>
              )}
            </div>

            <label className="flex items-center">
              <input type="checkbox" className="size-4 accent-primary-600" />
              <span className="ms-3 text-sm text-gray-700">
                Keep me signed in
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="w-full bg-primary-600 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isSubmitting && (
                <FaSpinner className="animate-spin" aria-hidden />
              )}
              <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
            </button>
          </form>

          <p className="text-center mt-8 pt-6 border-t border-gray-100 text-gray-600">
            New to FreshCart?
            <Link
              href="/register"
              className="text-primary-600 hover:text-primary-700 ms-2 font-semibold"
            >
              Create an account
            </Link>
          </p>

          <ul className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-500">
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center">
                <Icon className="me-1" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
