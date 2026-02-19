import axios from "axios";

const API_URL = "https://www.sigef.asesores360.com.co/api/pendientes";

export const getPendientes = async (token) => {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener los pendientes:", error);
    throw error; 
  }
};
