// src/lib/api/auth.api.ts
import { API } from "../constants/api";

export interface ChangePasswordData {
  oldPassword: string;
  password: string;
  rePassword: string;
}

export const changePassword = async (
  data: ChangePasswordData,
  token: string
) => {
  const response = await fetch(`${API}/auth/changePassword`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
token:token    },
    body: JSON.stringify(data),
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};


export const deleteMyAccount = async (token: string) => {
  const response = await fetch(`${API}/auth/deleteMe`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      token:token    },
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};

export const getMyAccount = async () => {
  const response = await fetch(`${API}/auth/profileData`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token :token,
    },
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};

export interface EditProfileData {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  phone?: string;
}

export const editProfile = async (data: EditProfileData) => {
  const response = await fetch(`${API}/auth/editProfile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token:token    },
    body: JSON.stringify(data),
  });

  const payload = await response.json();
  console.log("payload", payload);

  if (!response.ok || !payload) {
    throw new Error(payload?.message || "Failed to send forgot password email");
  }

  return payload;
};

export const logoutUser = async () => {
  if (!token) throw new Error("User not authenticated");

  const res = await fetch(`${API}/auth/logout`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token:token    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Logout failed");
  }

  return res.json();
};
