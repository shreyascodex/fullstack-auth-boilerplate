import api from "./axios";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const response = await api.post(
    "/auth/register",
    data
  );

  return response.data;
}