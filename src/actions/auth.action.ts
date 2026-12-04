"use server"
import { RegisterFormData } from "@/schemas/register.scehma";

export async function registerUser(data: RegisterFormData) {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();

  if (!res.ok) throw new Error(json.message ?? "Registration failed");

  return json;
}