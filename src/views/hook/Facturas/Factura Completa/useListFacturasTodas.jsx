import useAuthToken from "../../Token/useAuthToken";
import { useState, useCallback } from "react";

const useListFacturasTodas = () => {
  const [facturas, setFacturas] = useState([]);
  const [totalSuma, setTotalSuma] = useState(0);
  const { token } = useAuthToken();

  const fetchFacturas = useCallback(
    async (page = 0, size = 50) => {
      try {
        const url = `https://www.sigef.asesores360.com.co/factura/listartodas?page=${page}&size=${size}`;

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Error al obtener las facturas");
        }

        const data = await response.json();
        setFacturas(data.facturas);
        setTotalSuma(data.totalSuma);
      } catch (error) {
        console.error(error);
        setFacturas([]);
      }
    },
    [token]
  );

  return { totalSuma, facturas, fetchFacturas };
};

export default useListFacturasTodas;
