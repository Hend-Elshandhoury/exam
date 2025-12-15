import { API } from "@/lib/constants/api";
import { RegisterFormData } from "@/lib/schemes/register.schema";
// hend.elshanshoury@el-eng.menofia.edu.eg

const BASE_URL = API + "/auth/signup";

export const signupData = async (data: RegisterFormData) => {
  console.log("data sond", data);

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const payload = await response.json();

  if (payload.code) {
    console.log("error.....",payload.message);
    return;
  }
  if (!payload.code) {
    console.log("succ.....",payload.message);
    return;
  }
  console.log("payload", payload);
  return payload;
};



// ?===================================ForgotPasswordData ===========================================
export interface ForgotPasswordData {
  email: string;
}


export const forgotPassword = async (data: ForgotPasswordData) => {
  const response = await fetch(`${API}/auth/forgotPassword`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};



export interface VerifyResetCodeData {
  resetCode: string;
}


export const verifyResetCode = async (data: VerifyResetCodeData) => {
  const response = await fetch(`${API}/auth/verifyResetCode`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};


export interface ResetPasswordData {
  email: string;
  newPassword: string;
}

export const resetPassword = async (data: ResetPasswordData) => {
  const response = await fetch(`${API}/auth/resetPassword`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};