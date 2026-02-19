import { useState, useCallback } from "react";
import useAuthToken from "../Token/useAuthToken";

const useListConsorcios = () => {
  const { token } = useAuthToken();
  const [facturas, setFacturas] = useState([]);
  const [totalSuma, setTotalSuma] = useState("0");
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [paginaActual, setPaginaActual] = useState(0);
  const [totalFacturas, setTotalFacturas] = useState(0);

  const listarFacturasExcluyendoCiudad = useCallback(async ({ page = 0, size = 50, anio = null }) => {
    try {
      const url = new URL("https://www.sigef.asesores360.com.co/factura/listar-excluyendo-ciudad");
      const params = new URLSearchParams();
      params.append("page", page);
      params.append("size", size);
      if (anio !== null) {
        params.append("anio", anio);
      }
      url.search = params.toString();

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const data = await response.json();

      setFacturas(data.facturas || []);
      setTotalSuma(data.totalSuma || "0");
      setTotalPaginas(data.totalPaginas || 0);
      setPaginaActual(data.paginaActual || 0);
      setTotalFacturas(data.totalFacturas || 0);

      return data; // por si quieres usar la respuesta desde afuera
    } catch (error) {
      console.error("Error al listar facturas excluyendo ciudad:", error);
      setFacturas([]);
      setTotalSuma("0");
      setTotalPaginas(0);
      setPaginaActual(0);
      setTotalFacturas(0);
      return null;
    }
  }, [token]);

  return {
    facturas,
    totalSuma,
    totalPaginas,
    paginaActual,
    totalFacturas,
    listarFacturasExcluyendoCiudad,
  };
};

export default useListConsorcios;
