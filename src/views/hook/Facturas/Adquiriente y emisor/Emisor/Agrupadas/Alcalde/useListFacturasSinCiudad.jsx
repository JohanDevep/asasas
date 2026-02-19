
import useAuthToken from "../../../../../Token/useAuthToken";
import { useState, useCallback } from "react";

const useListFacturasSinCiudad = () => {
    const [facturas, setFacturas] = useState([]);
    const { token } = useAuthToken();
    const [totalSuma, setTotalSuma] = useState(0);

    const fetchFacturas = useCallback(
    async (ciudad, query = "", anio = null, tipo="sinciudad") => {
      try {
        const tipoString = typeof tipo === 'string' ? tipo : "sinciudad";
        let url = `https://www.sigef.asesores360.com.co/factura/persona-agrupar`;
        const params = new URLSearchParams();

        if (ciudad) {
          params.append("ciudad", ciudad);
        }
        if (query) {
          params.append("filtro", query);
        }
        if (anio) {
          params.append("anio", anio);
        }
        if (tipo) {
          params.append("tipo", tipoString);
        }

        if (params.toString()) {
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
          throw new Error("Error al obtener las facturas");
        }

        const data = await response.json();
        setFacturas(data.facturasAgrupadas);
        setTotalSuma(data.subTotalSuma);
      } catch (error) {
        console.error(error);
        setFacturas([]);
      }
    },
    [token]
  );
  return { facturas, totalSuma, fetchFacturas };
}

export default useListFacturasSinCiudad

