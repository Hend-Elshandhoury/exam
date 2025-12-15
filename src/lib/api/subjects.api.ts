// src/lib/api/subjects.api.ts
export interface SubjectData {
  name: string;
  icon: File | string;
}

const BASE_URL = "https://exam.elevateegy.com/api/v1/subjects";

export const getAllSubjects = async (token: string) => {
  const res = await fetch(BASE_URL, {
    headers: { token },
  });
  if (!res.ok) throw new Error("Failed to fetch subjects");
  return res.json();
};

export const getSingleSubject = async (id: string, token: string) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    headers: { token },
  });
  if (!res.ok) throw new Error("Failed to fetch subject");
  return res.json();
};

export const addSubject = async (data: SubjectData, token: string) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("icon", data.icon);

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { token },
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to add subject");
  return res.json();
};

export const updateSubject = async (
  id: string,
  data: SubjectData,
  token: string
) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("icon", data.icon);

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { token },
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to update subject");
  return res.json();
};

export const deleteSubject = async (id: string, token: string) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: { token },
  });
  if (!res.ok) throw new Error("Failed to delete subject");
  return res.json();
};
