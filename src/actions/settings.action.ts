"use server";

import { getMyToken } from "@/utils";

export async function changePassword(values: PasswordValues) {
  const token = await getMyToken();
  if (!token) {
    return { status: "fail", message: "Login first" };
  }

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: token as string,
        },
        body: JSON.stringify(values),
      },
    );

    const json = await res.json();

    if (!res.ok || json.message !== "success") {
      return {
        status: "fail",
        message:
          json.errors?.msg ?? json.message ?? "Could not change password",
      };
    }

    return { status: "success", message: "Password changed" };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}
