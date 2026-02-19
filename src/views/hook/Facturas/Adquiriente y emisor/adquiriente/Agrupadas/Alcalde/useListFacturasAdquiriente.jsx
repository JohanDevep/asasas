import useAuthToken from "../../../../../Token/useAuthToken";
import { useState, useCallback } from "react";

const useListFacturasAdquirientes = () => {
  const [facturas, setFacturas] = useState([]);
  const [totalSuma, setTotalSuma] = useState(0);
  const { token } = useAuthToken();

  const fetchFacturas = useCallback(
    async ({ ciudad = null, filtro = null, anio = null } = {}) => {
      try {
        if (!token) return;

        let url = "https://www.sigef.asesores360.com.co/factura/persona-agrupar";
        const params = new URLSearchParams();

        if (ciudad) params.append("ciudad", ciudad);
        if (anio) params.append("anio", anio);
        params.append("tipo", "compra"); // 🔒 fijo para adquirientes
if (ciudad) {
  params.append("ciudad", ciudad);
}

        if ([...params].length > 0) {
          url += `?${params.toString()}`;
        }

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Error al obtener las facturas agrupadas.");
        }

        const data = await response.json();

        setFacturas(data.facturasAgrupadas || []);

       setTotalSuma(data.subTotalSuma || "0");

      } catch (error) {
        console.error("Error en fetchFacturas:", error);
        setFacturas([]);
        setTotalSuma("0");
      }
    },
    [token]
  );

  return { facturas, totalSuma, fetchFacturas };
};

export default useListFacturasAdquirientes;
