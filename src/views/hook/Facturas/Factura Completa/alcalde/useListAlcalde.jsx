import useAuthToken from "../../../Token/useAuthToken";
import { useState, useCallback } from "react";

const useListAlcalde = () => {
  const { token } = useAuthToken();
  const [facturas, setFacturas] = useState([]);
  const [totalSuma, setTotalSuma] = useState(0);
  const [totalFacturas, setTotalFacturas] = useState(0);

  // ✅ Ahora acepta el año como parámetro opcional
  const fetchFacturas = useCallback(async (page = 0, size = 100, anio = null) => {
    try {
      // Construir la URL dinámica con o sin `anio`
      let url = `https://www.sigef.asesores360.com.co/factura/listar?page=${page}&size=${size}`;
      if (anio !== null && anio !== undefined) {
        url += `&anio=${anio}`;
      }

      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Error al obtener las facturas");

      const data = await response.json();
      setFacturas(data.facturas || []);
      setTotalSuma(data.totalSuma || 0);
      setTotalFacturas(data.totalFacturas || 0);
    } catch (error) {
      console.error("Error en fetchFacturas:", error);
      setFacturas([]);
      setTotalSuma(0);
      setTotalFacturas(0);
    }
  }, [token]);

  return {
    facturas,
    totalSuma,
    totalFacturas,
    fetchFacturas,
  };
};

export default useListAlcalde;
