import useAuthToken from "../../../Token/useAuthToken";
import { useState, useCallback } from "react";

const useListTodasAlcalde = () => {
  const { token } = useAuthToken();
  const [facturas, setFacturas] = useState([]);
  const [totalSuma, setTotalSuma] = useState(0);
  const [totalFacturas, setTotalFacturas] = useState(0);
  // page = número de página, size = tamaño por página, anio = año como entero (opcional)
  const fetchFacturas = useCallback(async (page = 0, size = 100, anio = null) => {
    try {
      let url = `https://www.sigef.asesores360.com.co/factura/listartodas?page=${page}&size=${size}`;
      
      // Solo agrega el año si se envía
      if (anio !== null && anio !== undefined && anio !== "") {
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

export default useListTodasAlcalde;
