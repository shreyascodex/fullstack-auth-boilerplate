import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:500/api",
    withCredentials: true,
});

export default api