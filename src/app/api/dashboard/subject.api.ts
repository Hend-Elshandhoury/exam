import { API } from "@/lib/constants/api";

const BASE_URL = API + "/subjects";

export const getSubjects = async () => {
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2MwMGEzY2ViMmM1OWY4NGEwZjgyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY1NTQwMDAzfQ.p84FaH3xFXdXXLJthrC9nfDxi_b0ULv5_CcY-gOUpwE";

  const response = await fetch(BASE_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
  });

  const payload = await response.json();
  console.log("payload", payload);
  console.log("data sond payload", payload);

  return payload;
};
