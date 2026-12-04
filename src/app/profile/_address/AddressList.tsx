"use client";

import { useState } from "react";
import {
  FaCity,
  FaLocationDot,
  FaPen,
  FaPhone,
  FaPlus,
  FaTrash,
} from "react-icons/fa6";

import type { Address } from "@/api/types/address";
import AddressForm from "./AddressForm";
import { removeAddress } from "@/actions/address.action";

export default function AddressList({ addresses }: { addresses: Address[] }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    await removeAddress(id);
    setDeletingId(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage your saved delivery addresses
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25"
        >
          <FaPlus className="text-sm" />
          Add Address
        </button>
      </div>

      {/* add modal */}
      {showForm && <AddressForm onDone={() => setShowForm(false)} />}

      {/* edit modal (same form, filled with the address) */}
      {editing && (
        <AddressForm
          key={editing._id}
          address={editing}
          onDone={() => setEditing(null)}
        />
      )}

      {addresses.length === 0 && (
        <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
            <FaLocationDot className="text-3xl text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            No Addresses Yet
          </h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            Add your first delivery address to make checkout faster and easier.
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25"
          >
            <FaPlus />
            Add Your First Address
          </button>
        </div>
      )}

      {addresses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div
              key={address._id}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-primary-100 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                    <FaLocationDot className="text-lg text-primary-600" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 mb-1">
                      {address.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {address.details}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <FaPhone className="text-xs" />
                        {address.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaCity className="text-xs" />
                        {address.city}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(address)}
                    title="Edit address"
                    className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-primary-100 hover:text-primary-600 flex items-center justify-center transition-colors"
                  >
                    <FaPen className="text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(address._id)}
                    disabled={deletingId === address._id}
                    title="Delete address"
                    className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600 flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}