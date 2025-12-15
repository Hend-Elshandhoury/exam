
import { API } from "@/lib/constants/api";


const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3MDAxNjkyZjg3YzQ4NjYzYWVlM2FkNyIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzI4MDU5MDI2fQ.Eb26-vaIykmaDNr9CUca7G7uMLqVnfVVAdxp16GAPfk";

interface EditProfilePayload {
  firstName?: string;
  lastName?: string;
  email?: string;
}


export const editProfile = async (payload: EditProfilePayload) => {
  const res = await fetch(`${API}/auth/editProfile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
    body: JSON.stringify(payload),
  });

  const payload = await response.json();
  return payload;

};

export const deleteMyAccount = async () => {
    const res = await fetch(`${API}/auth/deleteMe`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
    });
  
    const payload = await response.json();
    return payload;
  };





export const logout = async () => {
  const res = await fetch(`${API}/auth/logout`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
  });

  const payload = await response.json();
  return payload;
};
   


const BASE_URL = "https://exam.elevateegy.com/api/v1";

export interface ChangePasswordPayload {
  oldPassword: string;
  password: string;
  rePassword: string;
}

export const changePassword = async (
  payload: ChangePasswordPayload,
  token: string
) => {
  const res = await fetch(`${API}/auth/changePassword`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to change password");
  }

  return data;
};
