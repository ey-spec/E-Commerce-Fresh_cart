"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaXmark } from "react-icons/fa6";

import type { Address } from "@/api/types/address";
import { addressSchema, addressSchemaType } from "@/schemas/address.schema";

import {  addAddress, removeAddress } from "@/actions/address.action";

const inputClass =
    "w-full px-5 py-3.5 border border-gray-200 rounded-xl focus:outline-none transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-100 placeholder:text-gray-400";

const labelClass = "block text-sm font-medium text-gray-700 mb-2";

export default function AddressForm({
    onDone,
    address,
}: {
    onDone: () => void;
    address?: Address;
}) {
    const [serverError, setServerError] = useState("");
    const onDoneRef = useRef(onDone);
    onDoneRef.current = onDone;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<addressSchemaType>({
        defaultValues: {
            name: address?.name ?? "",
            city: address?.city ?? "",
            details: address?.details ?? "",
            phone: address?.phone ?? "",
        },
        resolver: zodResolver(addressSchema),
    });

    useEffect(() => {
        function handleKey(e: KeyboardEvent) {
            if (e.key === "Escape") {
                onDoneRef.current();
            }
        }
        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, []);

    async function submitData(values: addressSchemaType) {
        setServerError("");

        const res = await addAddress(values);
        if (res.status !== "success") {
            setServerError(res.message);
            return;
        }


        if (address) {
            await removeAddress(address._id);
        }

        reset();
        onDone();
    }

    let title = "Add New Address";
    let submitLabel = "Add Address";
    if (address) {
        title = "Edit Address";
        submitLabel = "Save Changes";
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={onDone}
        >
            <form
                onSubmit={handleSubmit(submitData)}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[640px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-8"
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
                    <button
                        type="button"
                        onClick={onDone}
                        aria-label="Close"
                        className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                        <FaXmark className="text-gray-600" />
                    </button>
                </div>

                <div className="space-y-5">
                    <div>
                        <label htmlFor="name" className={labelClass}>
                            Address Name
                        </label>
                        <input
                            {...register("name")}
                            id="name"
                            className={inputClass}
                            placeholder="e.g. Home, Office"
                        />
                        {errors.name && (
                            <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="details" className={labelClass}>
                            Full Address
                        </label>
                        <textarea
                            {...register("details")}
                            id="details"
                            rows={4}
                            className={`${inputClass} resize-none`}
                            placeholder="Street, building, apartment..."
                        />
                        {errors.details && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.details.message}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="phone" className={labelClass}>
                                Phone Number
                            </label>
                            <input
                                {...register("phone")}
                                id="phone"
                                type="tel"
                                className={inputClass}
                                placeholder="01xxxxxxxxx"
                            />
                            {errors.phone && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.phone.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="city" className={labelClass}>
                                City
                            </label>
                            <input
                                {...register("city")}
                                id="city"
                                className={inputClass}
                                placeholder="Cairo"
                            />
                            {errors.city && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.city.message}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {serverError && (
                    <p className="text-sm text-red-500 mt-4">{serverError}</p>
                )}

                <div className="grid grid-cols-2 gap-4 mt-8">
                    <button
                        type="button"
                        onClick={onDone}
                        className="py-3.5 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="py-3.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isSubmitting && "Saving..."}
                        {!isSubmitting && submitLabel}
                    </button>
                </div>
            </form>
        </div>
    );
}