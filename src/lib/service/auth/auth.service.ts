import { API } from "@/lib/constants/api";

const BASE_URL = API + "/auth/signup";

export const signup = async (data: RegisterFormData) => {
  console.log("data sond" ,data)

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const payload = await response.json();

  if (payload.status !== "success") {
    throw new Error(payload.message);
  }

  return payload;
};
