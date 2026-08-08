import apiClient from "./apiClient";

export const userService = {
  getMiPerfil: async () => {
    const response = await apiClient.get("/usuarios/perfil");
    return response.data;
  },

  cambiarPassword: async ({ passwordActual, nuevaPassword }) => {
    const response = await apiClient.put("/usuarios/perfil/cambiar-password", { passwordActual, nuevaPassword });
    return response.data;
  },

  actualizarPerfil: async (documento, data) => {
    const response = await apiClient.put(`/usuarios/${documento}`, data);
    return response.data;
  },

};