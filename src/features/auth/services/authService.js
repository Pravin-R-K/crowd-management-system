import api from "../../../services/api";

const login = async (credentials) => {
  const response = await api.post("/api/auth/login", credentials);

  return response.data;
};

const authService = {
  login,
};

export default authService;
