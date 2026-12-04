// src/app/_components/ToastProvider.tsx
"use client";

import { ToastContainer, Slide } from "react-toastify";

export default function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={1500}
      transition={Slide}
      closeButton={false}
      newestOnTop
      pauseOnHover
      draggable
    />
  );
}