// src/services/vacationsService.ts

import axios from "axios";

/**
 * Vacation entity structure, matching backend schema.
 */
export interface Vacation {
  id: number;
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  price: number;
  imageFileName: string;
  followersCount: number;
  isFollowed?: boolean;
}

/**
 * Create/Edit vacation form values.
 * When editing, image is optional (if not replaced).
 */
export interface VacationForm {
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  price: number;
  image?: File | null; // Use in FormData
}

/** BASE API URL for all vacation endpoints. */
const BASE_URL = "http://localhost:4000/api/vacations";

/**
 * Axios config helper for Authorization.
 */
function authHeader(token: string) {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

/**
 * Fetch vacations with pagination (page number).
 */
export interface VacationsResponse {
  vacations: Vacation[];
  totalCount: number;
}

export async function getVacations(token: string, page: number = 1, filter: string = "all"): Promise<VacationsResponse> {
  let url = `${BASE_URL}?page=${page}`;
  if (filter && filter !== "all") url += `&filter=${filter}`;
  const res = await axios.get<VacationsResponse>(url, authHeader(token));
  return res.data;
}

/**
 * Add a new vacation (admin only).
 * Uses FormData to send image file.
 */
export async function addVacation(token: string, form: VacationForm): Promise<Vacation> {
  const formData = new FormData();
  formData.append("destination", form.destination);
  formData.append("description", form.description);
  formData.append("startDate", form.startDate);
  formData.append("endDate", form.endDate);
  formData.append("price", String(form.price));
  if (form.image) formData.append("image", form.image);

  const res = await axios.post<Vacation>(BASE_URL, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}

/**
 * Edit a vacation by ID (admin only).
 * If image is replaced, pass a new file, else omit.
 */
export async function updateVacation(
  token: string,
  id: number,
  form: VacationForm & { imageFileName?: string }
): Promise<Vacation> {
  const formData = new FormData();
  formData.append("destination", form.destination);
  formData.append("description", form.description);
  formData.append("startDate", form.startDate);
  formData.append("endDate", form.endDate);
  formData.append("price", String(form.price));
  if (form.image) formData.append("image", form.image);
  // إذا لم يتم اختيار صورة جديدة، أرسل اسم الصورة القديمة
  if (!form.image && form.imageFileName) formData.append("imageFileName", form.imageFileName);

  const res = await axios.put<Vacation>(`${BASE_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}

/**
 * Delete a vacation by ID (admin only).
 */
export async function deleteVacation(token: string, id: number): Promise<void> {
  await axios.delete(`${BASE_URL}/${id}`, authHeader(token));
}

/**
 * User: Follow a vacation.
 */
export async function followVacation(token: string, vacationId: number): Promise<{ message: string }> {
  const res = await axios.post<{ message: string }>(
    `http://localhost:4000/api/followers/${vacationId}`,
    {},
    authHeader(token)
  );
  return res.data;
}

/**
 * User: Unfollow a vacation.
 */
export async function unfollowVacation(token: string, vacationId: number): Promise<void> {
    await axios.delete(`http://localhost:4000/api/followers/${vacationId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  
