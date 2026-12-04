"use client";

import { useState } from "react";
import { useForm, UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut, useSession } from "next-auth/react";
import {
  FaEye,
  FaEyeSlash,
  FaFloppyDisk,
  FaLock,
  FaUser,
} from "react-icons/fa6";

import {
  passwordSchema,
  passwordSchemaType,
  profileSchema,
  profileSchemaType,
} from "@/schemas/settings.schema";
import { changePassword } from "@/actions/settings.action";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all";

const labelClass = "block text-sm font-medium text-gray-700 mb-2";

function PasswordField({
  id,
  label,
  placeholder,
  registration,
  error,
  hint,
}: {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: string;
}) {
  const [visible, setVisible] = useState(false);

  let inputType = "password";
  if (visible) {
    inputType = "text";
  }

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          {...registration}
          id={id}
          type={inputType}
          placeholder={placeholder}
          className={`${inputClass} pr-12`}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label="Show or hide password"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {visible && <FaEyeSlash />}
          {!visible && <FaEye />}
        </button>
      </div>
      {hint && !error && <p className="text-xs text-gray-500 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export default function SettingsPage() {
  const { data: session } = useSession();
  const userId = (session as unknown as { id?: string } | null)?.id;

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  
  const {
    register: registerProfile,
    handleSubmit: handleProfile,
    formState: { errors: profileErrors, isSubmitting: profileSaving },
  } = useForm<profileSchemaType>({
    values: {
      name: session?.user?.name ?? "",
      email: session?.user?.email ?? "",
      phone: "",
    },
    resolver: zodResolver(profileSchema),
  });

 
  const {
    register: registerPassword,
    handleSubmit: handlePassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: passwordSaving },
  } = useForm<passwordSchemaType>({
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
    resolver: zodResolver(passwordSchema),
  });

  async function submitProfile(values: profileSchemaType) {
    console.log(values);
  }

  async function submitPassword(values: passwordSchemaType) {
    setPasswordError("");
    setPasswordSuccess("");

    const res = await changePassword(values);

    if (res.status !== "success") {
      setPasswordError(res.message);
      return;
    }

    resetPassword();
    setPasswordSuccess("Password changed. Signing you out...");
    setTimeout(() => {
      signOut({ callbackUrl: "/login" });
    }, 1500);
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
        <p className="text-gray-500 text-sm mt-1">
          Update your profile information and change your password
        </p>
      </div>

      {/* Profile information */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center">
              <FaUser className="text-2xl text-primary-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Profile Information</h3>
              <p className="text-sm text-gray-500">
                Update your personal details
              </p>
            </div>
          </div>

          <form
            onSubmit={handleProfile(submitProfile)}
            className="space-y-5"
          >
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>
              <input
                {...registerProfile("name")}
                id="name"
                type="text"
                placeholder="Enter your name"
                className={inputClass}
              />
              {profileErrors.name && (
                <p className="text-xs text-red-500 mt-1">
                  {profileErrors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>
              <input
                {...registerProfile("email")}
                id="email"
                type="email"
                placeholder="Enter your email"
                className={inputClass}
              />
              {profileErrors.email && (
                <p className="text-xs text-red-500 mt-1">
                  {profileErrors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number
              </label>
              <input
                {...registerProfile("phone")}
                id="phone"
                type="tel"
                placeholder="01xxxxxxxxx"
                className={inputClass}
              />
              {profileErrors.phone && (
                <p className="text-xs text-red-500 mt-1">
                  {profileErrors.phone.message}
                </p>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={profileSaving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 shadow-lg shadow-primary-600/25"
              >
                <FaFloppyDisk />
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="p-6 sm:p-8 bg-gray-50">
          <h3 className="font-bold text-gray-900 mb-4">Account Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">User ID</span>
              <span className="font-mono text-gray-700">{userId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Role</span>
              <span className="px-3 py-1 rounded-lg bg-primary-100 text-primary-700 font-medium capitalize">
                user
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
              <FaLock className="text-2xl text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Change Password</h3>
              <p className="text-sm text-gray-500">
                Update your account password
              </p>
            </div>
          </div>

          <form
            onSubmit={handlePassword(submitPassword)}
            className="space-y-5"
          >
            <PasswordField
              id="currentPassword"
              label="Current Password"
              placeholder="Enter your current password"
              registration={registerPassword("currentPassword")}
              error={passwordErrors.currentPassword?.message}
            />
            <PasswordField
              id="password"
              label="New Password"
              placeholder="Enter your new password"
              registration={registerPassword("password")}
              error={passwordErrors.password?.message}
              hint="Must be at least 6 characters"
            />
            <PasswordField
              id="rePassword"
              label="Confirm New Password"
              placeholder="Confirm your new password"
              registration={registerPassword("rePassword")}
              error={passwordErrors.rePassword?.message}
            />

            {passwordError && (
              <p className="text-sm text-red-500">{passwordError}</p>
            )}
            {passwordSuccess && (
              <p className="text-sm text-green-600">{passwordSuccess}</p>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={passwordSaving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50 shadow-lg shadow-amber-600/25"
              >
                <FaLock />
                {passwordSaving && "Changing..."}
                {!passwordSaving && "Change Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}