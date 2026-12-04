"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaStar,
  FaTruckFast,
  FaShieldHalved,
  FaGoogle,
  FaFacebook,
  FaSpinner,
} from "react-icons/fa6";
import reviewAuthor from "@/../public/review-author.png";

import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterFormData, registerSchema } from "@/schemas/register.scehma";
import { useForm } from "react-hook-form";
import { showError, showSuccess } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { registerUser } from "@/actions/auth.action";



const perks = [
  {
    icon: FaStar,
    title: "Premium Quality",
    text: "Premium quality products sourced from trusted suppliers.",
  },
  {
    icon: FaTruckFast,
    title: "Fast Delivery",
    text: "Same-day delivery available in most areas",
  },
  {
    icon: FaShieldHalved,
    title: "Secure Shopping",
    text: "Your data and payments are completely secure",
  },
];

function getStrength(password: string) {
  const score = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const levels = [
    { label: "Weak", bar: "bg-red-500" },
    { label: "Weak", bar: "bg-red-500" },
    { label: "Fair", bar: "bg-orange-500" },
    { label: "Good", bar: "bg-yellow-500" },
    { label: "Strong", bar: "bg-primary-600" },
  ];

  return { score, ...levels[score] };
}

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  const strength = getStrength(watch("password") ?? "");

  const router = useRouter();

  async function onSubmit(values: RegisterFormData) {
    try {
      await registerUser(values);
      showSuccess("Account created", "Redirecting you to sign in...");
      router.push("/login");
    } catch (err) {
      showError(
        "Registration failed",
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }

  return (
    <main className="py-10">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
        {/* Left: marketing */}
        <section>
          <h1 className="text-4xl font-bold">
            Welcome to <span className="text-primary-600">FreshCart</span>
          </h1>
          <p className="text-xl mt-2 mb-4">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <ul className="*:flex *:items-start *:gap-4 space-y-6 my-8">
            {perks.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <div className="size-12 text-lg bg-primary-200 text-primary-600 rounded-full flex justify-center items-center">
                  <Icon aria-hidden />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{title}</h2>
                  <p className="text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="bg-white shadow-sm p-4 rounded-md">
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={reviewAuthor}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full"
              />
              <div>
                <h3>Sarah Johnson</h3>
                <div className="flex text-yellow-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} aria-hidden />
                  ))}
                </div>
              </div>
            </div>
            <blockquote>
              <p className="italic text-gray-600">
                &ldquo;FreshCart has transformed my shopping experience. The
                quality of the products is outstanding, and the delivery is
                always on time. Highly recommend!&rdquo;
              </p>
            </blockquote>
          </div>
        </section>

        {/* Right: form card */}
        <section className="bg-white rounded-2xl shadow-lg px-6 py-10">
          <h2 className="text-center text-3xl font-semibold mb-2">
            Create Your Account
          </h2>
          <p className="text-center">Start your fresh journey with us today</p>

          <div className="flex gap-2 *:grow my-10">
            <button
              type="button"
              aria-label="Sign up with Google"
              className="btn bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center"
            >
              <FaGoogle className="me-2 text-red-600" aria-hidden />
              <span>Google</span>
            </button>
            <button
              type="button"
              aria-label="Sign up with Facebook"
              className="btn bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center"
            >
              <FaFacebook className="me-2 text-blue-600" aria-hidden />
              <span>Facebook</span>
            </button>
          </div>

          <div
            aria-hidden
            className="relative w-full h-0.5 bg-gray-300/30 my-4 flex items-center before:content-['or'] before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 before:bg-white before:px-4"
          />

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-7"
          >
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Name*</label>
              <input
                id="name"
                type="text"
                placeholder="Ali"
                autoComplete="name"
                aria-invalid={!!errors.name}
                className="form-control"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email">Email*</label>
              <input
                id="email"
                type="email"
                placeholder="ali@example.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className="form-control"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password">Password*</label>
              <input
                id="password"
                type="password"
                placeholder="create a strong password"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                className="form-control"
                {...register("password")}
              />

              <div className="flex items-center gap-2">
                <div
                  className="grow h-1 bg-gray-200 rounded-md overflow-hidden"
                  role="progressbar"
                  aria-valuenow={strength.score * 25}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Password strength: ${strength.label}`}
                >
                  <div
                    className={`h-full transition-all duration-300 ease-out ${strength.bar}`}
                    style={{ width: `${strength.score * 25}%` }}
                  />
                </div>
                <span className="text-sm font-medium min-w-[50px]">
                  {strength.label}
                </span>
              </div>

              <p className="text-gray-500 text-xs">
                Must be at least 8 characters with upper, lower case and a
                symbol
              </p>

              {errors.password && (
                <p className="text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="rePassword">Confirm Password*</label>
              <input
                id="rePassword"
                type="password"
                placeholder="confirm your password"
                autoComplete="new-password"
                aria-invalid={!!errors.rePassword}
                className="form-control"
                {...register("rePassword")}
              />
              {errors.rePassword && (
                <p className="text-sm text-red-600">
                  {errors.rePassword.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label htmlFor="phone">Phone Number*</label>
              <input
                id="phone"
                type="tel"
                placeholder="01012345678"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                className="form-control"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-sm text-red-600">{errors.phone.message}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="size-4 accent-primary-600"
              />
              <label htmlFor="terms" className="ms-2">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-primary-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-primary-600 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                *
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="btn bg-primary-600 text-white hover:bg-primary-700 w-full flex justify-center items-center gap-2"
            >
              {isSubmitting && (
                <FaSpinner className="animate-spin" aria-hidden />
              )}
              <span>{isSubmitting ? "Creating..." : "Create My Account"}</span>
            </button>
          </form>

          <p className="border-t pt-10 border-gray-300/30 my-4 text-center">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary-600 hover:underline font-medium"
            >
              Sign In
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
